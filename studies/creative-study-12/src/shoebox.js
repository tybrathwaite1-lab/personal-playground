/* The Shoebox: a small box of things you kept, from anywhere in Playground. Not a place of its own: it opens
   over wherever you are, and everything in it remembers where you found it. */
{
const PG = window.PG, MEM = window.MEM, IMG = PG.images;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PLACE = { home: 'Home', explore: 'Explore', pulse: 'Pulse', sky: 'the sky' };
const placeOf = h => /^#(read|edition)-/.test(h) ? 'home' : /^#(room|story)-/.test(h) || h === '#explore' ? 'explore' : /^#i-/.test(h) ? 'pulse' : /^#star-/.test(h) ? 'sky' : 'home';
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const said = d => { const [y, m, dd] = d.split('-'); return `${+dd} ${MON[+m - 1]}`; };
let opener = null;

/* What to keep: anything with data-keep. Stars describe themselves; others carry their own title and place. */
function describe(btn){
 const id = btn.dataset.keep, n = PG.nodes[id];
 return { id, title: btn.dataset.title || (n && n.title) || id, kind: btn.dataset.kind || (n && n.kind) || '', where: btn.dataset.where || location.hash || '#home', tint: btn.dataset.tint || '' };
}
function sync(id){
 const on = MEM.inBox(id);
 document.querySelectorAll(`[data-keep="${CSS.escape(id)}"]`).forEach(b => { b.setAttribute('aria-pressed', String(on)); if (b.classList.contains('c-mark')) return; const short = b.classList.contains('p-btn') || b.classList.contains('mini'); b.textContent = on ? (short ? 'Kept' : 'In your Shoebox') : (short ? 'Keep' : 'Keep in Shoebox'); });
}
function toast(t){ const el = document.getElementById('toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2600); }
document.addEventListener('click', e => {
 const b = e.target.closest('[data-keep]'); if (!b) return;
 e.preventDefault();
 const item = describe(b);
 if (MEM.inBox(item.id)) { MEM.drop(item.id); toast('Taken out of your Shoebox'); }
 else { MEM.keep(item); toast(MEM.simulating() ? 'Kept, in this preview only' : 'Kept in your Shoebox'); }
 sync(item.id); count();
});

/* Each polaroid gets a picture: a photo when we have an approved one, otherwise a small drawing of its own. */
function art(it){
 const c = PG.collect[it.id];
 if (c && c.images) { const im = IMG[c.images[0]]; return `<img src="${im.s600}" alt="">`; }
 let h = 0; for (const ch of it.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
 const hue = it.tint ? null : h % 360, a = it.tint || `hsl(${hue} 70% 62%)`, b2 = it.tint ? '#19132E' : `hsl(${(hue + 50) % 360} 55% 22%)`;
 if (it.id === 'ma') return `<svg viewBox="0 0 100 80" aria-hidden="true"><rect width="100" height="80" fill="#F4EEE4"/><text x="50" y="58" text-anchor="middle" font-size="52" fill="#19132E" font-family="serif">間</text></svg>`;
 if (it.id === 'bioluminescence') return `<svg viewBox="0 0 100 80" aria-hidden="true"><rect width="100" height="80" fill="#02101c"/>${Array.from({ length: 26 }, (_, i) => `<circle cx="${(h >> (i % 13)) % 100}" cy="${(i * 37 + h) % 80}" r="${1 + (i % 3)}" fill="#7fe8ff" opacity="${0.3 + (i % 4) * 0.18}"/>`).join('')}</svg>`;
 const x = 20 + h % 60, y = 15 + (h >> 7) % 50;
 return `<svg viewBox="0 0 100 80" aria-hidden="true"><defs><radialGradient id="g${h}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b2}"/></radialGradient></defs><rect width="100" height="80" fill="url(#g${h})"/><circle cx="${x}" cy="${y}" r="3" fill="#fff"/><path d="M${x} ${y} L${(x + 37) % 100} ${(y + 23) % 80} L${(x + 61) % 100} ${(y + 9) % 80}" stroke="#fff" stroke-opacity=".6" fill="none"/></svg>`;
}
function render(){
 const box = MEM.box();
 const tilt = i => [-2.2, 1.4, -0.8, 2, -1.6, 0.9][i % 6];
 return `<div class="box" id="box" role="dialog" aria-modal="true" aria-labelledby="box-h"><div class="box-scrim" data-bclose></div><div class="box-card">
 <div class="box-top"><h2 id="box-h" tabindex="-1">Your Shoebox</h2><button type="button" class="box-x" data-bclose>Close</button></div>
 ${box.length ? `<p class="box-say">Things you kept, with where you found them.${MEM.simulating() ? ' <b>Preview history:</b> nothing here is saved.' : ''}</p>
 <ul class="polaroids">${box.map((it, i) => `<li style="--r:${tilt(i)}deg"><div class="pol"><div class="pic">${art(it)}</div><p class="cap">${esc(it.title)}</p><p class="from">${esc(it.kind ? it.kind + ', ' : '')}kept ${said(it.at)} in ${esc(PLACE[placeOf(it.where)])}</p></div>
  <div class="pol-acts"><a href="${esc(it.where)}" data-bgo>Go back to it</a><button type="button" data-bdrop="${esc(it.id)}">Take out</button></div></li>`).join('')}</ul>`
 : `<div class="box-empty"><p>Nothing in here yet.</p><p>Look for <b>Keep</b> on anything in Home, Explore, Pulse or the sky. It will wait here, with a note of where you found it.</p></div>`}
 ${MEM.persistent() ? '' : '<p class="box-warn">This browser isn’t letting Playground remember things, so your Shoebox will empty when you close the page.</p>'}</div></div>`;
}
function show(again){
 if (!again) opener = document.activeElement;
 hide(true);
 document.getElementById('layer').insertAdjacentHTML('beforeend', render());
 document.body.classList.add('locked');
 const el = document.getElementById('box');
 if (again) el.classList.add('in'); else requestAnimationFrame(() => el.classList.add('in'));
 document.getElementById('box-h').focus({ preventScroll: true });
 el.addEventListener('click', e => {
  if (e.target.closest('[data-bclose]')) { hide(); return; }
  const d = e.target.closest('[data-bdrop]'); if (d) { const id = d.dataset.bdrop, y = el.querySelector('.box-card').scrollTop; MEM.drop(id); sync(id); count(); show(true); document.querySelector('#box .box-card').scrollTop = y; toast('Taken out of your Shoebox'); return; }
  if (e.target.closest('[data-bgo]')) hide(true);
 });
}
function hide(silent){ const el = document.getElementById('box'); if (!el) return; el.remove(); if (!window.COLLECT.isOpen()) document.body.classList.remove('locked'); if (!silent && opener && document.contains(opener)) opener.focus({ preventScroll: true }); }
function count(){ const n = MEM.box().length, b = document.getElementById('box-count'); b.textContent = n ? String(n) : ''; document.getElementById('box-open').setAttribute('aria-label', n ? `Shoebox, ${n} kept` : 'Shoebox, empty'); }
document.getElementById('box-open').addEventListener('click', show);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.getElementById('box')) hide(); });
MEM.on(() => { count(); document.querySelectorAll('[data-keep]').forEach(b => sync(b.dataset.keep)); });
count();
window.SHOEBOX = { show, hide, sync, toast };
}
