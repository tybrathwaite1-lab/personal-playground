/* Home: this week's edition behind an illustrated cover. Each edition is a building; each window is one of its
   six pieces. The edition is chosen by date with production's rule (not a draft, and its date has come), so
   the cover changes by itself every week. Earlier editions stay on the shelf. */
{
const PG = window.PG, MEM = window.MEM;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const day = iso => { const d = new Date(iso + 'T12:00:00'); return `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`; };
const COLUMN = { blackbook: 'Drawn', screen: 'Screen', 'rabbit-hole': 'Rabbit hole', archive: 'Archive', lab: 'Lab', 'select-player': 'Play', fit: 'Fit', 'after-hours': 'After hours', soundsystem: 'Sound', 'field-trip': 'Field trip', 'local-find': 'Local find' };
const COLUMN_NAME = c => COLUMN[c] || c;
const ITEMS = {}; for (const e of PG.editions) for (const it of e.items) ITEMS[it.id] = { ...it, edition: e };
const app = document.getElementById('v-home');
let showing = null, reader = null;

const live = () => PG.editions.filter(e => e.from <= MEM.today() && e.cover);
const current = () => live().slice(-1)[0];
const next = () => PG.editions.find(e => e.from > MEM.today());

/* The cover is a Vertical Neighborhood: one hand-drawn apartment block, the same building every week, seen at
   a different hour. Six rooms are lit and open onto this edition's pieces; the rest of the block just lives. */
const HOUR = {
 panels: { sky: ['#F7B08A', '#F27F6B', '#C9617A'], sun: '#FFD9A0', wallA: '#4E8F86', wallB: '#C4574A', trim: '#2E5A56', room: '#F8C978', dark: '#3B3A4A', ink: '#2B1E1A', lit: .9, label: 'apricot sunset' },
 homepages: { sky: ['#1B1C4A', '#0E1033', '#070820'], sun: null, wallA: '#2E4E57', wallB: '#5A2E3A', trim: '#1C3036', room: '#F3D27A', dark: '#151827', ink: '#1A1420', lit: .12, label: 'after midnight' },
 capsule: { sky: ['#CFEFF0', '#A8DCE6', '#8FC6DD'], sun: '#FFF6D8', wallA: '#6FB3AE', wallB: '#D9776A', trim: '#3E7A77', room: '#FBE2A6', dark: '#5D7380', ink: '#24302F', lit: .35, label: 'early morning' },
 shopfront: { sky: ['#D8D3CF', '#C6C0C6', '#AFA9B6'], sun: null, wallA: '#5E8C84', wallB: '#B85C4E', trim: '#3B5E58', room: '#F7CF86', dark: '#4A4A58', ink: '#2A2020', lit: .45, label: 'a grey afternoon' },
};
function scene(col, x, y, w, h, ink, v = 0){
 const s = `stroke="${ink}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"`, f = `fill="${ink}"`;
 const cx = x + w / 2, by = y + h - 14;
 const S = {
  blackbook: `<path ${s} d="M${cx - 40} ${by}l14-46h52l-10 46z"/><path ${s} d="M${cx - 20} ${by - 30}l24-6M${cx - 18} ${by - 20}l30-4"/><path ${s} d="M${cx + 34} ${by - 56}l18-12M${cx + 52} ${by - 68}l6 10"/><circle cx="${cx + 56}" cy="${by - 52}" r="7" fill="#FFF2C0"/><circle cx="${cx - 56}" cy="${by - 34}" r="9" ${f}/><path ${s} d="M${cx - 56} ${by - 24}v24M${cx - 56} ${by - 16}l18-8"/>`,
  screen: `<rect x="${cx - 34}" y="${by - 48}" width="54" height="40" rx="5" fill="#BFE8FF" stroke="${ink}" stroke-width="2"/><path d="M${cx - 12} ${by - 36}v16l14-8z" ${f}/><path ${s} d="M${cx - 30} ${by - 8}h46"/><circle cx="${cx + 46}" cy="${by - 32}" r="8" ${f}/><path ${s} d="M${cx + 38} ${by}c0-14 4-20 8-22c4 2 8 8 8 22"/>`,
  'select-player': `${[0, 1, 2].map(i => `<path d="M${x + 18 + i * 34} ${by}v-46l6-10h20l2 10v46z" fill="${['#FF83B7', '#83E3F1', '#C39AFF'][i]}" stroke="${ink}" stroke-width="2"/><rect x="${x + 25 + i * 34}" y="${by - 50}" width="14" height="12" fill="#1a1420"/>`).join('')}<circle cx="${x + w - 30}" cy="${by - 38}" r="8" ${f}/><path ${s} d="M${x + w - 30} ${by - 28}v28"/>`,
  archive: `${[0, 1, 2].map(r => `<path ${s} d="M${x + 14} ${by - r * 22}h${w - 28}"/>${[0, 1, 2, 3, 4].map(k => `<rect x="${x + 20 + k * (w - 40) / 5}" y="${by - r * 22 - 16}" width="${(w - 40) / 5 - 6}" height="14" fill="${['#E8B66A', '#D9776A', '#9FC7B8'][(k + r) % 3]}" stroke="${ink}" stroke-width="1.5"/>`).join('')}`).join('')}`,
  lab: `<path ${s} d="M${x + 16} ${by - 18}h${w - 32}M${x + 22} ${by - 18}v18M${x + w - 22} ${by - 18}v18"/><path d="M${cx - 10} ${by - 50}h12M${cx - 8} ${by - 50}v12l-10 18h28l-10-18v-12" fill="#BDF0D0" stroke="${ink}" stroke-width="2"/><rect x="${cx + 26}" y="${by - 40}" width="22" height="22" rx="3" fill="#2a2a38" stroke="${ink}" stroke-width="2"/><circle cx="${cx + 37}" cy="${by - 29}" r="4" fill="#FF83B7"/>`,
  fit: `<path ${s} d="M${x + 18} ${by - 56}h${w - 36}"/>${[0, 1, 2, 3].map(k => `<path d="M${x + 28 + k * (w - 56) / 3} ${by - 56}l-12 8 4 10 6-2v26h22v-26l6 2 4-10-12-8z" fill="${['#83E3F1', '#FF83B7', '#F4C632', '#C39AFF'][k]}" stroke="${ink}" stroke-width="1.6"/>`).join('')}`,
  'rabbit-hole': `<circle cx="${cx}" cy="${by - 30}" r="26" fill="#2a1f45" stroke="${ink}" stroke-width="2"/><path d="M${cx} ${by - 30}m-3 0a3 3 0 1 1 6 0a8 8 0 1 1-16 0a13 13 0 1 1 26 0a18 18 0 1 1-36 0" fill="none" stroke="#C39AFF" stroke-width="2"/><circle cx="${cx + 46}" cy="${by - 34}" r="8" ${f}/><path ${s} d="M${cx + 46} ${by - 24}v24"/>`,
  'local-find': `<path ${s} d="M${x + 14} ${by - 22}h${w - 28}v22"/>${[0, 1, 2, 3, 4].map(k => `<rect x="${x + 22 + k * 18}" y="${by - 50}" width="12" height="20" rx="3" fill="${['#F4C632', '#D9776A', '#9FC7B8'][k % 3]}" stroke="${ink}" stroke-width="1.5"/>`).join('')}<circle cx="${x + w - 34}" cy="${by - 40}" r="8" ${f}/>`,
 };
 const ALT = {
  blackbook: `<path ${s} d="M${cx - 10} ${by}l18-60M${cx + 30} ${by}l-18-60M${cx - 4} ${by - 22}h28"/><rect x="${cx - 14}" y="${by - 70}" width="46" height="36" fill="#FFF8E6" stroke="${ink}" stroke-width="2"/><path d="M${cx - 6} ${by - 44}c8-14 18-14 30-6" stroke="#2E46C8" stroke-width="2.5" fill="none"/><circle cx="${cx - 48}" cy="${by - 40}" r="9" ${f}/><path ${s} d="M${cx - 48} ${by - 30}v30M${cx - 48} ${by - 22}l22-14"/>`,
  screen: `${[0, 1, 2].map(k => `<path d="M${x + 24 + k * 50} ${by}v-16a12 12 0 0 1 24 0v16" fill="#C4574A" stroke="${ink}" stroke-width="2"/>`).join('')}<rect x="${x + 20}" y="${y + 26}" width="${w - 40}" height="${h * 0.36}" fill="#BFE8FF" stroke="${ink}" stroke-width="2"/><path d="M${cx - 30} ${y + 52}c14-10 34-10 60 4" stroke="${ink}" stroke-width="2" fill="none"/>`,
 };
 const out = (v % 2 && ALT[col]) ? ALT[col] : S[col] || S.archive;
 return v % 2 && !ALT[col] ? `<g transform="translate(${2 * cx} 0) scale(-1 1)">${out}</g>` : out;
}
function cover(e){
 const P = HOUR[e.cover] || HOUR.panels, its = e.items, read = id => MEM.seen('read:' + id);
 let sd = e.issue * 977; const rn = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
 const W2 = 600, H2 = 780, rows = [120, 270, 420], RH = 132;
 const slots = [[40, rows[0], 230, RH], [330, rows[0] + 18, 236, RH], [40, rows[1], 230, RH], [330, rows[1] + 18, 236, RH], [40, rows[2], 230, RH], [330, rows[2] + 18, 236, RH]];
 const filler = (x, y, w, h) => { let o = ''; for (let i = 0; i < 3; i++) { const on = rn() < P.lit; o += `<rect x="${x + 6 + i * ((w - 12) / 3)}" y="${y}" width="${(w - 12) / 3 - 8}" height="${h}" fill="${on ? P.room : P.dark}" stroke="${P.trim}" stroke-width="3"/>${on ? '' : `<path d="M${x + 6 + i * ((w - 12) / 3)} ${y + h / 2}h${(w - 12) / 3 - 8}" stroke="${P.trim}" stroke-width="2"/>`}`; } return o; };
 const laundry = (x1, y1, x2, y2) => { let o = `<path d="M${x1} ${y1}Q${(x1 + x2) / 2} ${Math.max(y1, y2) + 18} ${x2} ${y2}" stroke="#2B1E1A" stroke-width="1.3" fill="none"/>`; for (let i = 1; i < 7; i++) { const t = i / 7, px = x1 + (x2 - x1) * t, py = y1 + (y2 - y1) * t + Math.sin(Math.PI * t) * 16; o += `<path d="M${px - 7} ${py}h14v${12 + rn() * 10}h-14z" fill="${['#F6F0E6', '#F3A6B4', '#9CC9E8', '#F4C632', '#E8E0D2'][Math.floor(rn() * 5)]}" stroke="#2B1E1A" stroke-width="1"/>`; } return o; };
 const room = (it, i) => { const [x, y, w, h] = slots[i]; return `<a href="#read-${esc(it.id)}" class="room${read(it.id) ? ' lit' : ''}" aria-label="${esc(it.title)}"><rect class="rm" x="${x}" y="${y}" width="${w}" height="${h}" fill="${P.room}" stroke="${P.trim}" stroke-width="5"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#warm)" opacity=".55"/><path d="M${x + w / 2 - 14} ${y + 4}v10" stroke="${P.ink}" stroke-width="1.6"/><circle class="bulb" cx="${x + w / 2 - 14}" cy="${y + 19}" r="5" fill="#FFF4C8"/>
  ${scene(it.column, x, y, w, h, P.ink, its.slice(0, i).filter(o => o.column === it.column).length)}<rect class="sel" x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" rx="4" fill="none"/>
  <g class="tag"><rect x="${x + 8}" y="${y + h - 30}" width="${Math.min(w - 16, 14 + COLUMN_NAME(it.column).length * 8.4)}" height="22" rx="11" fill="#19132E" opacity=".82"/><text x="${x + 18}" y="${y + h - 15}" class="wl">${esc(COLUMN_NAME(it.column))}</text></g></a>`; };
 const sky = `<defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">${P.sky.map((c, i) => `<stop offset="${i / (P.sky.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient><radialGradient id="warm" cx=".5" cy=".2" r=".9"><stop offset="0" stop-color="#FFF6D0"/><stop offset="1" stop-color="#FFF6D0" stop-opacity="0"/></radialGradient></defs>
  <rect width="${W2}" height="${H2}" fill="url(#dusk)"/>${P.sun ? `<circle cx="${70}" cy="${210}" r="46" fill="${P.sun}" opacity=".9"/>` : Array.from({ length: 40 }, () => `<circle cx="${(rn() * W2).toFixed(0)}" cy="${(rn() * 260).toFixed(0)}" r="${(rn() * 1.3 + .3).toFixed(1)}" fill="#fff" opacity=".8"/>`).join('')}
  ${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 70 - 10}" y="${300 + rn() * 80}" width="${40 + rn() * 30}" height="400" fill="${P.sky[2]}" opacity=".55"/>`).join('')}`;
 const roof = `<g stroke="${P.ink}" stroke-width="2.5"><rect x="80" y="40" width="54" height="56" rx="6" fill="#9A6A4E"/><path d="M80 58h54M80 76h54M88 96l-6 22M126 96l6 22" fill="none"/><rect x="420" y="22" width="62" height="70" rx="7" fill="#7E9C94"/><path d="M420 44h62M420 66h62M430 92l-6 44M472 92l6 44" fill="none"/><path d="M210 90V40M196 52h28M200 64h20M520 112V70M508 80h24" fill="none"/></g>`;
 const body = `<rect x="26" y="100" width="258" height="560" fill="${P.wallA}" stroke="${P.ink}" stroke-width="3"/><rect x="316" y="118" width="264" height="542" fill="${P.wallB}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M284 140h32M284 290h32M284 440h32M284 590h32" stroke="${P.ink}" stroke-width="3"/><path d="M290 660L316 590L290 520L316 450L290 380L316 310L290 240L316 170" stroke="${P.ink}" stroke-width="2.5" fill="none"/>
  ${[0, 1, 2].map(r => `<path d="M20 ${rows[r] + RH + 6}h270M310 ${rows[r] + RH + 24}h276" stroke="${P.trim}" stroke-width="8"/>`).join('')}
  ${filler(40, 590, 230, 50)}${filler(330, 604, 236, 40)}${filler(40, 106, 230, 10)}
  <path d="M578 140V660M24 150V660" stroke="#8C8C92" stroke-width="4"/><path d="M578 300h-10M578 450h-10M24 260h10M24 410h10" stroke="#8C8C92" stroke-width="4"/>
  <path d="M30 580h250l-14 18H44z" fill="url(#stripe)" stroke="${P.ink}" stroke-width="2"/><defs><pattern id="stripe" width="20" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#F6EEE2"/><rect x="10" width="10" height="10" fill="#D9574A"/></pattern></defs>
  <rect x="246" y="230" width="30" height="20" rx="3" fill="#E9E4DA" stroke="${P.ink}" stroke-width="2"/><rect x="536" y="400" width="32" height="22" rx="3" fill="#E9E4DA" stroke="${P.ink}" stroke-width="2"/>
  <path d="M0 700h${W2}v${H2 - 700}H0z" fill="#3A2C2A"/><path d="M0 700h${W2}" stroke="${P.ink}" stroke-width="3"/>`;
 const plants = [[50, 262], [360, 282], [250, 412], [540, 562]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-10 0h20l-3 14h-14z" fill="#B5603E" stroke="${P.ink}" stroke-width="1.6"/><path d="M0 0c-14-6-18-20-10-24c4 8 8 14 10 24c2-10 8-20 16-22c4 8-4 18-16 22" fill="#4F9A5A" stroke="${P.ink}" stroke-width="1.4"/></g>`).join('');
 return `<svg class="cv" viewBox="0 0 ${W2} ${H2}" role="group" aria-label="${esc(e.title)}: an apartment block at ${P.label}. Six lit rooms, one for each piece in this edition.">${sky}${roof}${body}${its.map(room).join('')}${plants}${laundry(0, 110, 26, 150)}${laundry(284, 262, 316, 266)}${laundry(580, 300, 600, 330)}</svg>`;
}

function piece(it){
 const kept = MEM.inBox(it.id);
 return `<article class="piece" id="p-${esc(it.id)}"><p class="col">${esc(COLUMN[it.column] || it.column)}</p><h3><a href="#read-${esc(it.id)}">${esc(it.title)}</a></h3><p class="dek">${esc(it.dek)}</p>
 <div class="pc-acts"><a class="read" href="#read-${esc(it.id)}">Read <span aria-hidden="true">·</span> ${Math.max(1, Math.round(it.body.join(' ').split(/\s+/).length / 200))} min</a><button type="button" class="mini" data-keep="${esc(it.id)}" data-title="${esc(it.title)}" data-kind="${esc('No. ' + String(it.edition.issue).padStart(2, '0') + ', ' + it.edition.title)}" data-where="#read-${esc(it.id)}" aria-pressed="${kept}">${kept ? 'Kept' : 'Keep'}</button></div></article>`;
}

function render(){
 const cur = current(), e = showing || cur, isNow = e === cur, nx = next();
 const shelf = live().filter(x => x !== e).reverse();
 const glow = window.SKY_HAS && window.SKY_HAS('explore-glow');
 const pulsePick = window.PULSE && window.PULSE.pick();
 app.innerHTML = `<div class="in">
 <header class="mast"><a class="pp-word" href="#home"><i aria-hidden="true"></i>Personal Playground</a><p class="today">${day(MEM.today())}</p></header>
 <div class="ed-grid"><section class="ed-head" aria-labelledby="h-home"><p class="stamp">${isNow ? 'This week' : 'From the shelf'} · No. ${String(e.issue).padStart(2, '0')}</p><h1 id="h-home" tabindex="-1">${esc(e.title)}</h1><p class="ed-intro">${esc(e.intro)}</p>${isNow ? '' : `<a class="to-now" href="#home">Back to this week’s edition, ${esc(cur.title)}</a>`}</section><figure class="cover-wrap">${cover(e)}<figcaption>${esc(e.line)} <span class="cv-hint">Every window is a piece; windows you’ve opened stay lit.</span></figcaption></figure>
 <section class="pieces" aria-label="In this edition">${e.items.map(it => piece({ ...it, edition: e })).join('')}</section></div>
 <section class="shelf" aria-labelledby="h-shelf"><h2 id="h-shelf">Earlier editions</h2>${shelf.length ? `<ul>${shelf.map(x => `<li><a href="#edition-${esc(x.slug)}"><span class="sh-no">No. ${String(x.issue).padStart(2, '0')}</span><b>${esc(x.title)}</b><small>${esc(x.theme)}</small></a></li>`).join('')}</ul>` : '<p>This is the first one.</p>'}
 ${nx ? `<p class="next">The next edition arrives ${day(nx.from)}.</p>` : ''}</section>
 <section class="meanwhile" aria-labelledby="h-meanwhile"><h2 id="h-meanwhile">Meanwhile</h2><div class="doors">
  ${glow ? `<a class="door water" href="#room-glow"><small>In Explore</small><b>Stir the water</b><span>A dark tank that answers your hand with light.</span></a>` : ''}
  ${pulsePick ? `<a class="door board" href="#i-${esc(pulsePick.id)}"><small>On Pulse · ${esc(pulsePick.when)}</small><b>${esc(pulsePick.title)}</b><span>${esc(pulsePick.note.split('. ')[0])}.</span></a>` : ''}
  <a class="door sky" href="#sky"><small>The sky</small><b>Everything here is connected to something</b><span>Wander from star to star. The paths you take stay lit.</span></a></div></section>
 </div>`;
}

/* ── Reading a piece ── */
function openReader(id){
 const it = ITEMS[id]; if (!it) return false;
 closeReader(true);
 const kept = MEM.inBox(id);
 document.getElementById('layer').insertAdjacentHTML('beforeend', `<div class="reader" id="reader" role="dialog" aria-modal="true" aria-labelledby="r-title"><div class="r-scrim" data-rclose></div><article class="r-card">
 <div class="r-top"><p class="col">${esc(COLUMN[it.column] || it.column)} · No. ${String(it.edition.issue).padStart(2, '0')}, ${esc(it.edition.title)}</p><button type="button" class="r-x" data-rclose>Close</button></div>
 <h2 id="r-title" tabindex="-1">${esc(it.title)}</h2><p class="dek">${esc(it.dek)}</p>${it.body.map(p => `<p>${esc(p)}</p>`).join('')}
 ${it.why ? `<p class="why"><b>Why it’s here</b> ${esc(it.why)}</p>` : ''}
 <div class="r-acts"><button type="button" class="r-btn" data-keep="${esc(id)}" data-title="${esc(it.title)}" data-kind="${esc('No. ' + String(it.edition.issue).padStart(2, '0') + ', ' + it.edition.title)}" data-where="#read-${esc(id)}" aria-pressed="${kept}">${kept ? 'In your Shoebox' : 'Keep in Shoebox'}</button>${it.sources[0] ? `<a class="r-btn quiet" href="${esc(it.sources[0].url)}" target="_blank" rel="noopener">${esc(it.sources[0].label)} ↗</a>` : ''}</div>
 ${window.THREAD_HINT ? window.THREAD_HINT(id, 'light') : ''}
 ${it.sources.length ? `<p class="r-src">Sources: ${it.sources.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join('; ')}.</p>` : ''}</article></div>`);
 document.body.classList.add('locked');
 reader = id; MEM.visit('read:' + id);
 const el = document.getElementById('reader'); requestAnimationFrame(() => el.classList.add('in'));
 el.addEventListener('click', e => { if (e.target.closest('[data-rclose]')) close(); });
 document.getElementById('r-title').focus({ preventScroll: true });
 return true;
}
function closeReader(silent){ const el = document.getElementById('reader'); if (!el) return; el.remove(); document.body.classList.remove('locked'); const was = reader; reader = null; if (!silent && was) { const w = document.querySelector(`#v-home a[href="#read-${CSS.escape(was)}"]`); if (w) w.focus({ preventScroll: true }); } }
let pushed = false;
function close(){ if (pushed) { pushed = false; history.back(); } else { history.replaceState(null, '', '#home'); closeReader(); } }
document.addEventListener('click', e => { if (e.target.closest('a[href^="#read-"]') && !e.target.closest('#reader')) pushed = true; });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.getElementById('reader')) close(); });

window.HOME = {
 render,
 /* #home, #edition-<slug>, #read-<id>. Returns true when it opened something over Home. */
 route(h){
  const m = /^#edition-([a-z0-9-]+)$/.exec(h), r = /^#read-([a-z0-9-]+)$/.exec(h);
  if (m) { const e = live().find(x => x.slug === m[1]); showing = e && e !== current() ? e : null; render(); closeReader(true); return 'edition'; }
  if (r) { const it = ITEMS[r[1]]; if (it && it.edition.from <= MEM.today()) { if (it.edition !== (showing || current())) { showing = it.edition === current() ? null : it.edition; render(); } openReader(r[1]); return 'read'; } return null; }
  const was = reader;
  if (was) render(); else if (showing) { showing = null; render(); }
  closeReader(true);
  if (was) { const w = app.querySelector(`.pieces a[href="#read-${CSS.escape(was)}"]`); if (w) w.focus({ preventScroll: true }); }
  return was ? 'closed' : 'home';
 },
 items: ITEMS, current, live, closeReader: () => { if (reader) { closeReader(true); render(); } },
};
}
