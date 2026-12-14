/* Collectibles: some stars open as a floating card with their own way of being looked at.
   Dreamcast is an object you turn over (approved public-domain photos); Ma is a character you take apart and
   an interval you can listen to (sound only on request); Bioluminescence is water you stir. */
{
const PG = window.PG, N = PG.nodes, IMG = PG.images;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.body.classList.contains('still');
let open = null, tank = null, audio = null;

function srcList(list){ return `<p class="c-src">Sources: ${list.map(([t, pub, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>, ${esc(pub)}`).join('; ')}.</p>`; }
const RIPPLE = '<svg viewBox="0 0 28 16" aria-hidden="true"><ellipse cx="14" cy="8" rx="13" ry="6.5" fill="none" stroke="currentColor" stroke-width="1.4"/><ellipse cx="14" cy="8" rx="8" ry="4" fill="none" stroke="currentColor" stroke-width="1.4"/><ellipse cx="14" cy="8" rx="3" ry="1.6" fill="currentColor"/></svg>';
const PLAYI = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 1L13 7 2 13z" fill="currentColor"/></svg>';
const MARK = '<svg viewBox="0 0 20 24" aria-hidden="true"><path d="M3 2h14v20l-7-5.5L3 22z" fill="var(--fill,none)" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
/* Treatment C: one card, three ways in. Media first, a gold kicker, a serif name, one line, one action. */
const FACE = {
 dreamcast: { kick: ['Games', '1998'], line: 'Its memory card had its own little screen and buttons, and it plugged into the controller.', act: 'Meet the VMU', icon: PLAYI },
 ma: { kick: ['Japan', 'Design'], line: 'The pause between two notes. The space between two people. What does the gap make possible?', act: 'Hear the pause', icon: PLAYI },
 bioluminescence: { kick: ['Ocean', 'Light'], line: 'A wave breaks in the dark. Thousands of tiny organisms flash blue.', act: 'Stir the water', icon: RIPPLE },
};
function media(id, c){
 if (c.mode === 'object') { const first = IMG[c.images[0]]; return `<div class="c-media obj"><img id="c-img" src="${first.s600}" srcset="${first.s600} 600w, ${first.s1200} 1200w" sizes="(min-width:700px) 420px, 86vw" alt="${esc(first.alt)}"></div>`; }
 if (c.mode === 'type') return `<div class="c-media ma"><div class="ma-stage" id="ma-stage" data-apart="false" aria-hidden="true"><span class="ma-whole">間</span><span class="ma-gate">門</span><span class="ma-sun">日</span></div></div>`;
 return `<div class="c-media glow"><div id="c-tank" class="c-tank"></div></div>`;
}
function more(id, c, n){
 if (c.mode === 'object') return `<p class="c-cap" id="c-cap">Photo: ${esc(IMG[c.images[0]].depicts)}. ${esc(IMG[c.images[0]].credit)}, ${esc(IMG[c.images[0]].license)}.</p>
  <div class="c-turn" role="group" aria-label="Other views">${c.images.map((v, i) => `<button type="button" data-view="${esc(v)}" aria-pressed="${i === 0}">${['Controller', 'Console', 'Memory unit'][i]}</button>`).join('')}</div>
  <ul class="c-facts">${c.facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul>${srcList(c.sources)}`;
 if (c.mode === 'type') return `<p class="ma-read" id="ma-read" aria-live="polite">間, ma: a gate with the sun inside it.</p><div class="c-turn"><button type="button" id="ma-apart" aria-pressed="false">Take the character apart</button></div>
  <label class="ma-gap" for="ma-len">Length of the pause <output id="ma-out">2 seconds</output><input id="ma-len" type="range" min="0.5" max="6" step="0.5" value="2"></label><p class="c-note">Two soft tones and the silence between them. Nothing plays until you ask.</p>
  <ul class="c-facts">${n.facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul>${srcList(n.sources)}`;
 return `<p class="c-note" id="c-tank-desc">${still() ? 'Each tap lights the water once and leaves the light where it was.' : 'Drag through the water. The light follows, then fades.'} The water is an original illustration, not a recording.</p><ul class="c-facts">${n.facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul>${srcList(n.sources)}`;
}
function render(id, extra){
 const n = N[id], c = PG.collect[id], f = FACE[id];
 const kept = window.MEM.inBox(id);
 return `<div class="collect" id="collect" role="dialog" aria-modal="true" aria-labelledby="c-title"><div class="c-scrim" data-cclose></div>
 <div class="c-bar"><button type="button" class="c-back" data-cclose><span aria-hidden="true">←</span> Sky</button><p>Constellation</p><button type="button" class="c-x" data-cclose aria-label="Close">×</button></div>
 <article class="c-card c-${c.mode}" id="c-card"><div class="c-in">
  <button type="button" class="c-mark" data-keep="${esc(id)}" aria-pressed="${kept}" aria-label="Keep in Shoebox">${MARK}</button>
  ${media(id, c)}
  <p class="c-kick">${f.kick.map(esc).join(' <i>/</i> ')}</p>
  <h2 id="c-title" tabindex="-1">${esc(n.title === 'Sega Dreamcast' ? 'Dreamcast' : n.title)}</h2><p class="c-line">${esc(f.line)}</p>
  <button type="button" class="c-act" id="c-act">${f.icon}<span>${esc(f.act)}</span></button>
  ${extra || ''}
  <details class="c-more"><summary>More about it</summary>${more(id, c, n)}</details>
 </div></article></div>`;
}
function wire(id){
 const c = PG.collect[id];
 if (c.mode === 'object') {
  const view = v => { const b = document.querySelector(`#collect [data-view="${v}"]`); const im = IMG[v], img = document.getElementById('c-img');
   img.src = im.s600; img.srcset = `${im.s600} 600w, ${im.s1200} 1200w`; img.alt = im.alt;
   document.getElementById('c-cap').textContent = `Photo: ${im.depicts}. ${im.credit}, ${im.license}.`;
   document.querySelectorAll('#collect [data-view]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  };
  document.querySelectorAll('#collect [data-view]').forEach(b => b.addEventListener('click', () => view(b.dataset.view)));
  document.getElementById('c-act').addEventListener('click', () => { view('img-dreamcast-vmu'); document.querySelector('#collect .c-more').open = true; document.getElementById('c-cap').focus?.(); });
 }
 if (c.mode === 'type') {
  const stage = document.getElementById('ma-stage'), apart = document.getElementById('ma-apart'), read = document.getElementById('ma-read');
  apart.addEventListener('click', () => { const on = stage.dataset.apart !== 'true'; stage.dataset.apart = String(on); apart.setAttribute('aria-pressed', String(on)); apart.textContent = on ? 'Put it back together' : 'Take the character apart'; read.textContent = on ? '門, a gate, and 日, the sun: light coming through the gap.' : '間, ma: a gate with the sun inside it.'; });
  const len = document.getElementById('ma-len'), out = document.getElementById('ma-out'), listen = document.getElementById('c-act');
  len.addEventListener('input', () => { out.textContent = `${len.value} second${len.value === '1' ? '' : 's'}`; });
  listen.addEventListener('click', () => { if (audio) { stopSound(); return; } playInterval(+len.value, listen); });
 }
 if (c.mode === 'water') { tank = window.STIR.mount(document.getElementById('c-tank'), { count: 300, seed: 7, descId: 'c-tank-desc' }); document.getElementById('c-act').addEventListener('click', () => { const say = document.querySelector('#collect .tank-say'); if (say) say.classList.add('gone'); for (let i = 0; i < 5; i++) setTimeout(() => tank && tank.stir(0.15 + i * 0.17, 0.45 + Math.sin(i) * 0.15, 1.6), still() ? 0 : i * 90); }); }
}
function playInterval(gap, btn){
 const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
 const ctx = new C(), t0 = ctx.currentTime + 0.05;
 const tone = (t, f) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 2.5); };
 tone(t0, 523.25); tone(t0 + 0.6 + gap, 392);
 const end = setTimeout(stopSound, (0.6 + gap + 2.6) * 1000);
 audio = { ctx, end, btn }; btn.setAttribute('aria-pressed', 'true'); btn.querySelector('span').textContent = 'Stop the sound';
 document.getElementById('ma-stage').classList.add('sounding');
}
function stopSound(){ if (!audio) return; clearTimeout(audio.end); audio.ctx.close().catch(() => {}); audio.btn.setAttribute('aria-pressed', 'false'); audio.btn.querySelector('span').textContent = 'Hear the pause'; const s = document.getElementById('ma-stage'); if (s) s.classList.remove('sounding'); audio = null; }

