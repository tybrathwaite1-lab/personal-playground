/* Creative Study 09 (PR #73 @ 05e79d7): the board, radar, flyers and details sheet, copied unchanged except
   for the integration points marked "Study 10", the mount, ids and the dated-content label. */
{
/* ── The board: real possibilities, checked on 9 December 2026. Where a source doesn't publish a detail, it says so. ── */
const POSTED = '2026-12-09';
const ITEMS = [
{ id:'lights', section:'tonight', c:'#FFD84D', date:'2026-12-09', until:'2027-01-01', when:'Tonight, and every night to 1 January', title:'Walk the waterfront lights',
  note:'No plan needed, and it’s over whenever you’ve had enough. Thousands of lights along the downtown waterfront, from the parks out onto the Pier.',
  facts:['Downtown St. Pete', 'Outdoors'], reach:'here', tags:['people','easy'],
  details:[['When','Nightly, 28 November to 1 January'],['Where','North Straub Park, South Straub Park, Pioneer Park and the St. Pete Pier'],['Cost',null],['Hours',null],['Drop in','Yes: a walk, not an event'],['Bring','Nothing']],
  links:[['City holiday events','https://stpeteparksrec.org/holidayevents']], sources:[['St. Pete Parks & Recreation, Holiday Events','https://stpeteparksrec.org/holidayevents'],['A. J. Warren, downtown holiday guide','https://ajwarren.com/blog/hosting-guests-in-downtown-st-pete-this-holiday-season-saturday-by-saturday']] },
{ id:'awards', section:'home', c:'#83E3F1', date:'2026-12-10', when:'Thursday 10 December, 7:30 pm ET', title:'The Game Awards, live',
  note:'Three and a half hours of trailers and speeches. Put it on, half-watch, and wait for the one reveal that makes you sit up.',
  facts:['From home', 'Free to stream'], reach:'home', tags:['free','home','easy'],
  details:[['When','Thursday 10 December, 7:30 to 11 pm Eastern'],['Where','Live from the Peacock Theater, Los Angeles; streamed on YouTube and, for the first time, Disney+'],['Cost','Free on YouTube'],['Spectators','Anyone, anywhere with a screen'],['Bring','Nothing']],
  links:[['Gematsu event listing','https://www.gematsu.com/event/the-game-awards-2026']], sources:[['Gematsu, The Game Awards 2026','https://www.gematsu.com/event/the-game-awards-2026'],['GamingBolt, date confirmed','https://gamingbolt.com/the-game-awards-2026-confirmed-for-december-10th/amp']] },
{ id:'shuffle', section:'weekend', day:'Friday', c:'#FF83B7', date:'2026-12-11', when:'Friday 7–10 pm', title:'Friday night shuffleboard',
  note:'Nobody arrives good at this. String lights, music, and a game you can learn in five minutes, at a club that has been here since 1924.',
  facts:['Mirror Lake', '$10 for non-members'], reach:'here', tags:['people','easy'],
  details:[['When','Fridays, 7 to 10 pm, weather permitting'],['Where','St. Petersburg Shuffleboard Club, 559 Mirror Lake Dr N'],['Cost','$10 for non-members (Tampa Bay 28); membership allows free play'],['Beginners','Staff and volunteers set you up on a court and show you how to play'],['Bring','Food and drinks are allowed, including alcohol, but no glass'],['Who comes','All ages: kids, grandparents, college students']],
  links:[['Visit St. Pete/Clearwater listing','https://www.visitstpeteclearwater.com/event/weekly-friday-night-shuffleboard-st-pete/62271']], sources:[['Visit St. Pete/Clearwater, Weekly Friday Night Shuffleboard','https://www.visitstpeteclearwater.com/event/weekly-friday-night-shuffleboard-st-pete/62271'],['Tampa Bay 28, a Friday night hotspot','https://www.tampabay28.com/lifestyle/taste-and-see/st-petersburg-shuffleboard-club-is-a-friday-night-hotspot'],['Christian Science Monitor, “the Wimbledon of shuffleboard”','https://www.csmonitor.com/The-Culture/2025/0313/st-petersburg-florida-shuffleboard-club']] },
{ id:'market', section:'weekend', day:'Saturday', c:'#FFD84D', date:'2026-12-12', when:'Saturday 9 am–2 pm', title:'Saturday Morning Market',
  note:'Go hungry and leave with something you didn’t plan to buy. Rows of local food, produce and makers, every Saturday through the season.',
  facts:['Al Lang Stadium lot', 'Free entry'], reach:'here', tags:['free','people','easy'],
  details:[['When','Saturdays, 9 am to 2 pm (October to May)'],['Where','Al Lang Stadium parking lot, 100 1st Ave SE'],['Cost','Free admission; vendors charge'],['Drop in','Yes, rain or shine'],['Parking','South Core and Sundial garages, metered street parking']],
  links:[['Visit St. Pete/Clearwater listing','https://www.visitstpeteclearwater.com/event/st-pete-saturday-morning-market/2061']], sources:[['Visit St. Pete/Clearwater, St. Pete Saturday Morning Market','https://www.visitstpeteclearwater.com/event/st-pete-saturday-morning-market/2061'],['I Love the Burg, weekend events','https://ilovetheburg.com/st-pete-weekend-events/']] },
{ id:'artwalk', section:'weekend', day:'Saturday', c:'#C39AFF', date:'2026-12-12', when:'Saturday 5–9 pm', title:'Second Saturday ArtWalk',
  note:'You don’t need to know anything about art. Walk in, look, walk out; the studios expect exactly that.',
  facts:['Five arts districts', 'Openings'], reach:'here', tags:['people'],
  details:[['When','Saturday 12 December, 5 to 9 pm'],['Where','Galleries and studios across five St. Petersburg arts districts'],['Cost',null],['Drop in','Yes: gallery and studio openings for new exhibits']],
  links:[['I Love the Burg, this weekend','https://ilovetheburg.com/st-pete-weekend-events/']], sources:[['I Love the Burg, weekend events (updated 8 December)','https://ilovetheburg.com/st-pete-weekend-events/']] },
{ id:'boats', section:'weekend', day:'Saturday', c:'#83E3F1', date:'2026-12-12', when:'Saturday 6:30 pm', title:'Boats in lights on the bay',
  note:'You don’t need to be into boats to enjoy this one. It’s a good excuse to spend an evening by the water and see something different.',
  facts:['From the Pier or North Shore Park', 'Free'], reach:'here', tags:['free','people','easy'], lead:true,
  details:[['When','Saturday 12 December, from 6:30 pm, leaving St. Pete Municipal Marina'],['Where to watch','The St. Pete Pier, the Vinoy yacht basin, North Shore Park or Flora Wylie Park'],['Cost','Free to watch'],['Drop in','Yes; no registration'],['Parking','Free street parking near North Shore and Vinoy parks; metered lots at the Pier']],
  links:[['Visit St. Pete/Clearwater listing','https://www.visitstpeteclearwater.com/event/downtown-st-pete-lighted-boat-parade/48566']], sources:[['Visit St. Pete/Clearwater, Downtown St. Pete Lighted Boat Parade','https://www.visitstpeteclearwater.com/event/downtown-st-pete-lighted-boat-parade/48566'],['I Love the Burg, weekend events','https://ilovetheburg.com/st-pete-weekend-events/']] },
{ id:'geminids', section:'home', c:'#C39AFF', date:'2026-12-13', when:'Sunday night into Monday', title:'The Geminids, from anywhere dark',
  note:'Lie back somewhere dark and give your eyes half an hour. It costs nothing, needs nothing, and works almost anywhere on Earth.',
  facts:['Anywhere with a dark sky', 'Free'], reach:'home', tags:['free','home','easy'],
  details:[['When','Peak overnight 13–14 December; start looking around 9 pm, best near 2 am. Active 4–20 December'],['Where','Anywhere away from city lights; the meteors seem to come from Gemini, rising in the east'],['Conditions','A thin crescent moon sets soon after the sun, leaving dark skies'],['How many','Up to 150 an hour in perfect skies; NASA estimates 40–50 to the naked eye'],['Bring','Nothing. Let your eyes adjust for about 30 minutes; a red light keeps your night vision']],
  links:[['Space.com viewing guide','https://space.com/stargazing/meteor-showers/the-geminid-meteor-shower-has-begun-what-to-expect-from-one-of-the-best-shooting-star-displays-of-2026']], sources:[['Space.com, the Geminid meteor shower has begun','https://space.com/stargazing/meteor-showers/the-geminid-meteor-shower-has-begun-what-to-expect-from-one-of-the-best-shooting-star-displays-of-2026']] },
{ id:'gasparilla', section:'ahead', c:'#FF83B7', date:'2027-01-30', when:'Saturday 30 January 2027', title:'Pirates on Bayshore Boulevard',
  note:'Gasparilla’s Parade of Pirates rolls down Bayshore in Tampa. Some traditions only make sense in person, and this is one of them.',
  facts:['Tampa', 'Across the bay'], reach:'bay', tags:['people'],
  details:[['When','Gasparilla Pirate Fest, Saturday 30 January 2027 (Children’s Gasparilla is 23 January)'],['Where','Bayshore Boulevard, Tampa'],['Cost',null],['Tickets','Reserved seating and ticket details are on the official site'],['Spectators','The parade is for watching']],
  links:[['Gasparilla Pirate Fest','https://gasparillapiratefest.com']], sources:[['Gasparilla Pirate Fest, official site','https://gasparillapiratefest.com']] },
{ id:'evo', section:'trip', c:'#83E3F1', date:'2027-04-29', until:'2027-05-01', when:'29 April – 1 May 2027', title:'EVO Japan, Tokyo',
  note:'If you’ve ever wanted to watch the world’s best fighting-game players in person, this is a trip worth planning, and you don’t have to compete to go.',
  facts:['Tokyo Big Sight', 'Passes from ¥5,000'], reach:'far', tags:['people'],
  details:[['When','Thursday 29 April (a national holiday) to Saturday 1 May 2027'],['Where','Tokyo Big Sight, East Halls 4–6'],['Games','Street Fighter 6, Tekken 8, Fatal Fury: City of the Wolves, Guilty Gear: Strive, Granblue Fantasy Versus: Rising, Virtua Fighter 5 R.E.V.O. World Stage and MARVEL Tokon: Fighting Souls'],['Cost','1-day pass ¥5,000; 3-day pass ¥10,000 early bird until 19 January, then ¥12,000 and ¥15,000'],['Tickets','On sale since 4 December 2026'],['To compete','Buy a 3-day pass, then register on start.gg by 15 March 2027']],
  links:[['Ticket announcement','https://saiganak.com/event/evojapan-2027-ticket-registration-announcement/'],['Game lineup','https://gematsu.com/2026/11/evo-japan-2027-title-lineup-announced']], sources:[['Saiganak, EVO Japan 2027 ticket and registration announcement','https://saiganak.com/event/evojapan-2027-ticket-registration-announcement/'],['Gematsu, EVO Japan 2027 title lineup','https://gematsu.com/2026/11/evo-japan-2027-title-lineup-announced']] },
{ id:'gardens', section:'whenever', c:'#FFD84D', date:null, when:'Any day', title:'An hour in Sunken Gardens',
  note:'A quiet, green hour in the middle of the city. Good for a day when you have no energy left for anything louder.',
  facts:['1825 4th St N', '$18 adults'], reach:'here', tags:['easy'],
  details:[['Hours','Monday–Saturday 10 am–4:30 pm; Sunday noon–4:30 pm'],['Where','1825 4th St N'],['Cost','Adults $18, seniors (62+) $15, children (2–12) $8'],['Drop in','Yes']],
  links:[['Plan your visit','https://sunkengardens.org/plan-your-visit']], sources:[['Sunken Gardens, plan your visit','https://sunkengardens.org/plan-your-visit']] },
{ id:'records', section:'whenever', c:'#FF83B7', date:null, when:'When you feel like digging', title:'Flip through records at Daddy Kool',
  note:'Go without a list. The record you leave with is usually not the one you came for.',
  facts:['2606 Fairfield Ave S', 'Since 1999 in St. Pete'], reach:'here', tags:['easy'],
  details:[['Where','2606 Fairfield Ave S (as of April 2025)'],['Hours',null],['Cost','Free to browse'],['What','Vinyl, CDs and music memorabilia; in St. Pete since 1999']],
  links:[], sources:[['FloridaRAMA, address as of April 2025','https://www.floridarama.art/floridarama-launches-special-discount-for-daddy-kool-records-customers/'],['St Pete Catalyst, now at The Factory (2021)','https://stpetecatalyst.com/now-at-the-factory-st-pete-daddy-kool-records']] }
];
const BY = Object.fromEntries(ITEMS.map(i => [i.id, i]));
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const localDate = d => { const z = new Date(d + 'T12:00:00'); return z; };
const today = new Date(); today.setHours(12, 0, 0, 0);
const passed = i => i.date && localDate(i.until || i.date) < today;
const daysFrom = (d, from) => Math.round((localDate(d) - localDate(from)) / 864e5);

/* ── Radar: rings are time, sectors are reach ── */
const REACH = { here:['In St. Pete','#FFD84D', -70], bay:['Around the bay','#FF83B7', 20], home:['From home','#C39AFF', 105], far:['Worth the trip','#83E3F1', 205] };
function ring(i){ if (!i.date) return 0.92; const d = daysFrom(i.date, POSTED); return d <= 1 ? 0.28 : d <= 5 ? 0.5 : d <= 60 ? 0.72 : 0.88; }
function radarPos(i, k, n){ const [, , base] = REACH[i.reach]; const spread = n > 1 ? (k / (n - 1) - .5) * (n > 3 ? 80 : 40) : 0; const a = (base + spread) * Math.PI / 180, r = ring(i) * 0.46; return [50 + Math.cos(a) * r * 100, 50 + Math.sin(a) * r * 100, (base + spread + 450) % 360]; }
function radar(){
 const groups = {}; ITEMS.forEach(i => (groups[i.reach] = groups[i.reach] || []).push(i));
 const blips = []; Object.values(groups).forEach(g => g.forEach((i, k) => { const [x, y, ang] = radarPos(i, k, g.length); blips.push({ i, x, y, ang }); }));
 const rings = [[.28,'Tonight'],[.5,'This week'],[.72,'Weeks away'],[.92,'Any time']];
 return { blips, html: `<div class="radar" id="radar"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49" fill="#17122a"/>${rings.map(([r, t]) => `<circle cx="50" cy="50" r="${r * 46}" fill="none" stroke="#3b3160" stroke-width=".35"/><text x="${50 + Math.cos(2.79) * r * 46}" y="${50 + Math.sin(2.79) * r * 46 + 3.4}" font-size="2.6" fill="#b3a6d6" font-family="system-ui" text-anchor="middle">${t}</text>`).join('')}<path d="M50 3 V97 M3 50 H97" stroke="#2c2448" stroke-width=".3"/><circle cx="50" cy="50" r="1.6" fill="#F5EAFF"/><text x="50" y="55.5" font-size="2.8" fill="#F5EAFF" text-anchor="middle" font-family="system-ui" font-weight="700">St. Pete</text></svg><div class="sweep" id="sweep"></div>
 ${blips.map(b => `<button class="blip" type="button" data-open="${b.i.id}" data-ang="${b.ang.toFixed(0)}" style="left:${b.x}%;top:${b.y}%;--c:${REACH[b.i.reach][1]}" aria-label="${esc(b.i.title)}, ${esc(b.i.when)}"><span></span></button>`).join('')}</div>` };
}

/* ── Flyers ── */
function flyer(i, cls = ''){
 return `<button class="flyer ${cls} ${passed(i) ? 'passed' : ''}" type="button" data-open="${i.id}" data-tags="${i.tags.join(' ')}" style="--c:${i.c}"><div class="f-head"><p class="f-when">${esc(i.when)}</p><h3 class="f-title">${esc(i.title)}</h3></div><div class="f-body"><p class="f-note">${esc(i.note)}</p><p class="f-facts">${i.facts.map(f => `<span>${esc(f)}</span>`).join('')}</p><span class="f-open">Details →</span></div></button>`;
}
function page(){
 const r = radar();
 const of = s => ITEMS.filter(i => i.section === s);
 const day = d => ITEMS.filter(i => i.section === 'weekend' && i.day === d);
 const until = i => { const d = daysFrom(i.date, POSTED); return d > 0 ? `<span class="count">${d} days from the 9th</span>` : ''; };
 return `<header class="mast in"><div class="row"><span class="word"><i></i>Pulse</span><span class="posted">Pinned up Wednesday 9 December<span class="study-date">Study content, checked 9 December 2026</span></span></div></header>
 <main id="board">
 <section class="lead-in in"><h1>Something worth doing</h1><p>Near and far, tonight and months from now. None of it is homework.</p></section>
 <section class="radar-band in" aria-label="On the radar"><div class="radar-wrap">${r.html}
  <div><div class="radar-read" aria-live="off"><p class="now" id="radar-when">On the radar</p><button type="button" id="radar-pick" data-open="boats">Boats in lights on the bay</button><p id="radar-note">${esc(BY.boats.facts.join(', '))}</p></div>
  <ul class="legend">${Object.values(REACH).map(([t, c]) => `<li style="--c:${c}"><i></i>${t}</li>`).join('')}</ul></div></div></section>
 <section class="tune in" aria-label="Narrow it down"><details id="p-tune"><summary>Narrow it down</summary><div class="chips" role="group" aria-label="Only show">${[['free','Free'],['home','From home'],['people','Around people'],['easy','Low energy']].map(([k, t]) => `<button class="chip" type="button" data-tag="${k}" aria-pressed="false">${t}</button>`).join('')}</div><p class="tune-note" id="tune-note" hidden></p></details></section>

 <section class="band" aria-labelledby="h-tonight"><div class="in"><h2 id="h-tonight">Tonight</h2><p class="say">If you’re free this evening, here’s an easy one.</p>${flyer(BY.lights, 'big')}</div></section>

 <section class="band" aria-labelledby="h-weekend"><div class="in"><h2 id="h-weekend">This weekend</h2><p class="say">The bay puts on a show Saturday night. The rest is just a good weekend.</p>
  <div class="days">${[['Friday','11 Dec'],['Saturday','12 Dec']].map(([d, dt]) => `<div class="day"><h3>${d} <small>${dt}</small></h3><div class="stack">${day(d).sort((a, b) => (b.lead ? 1 : 0) - (a.lead ? 1 : 0)).map(i => flyer(i)).join('')}</div></div>`).join('')}
</div></div></section>

 <section class="band" aria-labelledby="h-home"><div class="in"><h2 id="h-home">Wherever you are</h2><p class="say">No car, no tickets, no plans. These work from home.</p><div class="pair">${[BY.awards, BY.geminids].map(i => flyer(i, 'ticket')).join('')}</div></div></section>

 <section class="band" aria-labelledby="h-ahead"><div class="in"><h2 id="h-ahead">Something to look forward to</h2><p class="say">Not soon. Worth knowing about now.</p>
  <div class="ahead"><div>${until(BY.gasparilla)}${flyer(BY.gasparilla)}</div><div>${until(BY.evo)}${flyer(BY.evo)}</div></div></div></section>

 <section class="band" aria-labelledby="h-whenever"><div class="in"><h2 id="h-whenever">Whenever you like</h2><p class="say">For a day with no plans at all.</p><div class="whenever">${of('whenever').map(i => flyer(i)).join('')}</div></div></section>

 <section class="close-band in"><p>That’s the board for now. It changes when there’s something new worth pinning up.</p>
 <small>Creative Study 09. Everything here is real and was checked on 9 December 2026 against the sources in each listing. Where a source didn’t publish a detail, the listing says so. Details change: check the official link before you go.</small></section>
 </main>`;
}
function sheet(i){
 return `<div class="sheet" id="sheet" role="dialog" aria-modal="true" aria-labelledby="s-title"><div class="sheet-card" style="--c:${i.c}">
 <div class="s-close"><button type="button" data-close>Close</button></div>
 <div class="f-head"><p class="f-when">${esc(i.when)}${passed(i) ? ' · has happened' : ''}</p><h2 class="f-title" id="ps-title" tabindex="-1">${esc(i.title)}</h2></div>
 <div class="s-in"><p class="f-note">${esc(i.note)}</p>
 <dl>${i.details.map(([k, v]) => `<dt>${esc(k)}</dt><dd${v === null ? ' class="unk"' : ''}>${v === null ? 'Not published. Check before you go.' : esc(v)}</dd>`).join('')}</dl>
 ${i.links.length ? `<div class="s-links">${i.links.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ↗</a>`).join('')}</div>` : ''}
 ${window.THREAD_HINT ? window.THREAD_HINT('pulse-' + i.id, 'light') : ''}
 <div class="s-src">Checked 9 December 2026 against: ${i.sources.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join('; ')}.</div></div></div></div>`;
}

/* ── Mount, routing and interactions ── */
const app = document.getElementById('v-pulse');
app.innerHTML = page();
let opener = null, pushed = false;
function route(){
 const m = /^#i-([a-z]+)$/.exec(location.hash), i = m && BY[m[1]];
 const open = document.getElementById('sheet');
 if (i) { if (open) open.remove(); app.insertAdjacentHTML('beforeend', sheet(i)); document.body.classList.add('locked'); document.getElementById('ps-title').focus({ preventScroll: true }); document.title = i.title + ' · Pulse'; }
 else if (open) { open.remove(); document.body.classList.remove('locked');  const el = opener && document.querySelector(`.flyer[data-open="${opener}"]:not(.dim), [data-open="${opener}"]`); if (el) el.focus({ preventScroll: true }); }
}
function close(){ if (pushed) { pushed = false; history.back(); } else { history.replaceState(null, '', '#pulse'); route(); } }
document.addEventListener('click', e => {
 const o = e.target.closest('[data-open]'); if (o && !e.target.closest('#sheet')) { opener = o.dataset.open; pushed = true; location.hash = 'i-' + o.dataset.open; return; }
 if (e.target.closest('[data-close]') || e.target.id === 'sheet') { close(); return; }
 const chip = e.target.closest('.chip'); if (chip) { chip.setAttribute('aria-pressed', String(chip.getAttribute('aria-pressed') !== 'true')); applyTune(); return; }
 if (e.target.closest('#tune-reset')) { document.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', 'false')); applyTune(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.getElementById('sheet')) close(); });
/* Narrow it down: never hides the board, only quiets what doesn't fit */
function applyTune(){
 const on = [...document.querySelectorAll('.chip[aria-pressed=true]')].map(c => c.dataset.tag);
 const fits = i => on.every(t => i.tags.includes(t));
 let quiet = 0; document.querySelectorAll('.flyer').forEach(f => { const ok = fits(BY[f.dataset.open]); f.classList.toggle('dim', !ok); if (!ok) quiet++; });
 const note = document.getElementById('tune-note');
 if (on.length) { const n = ITEMS.filter(fits).length; note.hidden = false; note.innerHTML = `${n} of ${ITEMS.length} fit. The rest are dimmed, not gone. <button type="button" id="tune-reset">Show everything</button>`; } else { note.hidden = true; }
}
/* The radar reads out what its sweep passes; a tap opens it */
const pick = document.getElementById('radar-pick'), when = document.getElementById('radar-when'), note = document.getElementById('radar-note');
const blips = [...document.querySelectorAll('.blip')];
const show = id => { const i = BY[id]; pick.textContent = i.title; pick.dataset.open = id; when.textContent = i.when; note.textContent = i.facts.join(', '); blips.forEach(b => b.classList.toggle('lit', b.dataset.open === id)); };
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!still) { const t0 = performance.now(); let last = null; const tick = now => { if (app.hidden) { requestAnimationFrame(tick); return; } const ang = ((now - t0) / 9000 * 360) % 360; const hit = blips.find(b => { const d = (ang - Number(b.dataset.ang) + 360) % 360; return d < 6; }); if (hit && hit.dataset.open !== last) { last = hit.dataset.open; show(last); } requestAnimationFrame(tick); }; requestAnimationFrame(tick); }
blips.forEach(b => b.addEventListener('focus', () => show(b.dataset.open)));
/* Study 10: the shell owns hash routing and calls route() for Pulse's hashes. */
window.PULSE = { route };
}
