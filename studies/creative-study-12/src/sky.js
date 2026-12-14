/* The sky: every connected thing in Playground as a star, every authored link as a path. Pan, zoom and pinch
   like a map; follow paths and the camera travels with you. Paths stay silver until you walk them, then turn
   gold and stay gold. Regions glow as auroras that brighten as you spend time in them. A list of every star
   is always one button away, for keyboards, screen readers and anyone who would rather read. */
{
const PG = window.PG, ALL = PG.nodes, MEM = window.MEM, [W, H] = PG.size;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.body.classList.contains('still');
const PLACE = { home: 'Home', explore: 'Explore', pulse: 'Pulse' };
const root = document.getElementById('v-sky');

/* ── What is in the sky today: stars whose date has come, and only those with a visible path ── */
let N = {}, E = [], NEAR = {}, REG = [];
function compute(){
 const d = MEM.today();
 const live = id => ALL[id] && (!ALL[id].from || ALL[id].from <= d);
 E = PG.edges.filter(e => live(e.a) && live(e.b));
 NEAR = {}; for (const e of E) { (NEAR[e.a] = NEAR[e.a] || []).push({ id: e.b, e }); (NEAR[e.b] = NEAR[e.b] || []).push({ id: e.a, e }); }
 N = {}; for (const id of Object.keys(NEAR)) N[id] = ALL[id];
 REG = PG.regions.map((r, k) => { const ids = r.ids.filter(id => N[id]); if (!ids.length) return null; const xs = ids.map(id => N[id].x), ys = ids.map(id => N[id].y); const cx = xs.reduce((a, b) => a + b) / ids.length, cy = ys.reduce((a, b) => a + b) / ids.length; const sx = Math.sqrt(xs.reduce((a, x) => a + (x - cx) ** 2, 0) / ids.length), sy = Math.sqrt(ys.reduce((a, y) => a + (y - cy) ** 2, 0) / ids.length); const hub = ids.slice().sort((a, b) => NEAR[b].length - NEAR[a].length)[0]; return { k, ids, cx, cy, rx: Math.max(70, sx * 2.1 + 40), ry: Math.max(60, sy * 2.1 + 40), colour: r.colour, name: N[hub].title, hub }; }).filter(Boolean);
}
function paths(id){
 const by = new Map();
 for (const p of NEAR[id] || []) { const old = by.get(p.id); const score = x => (x.e.basis === 'fact' ? 2 : 0) + (x.e.a === id ? 1 : 0); if (!old || score(p) > score(old)) by.set(p.id, p); }
 return [...by.values()].sort((x, y) => (y.e.basis === 'fact') - (x.e.basis === 'fact') || NEAR[y.id].length - NEAR[x.id].length || (N[x.id].title < N[y.id].title ? -1 : 1));
}
compute();

/* A quiet way in from anything that is a star. Used by Home, Explore and Pulse. */
window.THREAD_HINT = (id, tone = '') => {
 if (!N[id]) return '';
 const ps = paths(id), names = ps.slice(0, 2).map(p => N[p.id].title);
 return `<a class="hint ${tone}" href="#star-${esc(id)}"><b aria-hidden="true">✦</b> A thread from here <span>to ${esc(names.join(' and '))}${ps.length > 2 ? ` and ${ps.length - 2} more` : ''}</span></a>`;
};
window.SKY_HAS = id => !!N[id];

/* ── The page ── */
root.innerHTML = `<div class="sky-wrap" id="sky-wrap">
 <div class="sky-bar"><div class="sky-back" id="sky-back"></div><h1 id="sky-h" tabindex="-1">The sky</h1></div>
 <div class="stage" id="stage" tabindex="0" role="group" aria-roledescription="map" aria-label="The sky. Drag or use the arrow keys to look around, plus and minus to zoom, 0 to see everything. The list of stars has the same places." aria-describedby="sky-legend">
  <svg id="sky-svg" aria-hidden="true"><defs id="sky-defs"></defs><g id="cam"><g id="auroras"></g><g id="edges"></g><g id="stars"></g></g><g id="labels"></g></svg>
  <div class="welcome" id="welcome" hidden><p>Every point is something in Playground. Lines are connections we’ve drawn between them.</p><p><b>Drag</b> to look around, <b>pinch</b> or scroll to zoom, <b>tap a star</b> to visit it.</p><button type="button" id="welcome-ok">Got it</button></div>
 </div>
 <div class="cam-ctl" role="group" aria-label="Camera"><button type="button" id="z-in" aria-label="Zoom in">+</button><button type="button" id="z-out" aria-label="Zoom out">−</button><button type="button" id="z-fit">Whole sky</button><button type="button" id="z-list" aria-expanded="false" aria-controls="sky-list">List</button></div>
 <p class="legend" id="sky-legend"><span class="lg silver"></span>A path you haven’t walked <span class="lg gold"></span>A path you have <span class="lg dash"></span>Dashed: an association we made</p>
 <aside class="panel" id="panel" hidden aria-labelledby="p-title"></aside>
 <section class="sky-list" id="sky-list" hidden aria-labelledby="list-h"><div class="list-in"><div class="list-top"><h2 id="list-h" tabindex="-1">Every star</h2><button type="button" id="list-close">Back to the sky</button></div>
  <label class="find" for="find">Find a star <input id="find" type="search" autocomplete="off" placeholder="A name, a year, a kind of thing"></label><div id="list-body"></div></div></section>
</div>`;

const svg = document.getElementById('sky-svg'), cam = document.getElementById('cam'), stage = document.getElementById('stage');
const gA = document.getElementById('auroras'), gE = document.getElementById('edges'), gS = document.getElementById('stars'), gL = document.getElementById('labels');
const panel = document.getElementById('panel');
let vw = 1, vh = 1, C = { x: W / 2, y: H / 2, k: 0.5 }, fitK = 0.5, here = null, anim = 0, pendingWalk = null, labelsDirty = true;

/* Auroras are painted once per region into a small image (soft wisps along a curved band), so panning
   and zooming move a picture rather than re-running filters. Teal and violet, as in the reference sky. */
const AU_COL = ['#16C2B0', '#7A3CF0', '#2A9BD8', '#9B4FE0', '#13A89C', '#5B4CF0'];
const auroraCache = {};
function aurora(r){
 if (auroraCache[r.k]) return auroraCache[r.k];
 const c = document.createElement('canvas'), S = 320; c.width = S; c.height = S; const x = c.getContext('2d');
 let sd = 97 + r.k * 131; const rn = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
 const col = AU_COL[r.k % AU_COL.length], rgb = [1, 3, 5].map(i => parseInt(col.slice(i, i + 2), 16));
 x.globalCompositeOperation = 'lighter';
 const bands = 2 + Math.floor(rn() * 2);
 for (let bd = 0; bd < bands; bd++) {
  const a0 = rn() * Math.PI, amp = 26 + rn() * 40, ph = rn() * 6, off = (rn() - .5) * 70, len = .55 + rn() * .35;
  const at = t => { const u = (t - .5) * S * len, v = Math.sin(t * 4.2 + ph) * amp * .5 + off; return [S / 2 + Math.cos(a0) * u - Math.sin(a0) * v, S / 2 + Math.sin(a0) * u + Math.cos(a0) * v]; };
  x.filter = 'blur(14px)';
  for (let i = 0; i < 40; i++) { const t = i / 39, [px, py] = at(t), rad = 8 + 26 * Math.sin(Math.PI * t), al = .035 * Math.sin(Math.PI * t); const g = x.createRadialGradient(px, py, 0, px, py, rad); g.addColorStop(0, `rgba(${rgb},${al})`); g.addColorStop(1, `rgba(${rgb},0)`); x.fillStyle = g; x.beginPath(); x.arc(px, py, rad, 0, 6.283); x.fill(); }
  x.filter = 'blur(2.5px)';
  for (let k = 0; k < 26; k++) { const t0 = rn(), sp = (rn() - .5) * 30, h = 10 + rn() * 34; x.strokeStyle = `rgba(${rgb},${.05 + rn() * .07})`; x.lineWidth = .8 + rn() * 2.2; x.beginPath(); for (let j = 0; j <= 12; j++) { const t = Math.min(1, Math.max(0, t0 - .08 + j * .013)), [px, py] = at(t); const nx = -Math.sin(a0), ny = Math.cos(a0); const q = sp + Math.sin(j * .8 + k) * 3; const X = px + nx * q - ny * 0, Y = py + ny * q - h * (j / 12) * .4; j ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); }
 }
 x.filter = 'none';
 return (auroraCache[r.k] = c.toDataURL());
}
/* Paths curve, as threads do, bending a little to one side chosen from their names. */
function curve(a, b){
 const A = N[a], B = N[b], mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2, dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1;
 let h = 0; for (const ch of a + b) h = (h * 33 + ch.charCodeAt(0)) >>> 0;
 const bend = ((h % 100) / 100 - .5) * 0.5 * L;
 return `M${A.x} ${A.y}Q${(mx - dy / L * bend).toFixed(1)} ${(my + dx / L * bend).toFixed(1)} ${B.x} ${B.y}`;
}
let field = '';
{ let sd = 5; const rn = () => (sd = (sd * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 700; i++) field += `M${(rn() * (W + 600) - 300).toFixed(0)} ${(rn() * (H + 500) - 250).toFixed(0)}h.01`; }
function draw(){
 document.getElementById('sky-defs').innerHTML = `<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
 gA.innerHTML = `<path class="field" d="${field}" vector-effect="non-scaling-stroke"/>` + REG.map(r => { const w = r.rx * 2.6, h = r.ry * 2.6; return `<image data-region="${r.k}" href="${aurora(r)}" x="${(r.cx - w / 2).toFixed(0)}" y="${(r.cy - h / 2).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" preserveAspectRatio="none" opacity="0"/>`; }).join('');
 gE.innerHTML = E.map(e => `<path data-e="${esc([e.a, e.b].sort().join('>'))}" class="${e.basis}" d="${curve(e.a, e.b)}" vector-effect="non-scaling-stroke"/>`).join('');
 gS.innerHTML = Object.values(N).map(n => `<g class="star${PG.collect[n.id] ? ' collect' : ''}" data-id="${esc(n.id)}" transform="translate(${n.x} ${n.y})"><circle class="hit" r="14"/><circle class="halo" r="9"/><circle class="core" r="3"/>${PG.collect[n.id] ? '<circle class="ring" r="8"/>' : ''}</g>`).join('');
 paint();
}
/* Memory drives the light: walked paths gold, visited stars warm, and a region's aurora appears only once
   you have spent time there, growing as you do (11G: arrival, discovery, expansion, evolution). */
function paint(){
 gE.querySelectorAll('path').forEach(l => { const [a, b] = l.dataset.e.split('>'); l.classList.toggle('walked', MEM.walked(a, b)); l.classList.toggle('near', !!here && (a === here || b === here)); });
 gS.querySelectorAll('.star').forEach(s => { const id = s.dataset.id; s.classList.toggle('seen', MEM.seen(id)); s.classList.toggle('here', id === here); s.classList.toggle('next', !!here && (NEAR[here] || []).some(p => p.id === id)); });
 for (const r of REG) { const walked = r.ids.filter(id => MEM.seen(id)).length, f = walked / r.ids.length; const el = gA.querySelector(`[data-region="${r.k}"]`); if (el) el.setAttribute('opacity', walked < 2 ? 0 : Math.min(.85, 0.2 + f * 1.1).toFixed(3)); }
 labelsDirty = true; apply();
}
/* ── Camera ── */
function size(){ const r = stage.getBoundingClientRect(); vw = Math.max(1, r.width); vh = Math.max(1, r.height); svg.setAttribute('viewBox', `0 0 ${vw} ${vh}`); fitK = Math.min(vw / W, vh / H) * 0.98; if (!C.set) { const phone = vw < 700, r0 = REG[0]; C = phone && r0 ? { x: r0.cx, y: r0.cy, k: fitK * 2.1, set: true } : { x: W / 2, y: H / 2, k: fitK, set: true }; } C.k = clampK(C.k); apply(); }
const clampK = k => Math.max(fitK * 0.85, Math.min(fitK * 9, k));
function apply(){
 const tx = vw / 2 - C.x * C.k, ty = vh / 2 - C.y * C.k;
 cam.setAttribute('transform', `translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${C.k.toFixed(4)})`);
 const s = 1 / C.k, z = C.k / fitK;
 gS.querySelectorAll('.star').forEach(g => { const n = N[g.dataset.id], base = 1.5 + Math.min(4, n.deg * 0.45); g.querySelector('.core').setAttribute('r', (base * s * Math.min(1.3, 0.75 + z * 0.12)).toFixed(2)); g.querySelector('.halo').setAttribute('r', (base * 2.4 * s).toFixed(2)); g.querySelector('.hit').setAttribute('r', (22 * s).toFixed(2)); const rg = g.querySelector('.ring'); if (rg) rg.setAttribute('r', (base * 2.6 * s).toFixed(2)); });
 labels();
}
const toScreen = (x, y) => [vw / 2 + (x - C.x) * C.k, vh / 2 + (y - C.y) * C.k];
const toWorld = (sx, sy) => [C.x + (sx - vw / 2) / C.k, C.y + (sy - vh / 2) / C.k];
function zoomAt(sx, sy, f){ const [wx, wy] = toWorld(sx, sy); C.k = clampK(C.k * f); C.x = wx - (sx - vw / 2) / C.k; C.y = wy - (sy - vh / 2) / C.k; bound(); apply(); }
function bound(){ const mx = W * 0.1, my = H * 0.1; C.x = Math.max(-mx, Math.min(W + mx, C.x)); C.y = Math.max(-my, Math.min(H + my, C.y)); }
/* Smooth travel. Following a path flies along it; jumping far pulls back first so you see where you went. */
function glide(to, ms = 750, via){
 cancelAnimationFrame(anim);
 if (still()) { Object.assign(C, to); C.k = clampK(C.k); apply(); return; }
 const from = { ...C }, t0 = performance.now();
 const far = Math.hypot(to.x - from.x, to.y - from.y) * Math.max(from.k, to.k);
 const dip = via || far > Math.max(vw, vh) * 0.9 ? Math.min(from.k, to.k) * (via ? 0.82 : 0.55) : null;
 const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
 const dur = dip ? ms * 1.35 : ms;
 const tick = now => { const t = Math.min(1, (now - t0) / dur), e = ease(t); C.x = from.x + (to.x - from.x) * e; C.y = from.y + (to.y - from.y) * e; const k = from.k + (to.k - from.k) * e; C.k = clampK(dip ? k - (Math.min(from.k, to.k) - dip) * Math.sin(Math.PI * t) : k); apply(); if (t < 1) anim = requestAnimationFrame(tick); };
 anim = requestAnimationFrame(tick);
}
const panelSide = () => vw >= 760;
function focusOn(id, via){ const n = N[id]; const k = clampK(Math.max(C.k, fitK * 2.6)); const off = panelSide() ? (Math.min(420, vw * 0.4) / 2) / k : 0; const offY = panelSide() ? 0 : (vh * 0.18) / k; glide({ x: n.x + off, y: n.y + offY, k }, 800, via); }

/* ── Labels: a hierarchy, placed greedily so nothing overlaps ── */
function labels(){
 labelsDirty = false;
 const z = C.k / fitK, boxes = [], out = [];
 const fits = b => !boxes.some(o => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]);
 const place = (text, sx, sy, cls, size, sides) => {
  if (sx < -40 || sy < -20 || sx > vw + 40 || sy > vh + 20) return;
  const w = text.length * size * 0.52 + 6, h = size * 1.25;
  for (const side of sides) {
   const x = side === 'r' ? sx + 9 : side === 'l' ? sx - 9 - w : sx - w / 2, y = side === 'c' ? sy - h / 2 : sy - h / 2;
   const b = [x, y, x + w, y + h];
   if (b[0] < 4 || b[2] > vw - 4 || b[1] < 4 || b[3] > vh - 4) continue;
   if (fits(b)) { boxes.push(b); out.push(`<text class="${cls}" x="${(side === 'l' ? b[2] - 3 : side === 'c' ? sx : b[0] + 3).toFixed(1)}" y="${(sy + size * 0.36).toFixed(1)}" text-anchor="${side === 'l' ? 'end' : side === 'c' ? 'middle' : 'start'}" font-size="${size}">${esc(text)}</text>`); return; }
  }
 };
 const short = t => t.length > 30 ? t.slice(0, 28).replace(/\s+\S*$/, '') + '…' : t;
 // region names belong to the wide view, and go first
 // stars occupy space too, so labels do not sit on top of them
 for (const n of Object.values(N)) { const [sx, sy] = toScreen(n.x, n.y); boxes.push([sx - 4, sy - 4, sx + 4, sy + 4]); }
 const order = [];
 if (here) { order.push([here, 0]); for (const p of NEAR[here] || []) order.push([p.id, 1]); }
 const byDeg = Object.values(N).slice().sort((a, b) => NEAR[b.id].length - NEAR[a.id].length);
 byDeg.forEach((n, rank) => { const d = NEAR[n.id].length; const tier = PG.collect[n.id] || rank < 9 ? 2 : d >= 4 ? 3 : d >= 2 ? 4 : 5; order.push([n.id, tier]); });
 const shown = new Set();
 for (const [id, tier] of order) {
  if (shown.has(id)) continue;
  const need = tier <= 1 ? 0 : tier === 2 ? 0.9 : tier === 3 ? 1.9 : tier === 4 ? 2.8 : 3.8;
  if (z < need) continue;
  const [sx, sy] = toScreen(N[id].x, N[id].y);
  place(short(N[id].title), sx, sy, `lab t${tier}${MEM.seen(id) ? ' seen' : ''}`, tier === 0 ? 16 : tier <= 2 ? 14 : 12.5, ['r', 'l']);
  shown.add(id);
 }
 gL.innerHTML = out.join('');
}

/* ── Pointer: drag to pan, pinch or wheel to zoom, tap a star to visit ── */
const pts = new Map(); let drag = null, moved = 0, pinch = null;
stage.addEventListener('pointerdown', e => { if (e.target.closest('.welcome')) return; stage.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); cancelAnimationFrame(anim); moved = pts.size > 1 ? 99 : 0; pinch = null; drag = pts.size === 1 ? { x: e.clientX, y: e.clientY, cx: C.x, cy: C.y } : null; hideWelcome(); });
stage.addEventListener('pointermove', e => {
 if (!pts.has(e.pointerId)) return;
 pts.set(e.pointerId, [e.clientX, e.clientY]);
 if (pts.size === 2) { const [a, b] = [...pts.values()], r = stage.getBoundingClientRect(); const d = Math.hypot(a[0] - b[0], a[1] - b[1]), mx = (a[0] + b[0]) / 2 - r.left, my = (a[1] + b[1]) / 2 - r.top; if (pinch && pinch.d > 0) { zoomAt(mx, my, d / pinch.d); C.x -= (mx - pinch.mx) / C.k; C.y -= (my - pinch.my) / C.k; bound(); apply(); } pinch = { d, mx, my }; moved += 10; return; }
 if (drag) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; moved = Math.max(moved, Math.hypot(dx, dy)); C.x = drag.cx - dx / C.k; C.y = drag.cy - dy / C.k; bound(); apply(); }
});
const up = e => {
 if (!pts.has(e.pointerId)) return; pts.delete(e.pointerId); pinch = null;
 if (pts.size === 1) { const [p] = pts.values(); drag = { x: p[0], y: p[1], cx: C.x, cy: C.y }; return; }
 drag = null;
 if (moved < 8 && e.type === 'pointerup') { const r = stage.getBoundingClientRect(), sx = e.clientX - r.left, sy = e.clientY - r.top; let best = null, bd = 26; for (const n of Object.values(N)) { const [x, y] = toScreen(n.x, n.y); const d = Math.hypot(x - sx, y - sy); if (d < bd) { bd = d; best = n.id; } } if (best) { pendingWalk = null; location.hash = '#star-' + best; } }
};
stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
stage.addEventListener('wheel', e => { e.preventDefault(); const r = stage.getBoundingClientRect(); zoomAt(e.clientX - r.left, e.clientY - r.top, Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0022))); hideWelcome(); }, { passive: false });
stage.addEventListener('dblclick', e => { const r = stage.getBoundingClientRect(); const [wx, wy] = toWorld(e.clientX - r.left, e.clientY - r.top); glide({ x: wx, y: wy, k: clampK(C.k * 1.8) }, 450); });
stage.addEventListener('keydown', e => {
 const step = 60 / C.k, map = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
 if (map[e.key]) { e.preventDefault(); C.x += map[e.key][0]; C.y += map[e.key][1]; bound(); apply(); hideWelcome(); }
 else if (e.key === '+' || e.key === '=') { e.preventDefault(); zoomAt(vw / 2, vh / 2, 1.3); }
 else if (e.key === '-' || e.key === '_') { e.preventDefault(); zoomAt(vw / 2, vh / 2, 1 / 1.3); }
 else if (e.key === '0') { e.preventDefault(); fit(); }
});
document.getElementById('z-in').addEventListener('click', () => glide({ x: C.x, y: C.y, k: clampK(C.k * 1.5) }, 300));
document.getElementById('z-out').addEventListener('click', () => glide({ x: C.x, y: C.y, k: clampK(C.k / 1.5) }, 300));
document.getElementById('z-fit').addEventListener('click', () => fit());
function fit(){ glide({ x: W / 2, y: H / 2, k: fitK }, 600); }

/* ── First visit: one short note, then never again ── */
function hideWelcome(){ const w = document.getElementById('welcome'); if (!w.hidden) { w.hidden = true; try { sessionStorage.setItem('pp-sky-welcomed', '1'); } catch (e) {} } }
document.getElementById('welcome-ok').addEventListener('click', () => { hideWelcome(); stage.focus(); });

/* ── The list: every star, by region, with the same places as the map ── */
const listEl = document.getElementById('sky-list'), listBtn = document.getElementById('z-list');
function renderList(q = ''){
 const m = q.trim().toLowerCase();
 const match = id => !m || [N[id].title, N[id].kind, N[id].year, N[id].subject].join(' ').toLowerCase().includes(m);
 document.getElementById('list-body').innerHTML = REG.map(r => { const ids = r.ids.filter(match); if (!ids.length) return ''; return `<section class="lr"><h3><i style="--c:${r.colour}"></i>${esc(r.name)} <small>and nearby</small></h3><ul>${ids.map(id => `<li><a href="#star-${esc(id)}" class="${MEM.seen(id) ? 'seen' : ''}"><b>${esc(N[id].title)}</b><span>${esc(N[id].kind)}${MEM.seen(id) ? ' · visited' : ''}</span></a></li>`).join('')}</ul></section>`; }).join('') || '<p class="none">Nothing in the sky matches that yet.</p>';
}
function toggleList(on){ listEl.hidden = !on; listBtn.setAttribute('aria-expanded', String(on)); document.getElementById('sky-wrap').classList.toggle('listing', on); if (on) { renderList(document.getElementById('find').value); document.getElementById('list-h').focus({ preventScroll: true }); } else stage.focus({ preventScroll: true }); }
listBtn.addEventListener('click', () => toggleList(listEl.hidden));
document.getElementById('list-close').addEventListener('click', () => toggleList(false));
document.getElementById('find').addEventListener('input', e => renderList(e.target.value));

/* ── A star: the panel beside it, and the paths leaving it ── */
function homeLink(n){
 if (!n.home) return '';
 const h = n.home, href = h.view === 'home' ? `#read-${h.item}` : h.view === 'explore' ? `#room-${h.room}` : `#i-${h.item}`;
 return `<a class="p-btn solid" href="${esc(href)}">Find it in ${esc(PLACE[h.view])}</a>`;
}
function pathList(id){
 const ps = paths(id);
 const mood = ps.length > 2 ? 'Several paths leave from here.' : ps.length === 2 ? 'Two paths leave from here.' : 'A quiet corner. One path leads on.';
 return `<section class="p-paths" aria-labelledby="pp-h"><h3 id="pp-h">Paths from here</h3><p class="mood">${mood}</p><ul>${ps.map(p => { const w = MEM.walked(id, p.id); return `<li><a href="#star-${esc(p.id)}" data-walk="${esc(id)}" class="${w ? 'walked' : ''}"><b>${esc(N[p.id].title)}</b><span>${esc(p.e.note)}</span><em class="${p.e.basis}">${p.e.basis === 'fact' ? 'Documented' : 'Our association'}${w ? ' · <i>walked</i>' : ''}</em></a></li>`; }).join('')}</ul></section>`;
}
function renderPanel(id){
 const n = N[id];
 const kept = MEM.inBox(id);
 panel.innerHTML = `<div class="p-grip" aria-hidden="true"></div><div class="p-in"><div class="p-top"><p class="p-kind">${esc(n.kind)}${n.year ? ' · ' + esc(n.year) : ''}</p><a class="p-x" href="#sky" aria-label="Close and see the whole sky">×</a></div>
 <h2 id="p-title" tabindex="-1">${esc(n.title)}</h2>${n.summary ? `<p class="p-sum">${esc(n.summary)}</p>` : ''}
 <div class="p-acts">${PG.collect[id] ? `<button type="button" class="p-btn solid" id="p-card">Open the card</button>` : ''}${homeLink(n)}${n.url ? `<a class="p-btn" href="${esc(n.url)}" target="_blank" rel="noopener">${esc(n.urlLabel || 'Open')} ↗</a>` : ''}<button type="button" class="p-btn" data-keep="${esc(id)}" aria-pressed="${kept}">${kept ? 'In your Shoebox' : 'Keep'}</button></div>
 ${pathList(id)}</div>`;
 panel.hidden = false; document.getElementById('sky-wrap').classList.add('has-panel');
 const card = document.getElementById('p-card'); if (card) card.addEventListener('click', () => openCard(id, card));
}
function openCard(id, from){ const rows = paths(id).slice(0, 3).map(p => `<li><a href="#star-${esc(p.id)}" data-walk="${esc(id)}" class="${MEM.walked(id, p.id) ? 'walked' : ''}"><b>${esc(N[p.id].title)}</b><span>${esc(N[p.id].kind)}${N[p.id].year ? ' · ' + esc(N[p.id].year) : ''}</span><i aria-hidden="true">→</i></a></li>`).join(''); window.COLLECT.show(id, { from, extra: `<ul class="c-rows" aria-label="Paths from here">${rows}</ul>` }); }

/* ── Routing: #sky is the whole sky, #star-<id> a star with its panel ── */
let first = true;
function route(id){
 compute(); draw(); size();
 if (first) { first = false; let w = false; try { w = sessionStorage.getItem('pp-sky-welcomed') === '1'; } catch (e) {} document.getElementById('welcome').hidden = w || MEM.seenCount() > 0 || !!id; }
 toggleList(false);
 if (id && N[id]) {
  const prev = here; here = id;
  const walk = pendingWalk && pendingWalk.from === prev && pendingWalk.to === id && (NEAR[prev] || []).some(p => p.id === id);
  if (walk) MEM.walk(prev, id); else MEM.visit(id);
  pendingWalk = null;
  renderPanel(id); paint();
  focusOn(id, walk);
  document.getElementById('p-title').focus({ preventScroll: true });
  if (PG.collect[id] && !window.COLLECT.isOpen()) setTimeout(() => { if (here === id && !document.getElementById('v-sky').hidden) openCard(id, document.getElementById('p-card')); }, still() ? 0 : 650);
  return N[id].title;
 }
 here = null; panel.hidden = true; document.getElementById('sky-wrap').classList.remove('has-panel'); paint();
 return 'The sky';
}
document.addEventListener('click', e => { const a = e.target.closest('[data-walk]'); if (a) { pendingWalk = { from: a.dataset.walk, to: a.getAttribute('href').slice(6) }; if (window.COLLECT.isOpen()) window.COLLECT.close(true); } });
MEM.on(() => { if (MEM.seenCount() > 0) document.getElementById('welcome').hidden = true; if (!root.hidden) { if (here) { const top = panel.scrollTop; renderPanel(here); panel.scrollTop = top; } paint(); if (!listEl.hidden) renderList(document.getElementById('find').value); } });
new ResizeObserver(() => { if (!root.hidden) size(); }).observe(stage);

window.SKY = {
 route(id, back){ document.getElementById('sky-back').innerHTML = back || ''; return route(id); },
 refresh(){ compute(); if (!root.hidden) { draw(); size(); } },
 paths: id => (N[id] ? paths(id) : []),
 live: () => ({ stars: Object.keys(N).length, paths: E.length, regions: REG.length }),
 camera: () => ({ ...C, fitK }),
};
}
