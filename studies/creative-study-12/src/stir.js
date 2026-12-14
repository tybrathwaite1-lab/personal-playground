/* Stir the water: a dark tank of plankton that answers a hand with light. Shared by the Explore room and the
   Bioluminescence collectible. Original illustration made for Playground, not a recording or a photograph.
   With reduced motion it never animates: each tap or key press lights one still ripple that stays. */
{
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.body.classList.contains('still');
function mount(host, opts = {}){
 const n = opts.count || 420;
 host.innerHTML = `<div class="tank"><canvas aria-hidden="true"></canvas>
  <button type="button" class="tank-hit" aria-describedby="${opts.descId || ''}"><span class="tank-say">${still() ? 'Tap to light the water' : 'Move through the water'}</span></button></div>`;
 const canvas = host.querySelector('canvas'), hit = host.querySelector('.tank-hit'), say = host.querySelector('.tank-say');
 const ctx = canvas.getContext('2d');
 let w = 0, h = 0, dpr = 1, raf = 0, alive = true, lastMove = 0, lit = 0;
 let seed = opts.seed || 31;
 const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
 const P = Array.from({ length: n }, () => ({ x: rnd(), y: rnd(), d: rnd(), e: 0, vx: 0, vy: 0, s: 0.6 + rnd() * 1.4 }));
 /* A wave already breaking when you arrive: plankton along one curved crest keep a faint glow of their own. */
 for (const p of P) { const crest = 0.58 + 0.16 * Math.sin(p.x * 5.2 + 0.6) - p.x * 0.12, d = Math.abs(p.y - crest); p.base = d < 0.07 ? 0.42 * (1 - d / 0.07) * (0.5 + p.d * 0.5) : 0; }
 function size(){ const r = host.querySelector('.tank').getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); w = Math.max(1, r.width); h = Math.max(1, r.height); canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw(); }
 function stir(x, y, power){
  for (const p of P) { const dx = p.x * w - x, dy = p.y * h - y, d = Math.hypot(dx, dy), R = 70 * power; if (d < R) { const k = 1 - d / R; p.e = Math.min(1, p.e + k * 0.9); if (!still()) { p.vx += (dx / (d || 1)) * k * 0.0016 * power; p.vy += (dy / (d || 1)) * k * 0.0016 * power; } } }
  lit++;
  if (lit === 1 && opts.onFirst) opts.onFirst();
  if (still()) draw(); else wake();
 }
 function draw(){
  ctx.globalCompositeOperation = 'source-over';
  const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#04101c'); g.addColorStop(1, '#010509');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = 'lighter';
  for (const p of P) {
   const x = p.x * w, y = p.y * h, e = Math.max(p.e, p.base * (1 - Math.min(1, Math.hypot(p.vx, p.vy) * 400)));
   ctx.fillStyle = `rgba(120,170,200,${0.10 + p.d * 0.12})`; ctx.fillRect(x, y, p.s, p.s);
   if (e > 0.02) { const r = 3 + e * 14 * p.s; const gl = ctx.createRadialGradient(x, y, 0, x, y, r); gl.addColorStop(0, `rgba(150,240,255,${0.9 * e})`); gl.addColorStop(0.35, `rgba(40,170,255,${0.45 * e})`); gl.addColorStop(1, 'rgba(0,60,140,0)'); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill(); }
  }
 }
 function step(){
  raf = 0; if (!alive) return;
  let busy = false;
  for (const p of P) { p.x += p.vx; p.y += p.vy; p.vx *= 0.92; p.vy *= 0.92; p.e *= 0.965; if (p.e > 0.02 || Math.abs(p.vx) + Math.abs(p.vy) > 1e-5) busy = true; if (p.x < 0) p.x += 1; if (p.x > 1) p.x -= 1; if (p.y < 0) p.y += 1; if (p.y > 1) p.y -= 1; }
  draw(); if (busy) wake();
 }
 function wake(){ if (!raf && alive) raf = requestAnimationFrame(step); }
 const local = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
 hit.addEventListener('pointermove', e => { if (still()) return; const now = performance.now(); if (now - lastMove < 16) return; lastMove = now; const [x, y] = local(e); stir(x, y, e.pointerType === 'touch' ? 1.3 : 1); say.classList.add('gone'); });
 hit.addEventListener('pointerdown', e => { const [x, y] = local(e); stir(x, y, 1.5); say.classList.add('gone'); });
 hit.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); stir(w * (0.25 + rnd() * 0.5), h * (0.3 + rnd() * 0.4), 1.8); say.classList.add('gone'); } });
 const ro = new ResizeObserver(size); ro.observe(host.querySelector('.tank'));
 size();
 return { stir: (fx, fy, p) => stir(fx * w, fy * h, p || 1.6), destroy(){ alive = false; ro.disconnect(); if (raf) cancelAnimationFrame(raf); }, lit: () => lit };
}
window.STIR = { mount };
}
