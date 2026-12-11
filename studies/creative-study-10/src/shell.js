/* The shell (Study 10): three places, the Constellation between them, and the A/B variable. */
{
const S = window.STUDY, N = S.nodes, B = S.variant === 'B';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const PLACE = { home: 'Home', explore: 'Explore', pulse: 'Pulse' };

/* ── The Constellation's threads ── */
const NEAR = {};
for (const e of S.edges) {
 (NEAR[e.a] = NEAR[e.a] || []).push({ id: e.b, e });
 (NEAR[e.b] = NEAR[e.b] || []).push({ id: e.a, e });
}
// One path per neighbour: the note written from this side if there is one; documented wins over editorial.
function paths(id){
 const by = new Map();
 for (const p of NEAR[id] || []) {
  const old = by.get(p.id);
  const score = x => (x.e.basis === 'fact' ? 2 : 0) + (x.e.a === id ? 1 : 0);
  if (!old || score(p) > score(old)) by.set(p.id, p);
 }
 return [...by.values()].sort((x, y) => (y.e.basis === 'fact') - (x.e.basis === 'fact') || (NEAR[y.id]?.length || 0) - (NEAR[x.id]?.length || 0) || (N[x.id].title < N[y.id].title ? -1 : 1));
}
window.THREAD_HINT = (id, tone = '') => {
 const ps = N[id] && paths(id);
 if (!ps || !ps.length) return '';
 const names = ps.slice(0, 2).map(p => N[p.id].title);
 return `<a class="hint ${tone}" href="#thread-${esc(id)}"><b aria-hidden="true">✦</b> A thread from here <span>to ${esc(names.join(' and '))}${ps.length > 2 ? ` and ${ps.length - 2} more` : ''}</span></a>`;
};
const door = () => B ? `<a class="doorway" href="#wander"><i aria-hidden="true">✦</i> <span>Wander the constellation</span></a>` : '';

/* ── Views and routing. Each place keeps its own scroll position. ── */
const VIEWS = ['home', 'explore', 'pulse', 'thread', 'wander'];
const el = v => document.getElementById('v-' + v);
const scrollOf = {};
let current = null, origin = { hash: '#home', y: 0, place: 'home' }, trail = [], dayOverride = null, returning = null;
function parse(h){
 let m;
 if (!h || h === '#' || h === '#home') return { view: 'home' };
 if ((m = /^#home-([a-z0-9-]+)$/.exec(h))) return { view: 'home', feature: m[1] };
 if (h === '#explore' || /^#story-[a-z]+$/.test(h)) return { view: 'explore' };
 if ((m = /^#room-([a-z]+)$/.exec(h))) return { view: 'explore', room: m[1] };
 if (h === '#pulse' || /^#i-[a-z]+$/.test(h)) return { view: 'pulse' };
 if ((m = /^#thread-([a-z0-9-]+)$/.exec(h)) && N[m[1]] && NEAR[m[1]]) return { view: 'thread', id: m[1] };
 if (h === '#wander' && B) return { view: 'wander' };
 return { view: 'home', unknown: true };
}
function show(v){
 if (current === v) return false;
 if (current) { scrollOf[current] = window.scrollY; el(current).hidden = true; if (current === 'explore') window.EXPLORE.stopAll(); }
 el(v).hidden = false;
 current = v;
 const place = PLACE[v] ? v : origin.place;
 document.querySelectorAll('[data-tab]').forEach(a => { if (a.dataset.tab === place) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
 return true;
}
function focusHead(v){ const h = el(v).querySelector('h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
function route(){
 const r = parse(location.hash);
 if (r.unknown) { history.replaceState(null, '', '#home'); }
 if (PLACE[r.view] && r.view !== 'thread') trail = [];
 const changed = show(r.view);
 document.title = `${r.view === 'thread' ? N[r.id].title + ' · Constellation' : r.view === 'wander' ? 'The whole sky' : PLACE[r.view]} · Playground study 10 ${S.variant}`;
 if (r.view === 'home') {
  if (r.feature) { const f = document.getElementById('f-' + r.feature); history.replaceState(null, '', '#home'); if (f) { f.scrollIntoView({ behavior: 'auto' }); const h = f.querySelector('h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } } return; }
  if (changed) { window.scrollTo(0, scrollOf.home || 0); if (navigated) focusHead('home'); }
 }
 if (returning && PLACE[r.view]) { const { y, from } = returning; returning = null; window.scrollTo(0, y); if (from && document.contains(from)) from.focus({ preventScroll: true }); }
 if (r.view === 'explore') {
  const handled = window.EXPLORE.route();
  if (r.room) { history.replaceState(null, '', '#explore'); requestAnimationFrame(() => window.EXPLORE.goRoom(r.room, true)); return; }
  if (changed && !handled) { window.scrollTo(0, scrollOf.explore || 0); if (navigated) focusHead('explore'); }
 } else window.EXPLORE.route();
 window.PULSE.route();
 if (r.view === 'pulse' && changed) { window.scrollTo(0, scrollOf.pulse || 0); if (navigated && !/^#i-/.test(location.hash)) focusHead('pulse'); }
 if (r.view === 'thread') { renderThread(r.id); window.scrollTo(0, 0); focusHead('thread'); }
 if (r.view === 'wander') { renderWander(); window.scrollTo(0, 0); focusHead('wander'); }
}
let navigated = false;

/* Leaving a place for the Constellation remembers where you were. */
document.addEventListener('click', e => {
 const a = e.target.closest('a[href^="#"]');
 if (!a) return;
 const to = parse(a.getAttribute('href'));
 navigated = !!a.closest('[data-tab], .rail nav');
 if ((to.view === 'thread' || to.view === 'wander') && PLACE[current]) { origin = { hash: location.hash || '#home', y: window.scrollY, place: current, from: a }; trail = []; }
}, true);

function backLink(){ return `<a class="back" href="${esc(origin.hash)}" data-return><span aria-hidden="true">←</span> Back to ${esc(PLACE[origin.place])}</a>`; }
document.addEventListener('click', e => {
 const r = e.target.closest('[data-return]');
 if (!r) return;
 e.preventDefault();
 returning = { y: origin.y, from: origin.from };
 location.hash = origin.hash === '#' ? '#home' : origin.hash;
});

/* ── A star and its threads (A and B) ── */
function homeLink(n){
 if (!n.home) return '';
 const h = n.home;
 const href = h.view === 'home' ? `#home-${h.feature}` : h.view === 'explore' ? `#room-${h.room}` : `#i-${h.item}`;
 return `<a class="home" href="${esc(href)}">Find it in ${esc(PLACE[h.view])} <span aria-hidden="true">→</span></a>`;
}
function renderThread(id){
 const n = N[id], ps = paths(id);
 if (trail[trail.length - 1] !== id) trail.push(id);
 const sats = ps.slice(0, 8);
 const pts = sats.map((p, i) => { const a = -Math.PI / 2 + (i / sats.length) * Math.PI * 2 + (sats.length === 2 ? Math.PI / 4 : 0); return { p, x: 50 + Math.cos(a) * 33, y: 46 + Math.sin(a) * 33 }; });
 const mood = ps.length > 2 ? 'Several threads leave from here.' : ps.length === 2 ? 'Two threads leave from here.' : 'A quiet corner. One thread leads on from here.';
 el('thread').innerHTML = `<div class="in"><div class="top">${backLink()}<p class="stamp">Constellation</p></div>
 <div class="thread-grid"><div class="chart-col"><div class="chart"><svg viewBox="0 0 100 100" aria-hidden="true">${pts.map(({ p, x, y }) => `<line x1="50" y1="46" x2="${x}" y2="${y}" data-basis="${p.e.basis}" vector-effect="non-scaling-stroke"/>`).join('')}</svg>
  <div class="centre-dot" aria-hidden="true"></div>
  ${pts.map(({ p, x, y }) => `<div class="sat ${x < 50 ? 'l' : 'r'}" style="left:${x}%;top:${y}%"><a href="#thread-${esc(p.id)}" tabindex="-1" aria-hidden="true"><i></i><span>${esc(N[p.id].title)}</span></a></div>`).join('')}</div></div>
 <div><article class="card"><p class="kind">${esc(n.kind)}${n.year ? ' · ' + esc(n.year) : ''}</p><h1 tabindex="-1">${esc(n.title)}</h1>${n.summary ? `<p class="sum">${esc(n.summary)}</p>` : ''}
  <div class="acts">${homeLink(n)}${n.url ? `<a class="ext" href="${esc(n.url)}" target="_blank" rel="noopener">${esc(n.urlLabel || 'Open')} <span aria-hidden="true">↗</span></a>` : ''}</div></article>
 <section class="paths" aria-labelledby="h-paths"><h2 id="h-paths">Paths from here</h2><p>${mood}</p><ul>${ps.map(p => `<li><a href="#thread-${esc(p.id)}"><b>${esc(N[p.id].title)}</b><span>${esc(p.e.note)}</span><em class="${p.e.basis}">${p.e.basis === 'fact' ? 'Documented' : 'Our association'}</em></a></li>`).join('')}</ul></section>
 ${trail.length > 1 ? `<div class="trail">Your path: <ol>${trail.map(t => `<li>${esc(N[t].title)}</li>`).join('')}</ol></div>` : ''}
 ${B ? `<div class="door-line">${door()}</div>` : ''}</div></div></div>`;
}

/* ── B only: the whole sky, a free place to start wandering ── */
function renderWander(){
 const ids = Object.keys(N).filter(id => NEAR[id]);
 const P = id => N[id].sky;
 const r = id => Math.min(4.2, 1.6 + (NEAR[id].length) * 0.45);
 const labelled = new Set(S.parts.map(p => p.ids[0]));
 el('wander').innerHTML = `<div class="in"><div class="top">${backLink()}<p class="stamp">Constellation</p></div>
 <header class="sky-head"><h1 tabindex="-1">The whole sky</h1><p>Everything in Playground that connects to something else, ${ids.length} stars and ${S.edges.length} threads. There’s no right place to start.</p></header>
 <div class="sky"><svg viewBox="0 0 400 300" aria-hidden="true">${S.edges.map(e => `<line x1="${P(e.a)[0] * 400}" y1="${P(e.a)[1] * 300}" x2="${P(e.b)[0] * 400}" y2="${P(e.b)[1] * 300}" vector-effect="non-scaling-stroke"/>`).join('')}
  ${ids.map(id => `<a href="#thread-${esc(id)}" tabindex="-1"><title>${esc(N[id].title)}</title><circle cx="${P(id)[0] * 400}" cy="${P(id)[1] * 300}" r="${r(id)}"/></a>`).join('')}
  ${[...labelled].map(id => { const x = P(id)[0] * 400, right = x > 230; return `<text x="${x + (right ? -6 : 6)}" y="${P(id)[1] * 300 - 6}" text-anchor="${right ? 'end' : 'start'}">${esc(N[id].title.length > 26 ? N[id].title.slice(0, 24) + '…' : N[id].title)}</text>`; }).join('')}</svg></div>
 <div class="start"><button type="button" id="anywhere">Start somewhere unexpected</button></div>
 <div class="parts">${S.parts.map(p => `<details><summary>${esc(p.name)} <small>${p.ids.length} stars</small></summary><ul>${p.ids.map(id => `<li><a href="#thread-${esc(id)}">${esc(N[id].title)}</a></li>`).join('')}</ul></details>`).join('')}</div></div>`;
 document.getElementById('anywhere').addEventListener('click', () => { const pick = ids[Math.floor(Math.random() * ids.length)]; location.hash = '#thread-' + pick; });
}

/* ── About this study (outside the experience) ── */
const about = document.getElementById('about'), aboutBtn = document.getElementById('about-open');
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
function renderAbout(){
 const today = new Date().getDay(), shown = dayOverride ?? today;
 about.innerHTML = `<p><b>Version ${S.variant}, ${B ? 'intentional wandering' : 'organic discovery'}.</b> ${B
  ? 'Identical to A, plus one optional doorway to the whole Constellation (✦ Wander the constellation) at the end of each place and in the desktop rail.'
  : 'The Constellation is reached only through threads you meet on things: look for ✦ A thread from here.'} Both versions share the same content, threads and places; nothing is stored.</p>
 <p>Living cover: the same drop with a different emphasis each day (Home direction, a proposed concept). Today is ${DAYS[today]}. Preview another day:</p>
 <div class="days" role="group" aria-label="Preview the cover on">${[1, 2, 3, 4, 5, 6, 0].map(d => `<button type="button" data-day="${d}" aria-pressed="${d === shown}">${DAYS[d].slice(0, 3)}</button>`).join('')}</div>
 <p>Pulse shows Study 09’s board as checked on 9 December 2026; flyers whose dates have passed say so. Explore is Study 08’s exhibition. The Constellation is built from Playground’s published records as of ${S.date}, plus a few associations labelled as ours.</p>`;
}
aboutBtn.addEventListener('click', () => { const open = about.hidden; if (open) renderAbout(); about.hidden = !open; aboutBtn.setAttribute('aria-expanded', String(open)); });
about.addEventListener('click', e => { const b = e.target.closest('[data-day]'); if (!b) return; dayOverride = +b.dataset.day; window.HOME.render(dayOverride); placeDoors(); renderAbout(); about.querySelector(`[data-day="${dayOverride}"]`).focus(); });

/* ── Mount ── */
function placeDoors(){ document.querySelectorAll('[data-door]').forEach(d => { d.innerHTML = door(); }); }
window.HOME.render(new Date().getDay());
// Explore: threads on four of six exhibits, beside each room's own links.
for (const [sel, id] of [['#ex-nhk .more', 'explore-nhk'], ['#ex-detroit .more', 'explore-detroit'], ['#room-superstudio .more', 'explore-superstudio'], ['#room-chess .more', 'explore-chess']]) {
 const m = document.querySelector('#v-explore ' + sel); if (m) m.insertAdjacentHTML('afterend', window.THREAD_HINT(id));
}
const exit = document.querySelector('#v-explore .exit'); if (exit) exit.insertAdjacentHTML('beforeend', '<div data-door></div>');
const close = document.querySelector('#v-pulse .close-band'); if (close) close.insertAdjacentHTML('beforeend', '<div data-door></div>');
// Pulse: threads on three flyers (inside their details sheets).
document.querySelector('.rail-door').setAttribute('data-door', '');
placeDoors();
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.addEventListener('hashchange', route);
route();
}
