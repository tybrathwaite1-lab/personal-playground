/* The shell: three places, the sky between them, the Shoebox over all of them, and the preview tools. */
{
const PG = window.PG, MEM = window.MEM;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PLACE = { home: 'Home', explore: 'Explore', pulse: 'Pulse' };
const el = v => document.getElementById('v-' + v);
const scrollOf = {};
let current = null, origin = { hash: '#home', y: 0, place: 'home', from: null }, returning = null, navigated = false;

function parse(h){
 if (!h || h === '#' || h === '#home' || /^#(edition|read)-[a-z0-9-]+$/.test(h)) return 'home';
 if (h === '#explore' || /^#(story|room)-[a-z]+$/.test(h)) return 'explore';
 if (h === '#pulse' || /^#i-[a-z]+$/.test(h)) return 'pulse';
 if (h === '#sky' || /^#star-[a-z0-9-]+$/.test(h)) return 'sky';
 return null;
}
function show(v){
 if (current === v) return false;
 if (current) { scrollOf[current] = window.scrollY; el(current).hidden = true; if (current === 'explore') window.EXPLORE.stopAll(); }
 el(v).hidden = false; current = v;
 document.body.dataset.view = v;
 const tab = PLACE[v] ? v : v === 'sky' ? 'sky' : origin.place;
 document.querySelectorAll('[data-tab]').forEach(a => { if (a.dataset.tab === tab || (v === 'sky' && a.dataset.tab === origin.place && a.closest('.tabs'))) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
 return true;
}
function focusHead(v){ const h = el(v).querySelector('h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
const backLink = () => `<a class="back" href="${esc(origin.hash)}" data-return><span aria-hidden="true">←</span> ${esc(PLACE[origin.place])}</a>`;

function route(){
 let h = location.hash;
 let v = parse(h);
 if (!v) { history.replaceState(null, '', '#home'); h = '#home'; v = 'home'; }
 if (window.COLLECT.isOpen() && v !== 'sky') window.COLLECT.close(true);
 const changed = show(v);
 let title = PLACE[v] || 'The sky';
 if (v === 'home') {
  const r = window.HOME.route(h);
  if (r === 'read') { title = window.HOME.items[h.slice(6)].title; }
  else if (changed || r === 'edition') { window.scrollTo(0, r === 'edition' ? 0 : scrollOf.home || 0); if (navigated || r === 'edition') focusHead('home'); }
 }
 if (v !== 'home') window.HOME.closeReader();
 if (v === 'explore') {
  const handled = window.EXPLORE.route();
  const m = /^#room-([a-z]+)$/.exec(h);
  if (m) { history.replaceState(null, '', '#explore'); requestAnimationFrame(() => window.EXPLORE.goRoom(m[1], true)); }
  else if (changed && !handled) { window.scrollTo(0, scrollOf.explore || 0); if (navigated) focusHead('explore'); }
 } else window.EXPLORE.route();
 const pt = window.PULSE.route();
 if (v === 'pulse') { if (pt) title = pt; else if (changed) { window.scrollTo(0, scrollOf.pulse || 0); if (navigated) focusHead('pulse'); } }
 if (v === 'sky') { window.scrollTo(0, 0); const m = /^#star-([a-z0-9-]+)$/.exec(h); title = window.SKY.route(m ? m[1] : null, backLink()); if (!m) document.getElementById('sky-h').focus({ preventScroll: true }); }
 if (returning && PLACE[v]) { const { y, from } = returning; returning = null; window.scrollTo(0, y); if (from && document.contains(from)) from.focus({ preventScroll: true }); }
 document.title = `${title} · Personal Playground`;
 navigated = false;
}
/* Going to the sky from a place remembers exactly where you were. */
document.addEventListener('click', e => {
 const a = e.target.closest('a[href^="#"]'); if (!a) return;
 const to = parse(a.getAttribute('href'));
 navigated = !!a.closest('[data-tab], .rail-nav, .tabs');
 if (to === 'sky' && PLACE[current]) origin = { hash: location.hash || '#home', y: window.scrollY, place: current, from: a };
}, true);
document.addEventListener('click', e => {
 const r = e.target.closest('[data-return]'); if (!r) return;
 e.preventDefault(); returning = { y: origin.y, from: origin.from };
 location.hash = origin.hash === '#' ? '#home' : origin.hash;
});

/* The sky is always one quiet step away from the end of each place. */
function doors(){ document.querySelectorAll('[data-door]').forEach(d => { d.innerHTML = `<a class="doorway" href="#sky"><i aria-hidden="true">✦</i> <span>Wander the sky</span></a>`; }); }
window.PLACE_DOORS = doors;

/* ── Preview tools: for evaluating the preview. Not part of the experience. ── */
const panel = document.getElementById('tools-panel'), btn = document.getElementById('tools-open'), state = document.getElementById('tools-state');
const DATES = [[null, 'Today'], ['2026-12-17', 'Thu 17 Dec'], ['2026-12-19', 'Sat 19 Dec'], ['2026-12-21', 'Mon 21 Dec'], ['2026-12-26', 'Sat 26 Dec'], ['2027-01-02', 'Sat 2 Jan']];
/* Simulated histories, built from the sky as it is on the chosen date. They replace what the page reads and are never stored. */
function walkFrom(start, steps){
 const live = id => PG.nodes[id] && (!PG.nodes[id].from || PG.nodes[id].from <= MEM.today());
 const E = PG.edges.filter(e => live(e.a) && live(e.b)), adj = {};
 for (const e of E) { (adj[e.a] = adj[e.a] || []).push(e.b); (adj[e.b] = adj[e.b] || []).push(e.a); }
 const seen = {}, walked = {}; const q = [start]; seen[start] = 1; let n = 0;
 while (q.length && n < steps) { const a = q.shift(); for (const b of (adj[a] || []).slice().sort()) { if (n >= steps) break; const k = [a, b].sort().join('>'); if (walked[k]) continue; walked[k] = '2026-12-01'; seen[b] = (seen[b] || 0) + 1; n++; q.push(b); } }
 return { seen, walked };
}
const day = n => { const d = new Date(MEM.today() + 'T12:00:00'); d.setDate(d.getDate() - n); return MEM.iso(d); };
const SIMS = {
 first: ['First visit', () => ({})],
 early: ['Early', () => ({ ...walkFrom('japanese-game-centers', 3), days: [day(2), day(0)], first: day(2), box: [{ id: 'japanese-game-centers', title: PG.nodes['japanese-game-centers'].title, kind: 'Discovery', where: '#star-japanese-game-centers', at: day(2) }] })],
 established: ['Established', () => { const a = walkFrom('japanese-game-centers', 9), b = walkFrom('dreamcast', 5); return { seen: { ...a.seen, ...b.seen }, walked: { ...a.walked, ...b.walked }, days: Array.from({ length: 9 }, (_, i) => day(i * 3)), first: day(26), box: ['dreamcast', 'jet-set-radio', 'moebius'].filter(id => PG.nodes[id]).map((id, i) => ({ id, title: PG.nodes[id].title, kind: PG.nodes[id].kind, where: '#star-' + id, at: day(i * 4) })) }; }],
 long: ['Long-term', () => { const parts = ['japanese-game-centers', 'dreamcast', 'ma', 'bioluminescence', 'nakagin-capsule-tower', 'frazetta', 'michael-mann'].map(s => walkFrom(s, 6)); const seen = Object.assign({}, ...parts.map(p => p.seen)), walked = Object.assign({}, ...parts.map(p => p.walked)); return { seen, walked, days: Array.from({ length: 40 }, (_, i) => day(i * 4)), first: day(160), box: Object.keys(seen).filter(id => PG.nodes[id]).slice(0, 9).map((id, i) => ({ id, title: PG.nodes[id].title, kind: PG.nodes[id].kind, where: '#star-' + id, at: day(i * 9) })) }; }],
};
let simName = null;
function renderTools(){
 const r = MEM.realSummary();
 panel.innerHTML = `<p>These controls exist only to evaluate the preview. Your own history is kept in this browser under <code>${esc(MEM.KEY)}</code>, separate from Playground’s storage and Sync; nothing leaves the device.</p>
 <div class="t-row" role="group" aria-label="Pretend the date is"><span>Date</span>${DATES.map(([d, t]) => `<button type="button" data-date="${d || ''}" aria-pressed="${(MEM.dateOverridden() ? MEM.today() : null) === d}">${t}</button>`).join('')}</div>
 <div class="t-row" role="group" aria-label="History"><span>History</span><button type="button" data-sim="" aria-pressed="${!simName}">Yours (${r.walked} paths walked, ${r.kept} kept)</button>${Object.entries(SIMS).map(([k, [t]]) => `<button type="button" data-sim="${k}" aria-pressed="${simName === k}">${t}</button>`).join('')}</div>
 <div class="t-row"><span>Motion</span><button type="button" id="t-still" aria-pressed="${document.body.classList.contains('still')}">Reduce motion</button><span>Memory</span><button type="button" id="t-forget">Forget my real history</button></div>
 <p class="t-note">Simulated histories replace what the page shows until you switch back; they are never written to storage, and anything you keep while simulating disappears with them.</p>`;
}
function setState(){ const bits = []; if (MEM.dateOverridden()) bits.push(`date set to ${MEM.today()}`); if (simName) bits.push(`${SIMS[simName][0].toLowerCase()} history (simulated)`); if (document.body.classList.contains('still')) bits.push('reduced motion'); state.textContent = bits.length ? 'Previewing: ' + bits.join(', ') : ''; }
btn.addEventListener('click', () => { const open = panel.hidden; if (open) renderTools(); panel.hidden = !open; btn.setAttribute('aria-expanded', String(open)); });
panel.addEventListener('click', e => {
 const d = e.target.closest('[data-date]'); if (d) { MEM.setDate(d.dataset.date || null); if (simName) MEM.simulate(simName, SIMS[simName][1]); }
 const s = e.target.closest('[data-sim]'); if (s) { simName = s.dataset.sim || null; MEM.simulate(simName, simName ? SIMS[simName][1] : null); }
 if (e.target.id === 't-still') document.body.classList.toggle('still');
 if (e.target.id === 't-forget') { if (e.target.dataset.sure) { MEM.forgetReal(); window.SHOEBOX.toast('Your history in this browser is forgotten'); } else { e.target.dataset.sure = '1'; e.target.textContent = 'Press again to forget everything'; return; } }
 const keep = e.target.closest('button'); renderTools(); setState();
 if (keep) { const same = keep.dataset.date !== undefined ? panel.querySelector(`[data-date="${keep.dataset.date}"]`) : keep.dataset.sim !== undefined ? panel.querySelector(`[data-sim="${keep.dataset.sim}"]`) : panel.querySelector('#' + keep.id); if (same) same.focus(); }
});

/* A new date changes the edition, the board and the sky. */
let lastDate = MEM.today();
MEM.on(() => {
 if (MEM.today() !== lastDate) { lastDate = MEM.today(); window.SKY.refresh(); window.HOME.render(); window.PULSE.render(); doors(); hints(); if (current === 'home') window.HOME.route(location.hash); }
});

/* ── Mount ── */
function hints(){
 for (const [sel, id] of [['#ex-nhk .more', 'explore-nhk'], ['#ex-detroit .more', 'explore-detroit'], ['#room-superstudio .more', 'explore-superstudio'], ['#room-chess .more', 'explore-chess'], ['#room-glow .more', 'explore-glow']]) {
  const m = document.querySelector('#v-explore ' + sel); if (!m) continue;
  const old = m.parentElement.querySelector(':scope > .hint'); if (old) old.remove();
  m.insertAdjacentHTML('afterend', window.THREAD_HINT(id));
 }
}
window.HOME.render();
hints();
const exit = document.querySelector('#v-explore .exit'); if (exit) exit.insertAdjacentHTML('beforeend', '<div data-door></div>');
doors();
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.addEventListener('hashchange', route);
route();
}