/* A slight tilt toward the pointer makes the card feel held; never with reduced motion. */
function tilt(e){ return; const card = document.getElementById('c-card'); if (!card || still() || e.pointerType !== 'mouse') return; const r = card.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; card.style.setProperty('--rx', (-y * 4).toFixed(2) + 'deg'); card.style.setProperty('--ry', (x * 5).toFixed(2) + 'deg'); card.style.setProperty('--fx', (x * 100 + 50).toFixed(0) + '%'); }

function show(id, { from, extra, onClose } = {}){
 close(true);
 const layer = document.getElementById('layer');
 layer.insertAdjacentHTML('beforeend', render(id, extra));
 document.body.classList.add('locked');
 open = { id, from, onClose };
 wire(id);
 const el = document.getElementById('collect');
 el.addEventListener('click', e => { if (e.target.closest('[data-cclose]')) close(); });
 el.addEventListener('pointermove', tilt);
 requestAnimationFrame(() => { el.classList.add('in'); document.getElementById('c-title').focus({ preventScroll: true }); });
}
function close(silent){
 const el = document.getElementById('collect'); if (!el) return;
 stopSound(); if (tank) { tank.destroy(); tank = null; }
 el.remove(); document.body.classList.remove('locked');
 const o = open; open = null;
 if (!silent && o) { if (o.onClose) o.onClose(); if (o.from && document.contains(o.from)) o.from.focus({ preventScroll: true }); }
}
document.addEventListener('keydown', e => { if (e.key === 'Escape' && open) { e.stopPropagation(); close(); } }, true);
window.COLLECT = { show, close, isOpen: () => !!open, has: id => !!PG.collect[id] };
}
