/* Pulse: things worth doing, around St. Petersburg and Tampa Bay and a few from anywhere. Every listing was
   checked on CHECKED against the sources it names. The board sorts itself by the visitor's date: dated
   listings move from "coming up" to "this weekend" to "tonight", and disappear once they have ended. */
{
const PG = window.PG, MEM = window.MEM, CHECKED = PG.checked;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MAP = q => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const DIR = q => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
const TBT = ['Tampa Bay Times, top events for the week of 14 December (via Yahoo)', 'https://www.yahoo.com/lifestyle/food-drink/articles/top-events-tampa-bay-week-160000997.html'];
const D83 = ['83 Degrees, Tampa Bay arts and holiday events, December 2026–January 2027', 'https://83degreesmedia.com/tampa-bay-arts-holiday-events-december-2026/'];

/* start/end are dates (YYYY-MM-DD); a listing with neither is evergreen. evening: it happens after dark. */
const ITEMS = [
{ id:'lights', start:'2026-11-28', end:'2027-01-01', evening:true, c:'#FFD84D', when:'Every night to 1 January', title:'Walk the waterfront lights',
  note:'No plan needed, and it’s over whenever you’ve had enough. Thousands of lights along the downtown waterfront, from the parks out onto the Pier.',
  place:'North Straub Park, St. Petersburg', reach:'stpete', energy:'low', company:['solo','date','friends'], budget:'free', cost:'Free', tags:['waterfront','walkable'],
  details:[['When','Nightly, 28 November to 1 January'],['Where','North Straub Park, South Straub Park, Pioneer Park and the St. Pete Pier'],['Cost','Free to walk'],['Bring','Nothing']],
  sources:[['St. Pete Parks & Recreation, Holiday Events','https://stpeteparksrec.org/holidayevents'],D83] },
{ id:'putt', start:'2026-12-10', end:'2027-01-03', evening:true, c:'#83E3F1', when:'Daily to 3 January, about 11 am–9 pm', title:'Holiday mini golf on the Pier',
  note:'A short course with a view over the water, a six-foot Ferris wheel for an obstacle and Christmas music you can’t escape. Better than it sounds after dark.',
  place:'Family Park, St. Pete Pier, 600 2nd Ave NE, St. Petersburg, FL 33701', reach:'stpete', energy:'medium', company:['date','friends'], budget:'low', cost:'$13 plus tax and fees', tags:['waterfront','games','walkable'],
  details:[['When','10 December to 3 January. Most days about 11 am to 9 or 10 pm; 24 December 11 am–6 pm, 25 December 11 am–8 pm, 31 December to midnight'],['Where','Family Park on the St. Pete Pier'],['Cost','$13 plus taxes and fees; 3 and under free with an adult'],['Tickets','Limited per time slot; booking online is recommended']],
  sources:[['Visit St. Pete/Clearwater, Putt the Pier: Holiday Edition','https://www.visitstpeteclearwater.com/event/putt-pier-holiday-edition/48406']] },
{ id:'skate', start:'2026-11-20', end:'2027-01-03', evening:true, c:'#C39AFF', when:'To 3 January', title:'Skate under the lights in Williams Park',
  note:'An open-air ice rink in a downtown park in Florida, which is reason enough. Go after dinner when it’s cooler and the lights are on.',
  place:'Williams Park, 350 2nd Ave N, St. Petersburg, FL 33701', reach:'stpete', energy:'high', company:['date','friends'], budget:'low', cost:'Entry free; skating price not published', tags:['walkable','unusual'],
  details:[['When','20 November to 3 January; daily hours not published'],['Where','Williams Park, downtown'],['Cost','Listed as free to attend; the skating price is on the ticket page, not the listing'],['Hours',null]],
  sources:[['St Pete Catalyst, Winter Wonder','https://stpetecatalyst.com/events/winter-wonder/'],['WUSF, Williams Park to be revived with Winter Wonder','https://wusf.org/text/arts-culture/2026-09-24/st-petersburgs-williams-park-to-be-revived-with-winter-wonder']] },
{ id:'carol', start:'2026-12-11', end:'2026-12-24', evening:true, c:'#FF83B7', when:'To 24 December', title:'A Christmas Carol, in concert',
  note:'The old story as live singing, narration and projection in a small theatre. A good Wednesday or Thursday when you want to sit somewhere warm and be told a story.',
  place:'freeFall Theatre, St. Petersburg, FL', reach:'stpete', energy:'low', company:['date','solo'], budget:'more', cost:'Not published in the listing', tags:['music'],
  details:[['When','11 to 24 December'],['Where','freeFall Theatre, St. Petersburg'],['Cost',null],['Times',null]],
  sources:[D83] },
{ id:'flutes', start:'2026-12-17', c:'#FFD84D', time:'7 pm', when:'Thursday 17 December, 7 pm', title:'Flutes and a jazz band in Gulfport',
  note:'A community flute choir and jazz band in Gulfport’s little theatre. Low stakes, real musicians, and Beach Boulevard is right there for a walk after.',
  place:'Catherine Hickman Theater, 5501 27th Ave S, Gulfport, FL', reach:'stpete', energy:'low', company:['date','solo'], budget:'low', cost:'Not listed', tags:['music','walkable'],
  details:[['When','Thursday 17 December, 7 pm'],['Where','Catherine Hickman Theater, Gulfport'],['Cost',null]],
  sources:[TBT] },
{ id:'jazz', start:'2026-12-18', c:'#83E3F1', time:'5 pm', when:'Friday 18 December, 5 pm', title:'Holiday jazz in a glass museum',
  note:'Saxophonist Jeremy Carter plays a holiday set in the Imagine Museum’s hall, among the studio glass. Early enough to make dinner on Central after.',
  place:'Imagine Museum, 1901 Central Ave, St. Petersburg, FL 33713', reach:'stpete', energy:'low', company:['date','friends','solo'], budget:'low', cost:'$15, members $5', tags:['music','walkable'],
  details:[['When','Friday 18 December, 5 pm'],['Where','Imagine Museum, Central Avenue'],['Cost','$15; $5 for members']],
  sources:[TBT] },
{ id:'krampus', start:'2026-12-19', c:'#FF83B7', time:'7–11 pm', when:'Saturday 19 December, 7–11 pm', title:'A dozen Krampuses loose in FloridaRAMA',
  note:'Santa’s horned opposite, more than a dozen of him, roaming an immersive Florida-history museum for one night. Dress for the holidays. Or don’t.',
  place:'FloridaRAMA, 2606 Fairfield Ave S, Building 6, St. Petersburg, FL 33712', reach:'stpete', energy:'high', company:['friends','date'], budget:'more', cost:'$27–$40', tags:['unusual'],
  details:[['When','Saturday 19 December, 7 to 11 pm'],['Where','FloridaRAMA, The Factory, Fairfield Ave S'],['Cost','$27 to $40'],['Parking','Free']],
  sources:[['St Pete Catalyst, Krampus’ Invasion','https://stpetecatalyst.com/events/krampus-invasion/'],D83] },
{ id:'riverwalk', start:'2026-12-19', c:'#83E3F1', time:'6:15 pm', when:'Saturday 19 December, 6:15 pm', title:'Lit boats on the Hillsborough River',
  note:'Boats in lights up the river through downtown Tampa and back. Stand anywhere on the Riverwalk; get there by half past five.',
  place:'Tampa Riverwalk, Tampa, FL', reach:'bay', energy:'low', company:['date','friends','solo'], budget:'free', cost:'Free to watch', tags:['waterfront','walkable'],
  details:[['When','Saturday 19 December, 6:15 to 8:30 pm'],['Route','From the southern tip of Davis Islands up to the Heights and back, ending at Sparkman Wharf'],['Watch from','Anywhere along the Riverwalk; listings also name Armature Works, Curtis Hixon Park and Water Works Park'],['Cost','Free']],
  sources:[['Tampa Riverwalk, Holiday Lighted Boat Parade','https://thetampariverwalk.com/events/event-calendar.html/event/2026/12/19/holiday-lighted-boat-parade/574262'],['Florida Rambler, 2026 holiday boat parades','https://www.floridarambler.com/florida-festivals/holiday-boat-parades/']] },
{ id:'orchestra', start:'2026-12-19', c:'#C39AFF', time:'7:30 pm', when:'Saturday 19 December, 7:30 pm', title:'The orchestra plays Christmas at the Mahaffey',
  note:'The Florida Orchestra’s traditional holiday programme in the theatre by the water. Seats from twenty dollars.',
  place:'Mahaffey Theater, 400 1st St S, St. Petersburg', reach:'stpete', energy:'low', company:['date','solo','friends'], budget:'more', cost:'From $20', tags:['music','waterfront'],
  details:[['When','Saturday 19 December, 7:30 pm (also Friday 18 at the Straz Center, Tampa)'],['Where','Mahaffey Theater, downtown St. Petersburg'],['Cost','From $20']],
  sources:[TBT,D83] },
{ id:'flea', start:'2026-12-20', c:'#FFD84D', time:'noon–4 pm', when:'Sunday 20 December, noon–4 pm', title:'A holiday flea market on the waterfront',
  note:'Vintage clothes, mid-century furniture, plants and things you didn’t know you needed, in a park beside the water. Free to wander.',
  place:'Albert Whitted Park, 480 Bayshore Dr SE, St. Petersburg, FL 33701', reach:'stpete', energy:'medium', company:['solo','date','friends'], budget:'free', cost:'Free entry', tags:['waterfront','walkable'],
  details:[['When','Sunday 20 December, noon to 4 pm'],['Where','Albert Whitted Park, downtown waterfront'],['Cost','Free admission; vendors charge'],['Parking','The Downtown Looper trolley is free; SouthCore garage is recommended for drivers']],
  sources:[['Visit St. Pete/Clearwater, Indie Flea St. Pete Holiday Festival','https://www.visitstpeteclearwater.com/event/indie-flea-st-pete-holiday-festival/2051'],TBT] },
{ id:'snowshow', start:'2026-12-23', end:'2026-12-27', c:'#83E3F1', when:'23–27 December', title:'A snowstorm indoors: Slava’s Snowshow',
  note:'Clowning with no words and, at the end, a blizzard of paper snow that fills the whole theatre. Unusual even by theatre standards.',
  place:'Straz Center, 1010 N W.C. MacInnes Pl, Tampa', reach:'bay', energy:'medium', company:['date','friends'], budget:'more', cost:'Not published in the listing', tags:['unusual'],
  details:[['When','23 to 27 December'],['Where','Ferguson Hall, Straz Center, Tampa'],['Cost',null]],
  sources:[D83] },
{ id:'nye', start:'2026-12-31', c:'#FF83B7', time:'fireworks at 9 pm and midnight', when:'Thursday 31 December', title:'New Year’s Eve on the Pier',
  note:'Two rounds of fireworks over the bay, one at nine for people who want to be home by ten, and one at midnight for everyone else.',
  place:'St. Pete Pier, 600 2nd Ave NE, St. Petersburg, FL 33701', reach:'stpete', energy:'high', company:['date','friends'], budget:'free', cost:'Not published', tags:['waterfront'],
  details:[['When','Thursday 31 December; fireworks at 9 pm and midnight'],['Where','St. Pete Pier'],['Cost',null]],
  sources:[D83] },
{ id:'gasparilla', start:'2027-01-30', c:'#FFD84D', when:'Saturday 30 January', title:'Pirates on Bayshore Boulevard',
  note:'Gasparilla’s Parade of Pirates rolls down Bayshore in Tampa. Some traditions only make sense in person, and this is one of them.',
  place:'Bayshore Boulevard, Tampa', reach:'bay', energy:'high', company:['friends'], budget:'free', cost:'Free to watch; reserved seats sold', tags:['waterfront'],
  details:[['When','Gasparilla Pirate Fest, Saturday 30 January 2027'],['Where','Bayshore Boulevard, Tampa'],['Tickets','Reserved seating on the official site']],
  sources:[['Gasparilla Pirate Fest, official site','https://gasparillapiratefest.com']] },
{ id:'pinball', c:'#C39AFF', when:'Any evening', title:'Pinball and old consoles on Central',
  note:'Eight pinball machines, more than twenty arcade cabinets, Skee-Ball and darts in a bar in the Grand Central District. Bring quarters, or don’t; some things are just to watch.',
  place:'Right Around the Corner, 2244 Central Ave, St. Petersburg, FL 33712', reach:'stpete', energy:'medium', company:['date','friends','solo'], budget:'low', cost:'Pay per game', tags:['games','walkable'],
  details:[['Where','2244 Central Ave, Grand Central District'],['What','8 pinball machines (Godzilla and JAWS among them), 20+ retro arcade games, Skee-Ball, darts, pool and air hockey'],['Hours',null]],
  sources:[['Kineticist, Right Around the Corner (lineup checked December 2026)','https://www.kineticist.com/locations/right-around-the-corner'],['Visit St. Pete/Clearwater, best arcade bars','https://www.visitstpeteclearwater.com/list/best-arcade-bars-st-peteclearwater']] },
{ id:'gators', c:'#83E3F1', when:'Any day, 9 am–11 pm', title:'Mini golf with live alligators',
  note:'Waterfalls, a cave and a pond of real alligators you can feed for extra, on the beach road in Madeira Beach. Late hours, so it works after dinner.',
  place:'Smugglers Cove Adventure Golf, 15395 Gulf Blvd, Madeira Beach, FL 33708', reach:'bay', energy:'medium', company:['date','friends'], budget:'low', cost:'Admission not published', tags:['games','unusual'],
  details:[['Where','15395 Gulf Blvd, Madeira Beach'],['Hours','Daily, 9 am to 11 pm'],['Cost',null],['Also','Feeding the alligators costs extra']],
  sources:[['Visit St. Pete/Clearwater, Smugglers Cove Adventure Golf','https://www.visitstpeteclearwater.com/profile/smugglers-cove-adventure-golf-madeira-beach/139880']] },
{ id:'gardens', c:'#FFD84D', when:'Any day', title:'An hour in Sunken Gardens',
  note:'A quiet, green hour in the middle of the city. Good for a day when you have no energy left for anything louder.',
  place:'Sunken Gardens, 1825 4th St N, St. Petersburg', reach:'stpete', energy:'low', company:['solo','date'], budget:'more', cost:'$18 adults', tags:['walkable'],
  details:[['Hours','Monday–Saturday 10 am–4:30 pm; Sunday noon–4:30 pm'],['Where','1825 4th St N'],['Cost','Adults $18, seniors (62+) $15, children (2–12) $8']],
  sources:[['Sunken Gardens, plan your visit (checked 9 December 2026)','https://sunkengardens.org/plan-your-visit']] },
{ id:'longnight', start:'2026-12-21', end:'2026-12-22', evening:true, c:'#C39AFF', when:'Monday 21 December', title:'The longest night, and a few meteors',
  note:'The winter solstice, so the shortest day. That night the Ursids peak; the moon is nearly full and will wash most of them out, which makes the few you catch better.',
  place:'', reach:'home', energy:'low', company:['solo','date'], budget:'free', cost:'Free', tags:[],
  details:[['When','Solstice 21 December; Ursids peak the night of 21 into 22 December'],['How many','Usually five to ten an hour; bright moonlight will hide most'],['Where','Anywhere dark; the radiant is nearly overhead']],
  sources:[['Popular Science, December 2026 skygazing guide','https://www.popsci.com/science/skygazing-guide-december-2026/']] },
{ id:'coldmoon', start:'2026-12-23', evening:true, c:'#83E3F1', time:'full at 8:28 pm ET', when:'Wednesday 23 December', title:'The year’s biggest full moon',
  note:'The Cold Moon, the closest full moon of the year. Watch it come up over the bay, or from wherever you are: everyone on the night side of Earth gets the same one.',
  place:'', reach:'world', energy:'low', company:['solo','date','friends'], budget:'free', cost:'Free', tags:['waterfront'],
  details:[['When','Wednesday 23 December, full at 8:28 pm Eastern'],['Size','About 7 percent larger than an average full moon (Farmer’s Almanac figure)'],['Where','Anywhere with a view east at moonrise']],
  sources:[['Popular Science, December 2026 skygazing guide','https://www.popsci.com/science/skygazing-guide-december-2026/']] },
];
const BY = Object.fromEntries(ITEMS.map(i => [i.id, i]));

/* A few evenings that string listings together. Shown only while every stop is still on the board. */
const PLANS = [
 { id:'sat-water', title:'A Saturday on the water', for:'Saturday 19 December', steps:[['putt','Late afternoon','Nine holes on the Pier while it’s still light.'],['lights','Dusk','Walk back along the waterfront as the lights come on.'],['krampus','After dark','Or, if you want something stranger, the Krampuses at FloridaRAMA.']] },
 { id:'thu-date', title:'A Thursday date, no tickets', for:'Thursday 17 December', steps:[['pinball','Early evening','A few games on Central; loser buys the next round.'],['skate','Later','Then the open-air rink in Williams Park, downtown.'],['lights','To finish','The waterfront lights are downtown too.']] },
 { id:'sun-slow', title:'A slow Sunday', for:'Sunday 20 December', steps:[['flea','Midday','Wander the flea market by the water.'],['gardens','If there’s time','Sunken Gardens closes at 4:30; go straight there.'],['lights','Evening','Walk the lights if you still have legs.']] },
];

/* ── Time: where a listing sits on the visitor's date ── */
const d0 = s => new Date(s + 'T12:00:00');
const add = (s, n) => { const d = d0(s); d.setDate(d.getDate() + n); return MEM.iso(d); };
const DAYN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
function weekend(T){ const w = d0(T).getDay(); const fri = w === 5 ? T : w === 6 ? add(T, -1) : w === 0 ? add(T, -2) : add(T, 5 - w); return [fri, add(fri, 2)]; }
function slot(i, T){
 if (!i.start) return i.reach === 'home' || i.reach === 'world' ? 'anywhere' : 'whenever';
 const end = i.end || i.start;
 if (end < T) return 'gone';
 if (i.reach === 'home' || i.reach === 'world') return i.start <= add(T, 14) ? 'anywhere' : 'ahead';
 const [fri, sun] = weekend(T);
 if (i.start <= T && (i.evening || i.start === T)) return 'tonight';
 if (i.start <= T) return 'running';
 if (i.start >= fri && i.start <= sun && T < fri) return 'weekend';
 if (i.start <= add(T, 6)) return 'week';
 return 'ahead';
}
const SECTIONS = [
 ['tonight', 'Tonight', 'If you’re free this evening.'],
 ['week', 'This week', 'Worth keeping a weeknight for.'],
 ['weekend', 'This weekend', 'Friday to Sunday.'],
 ['running', 'On for a while', 'Go whenever suits; they’re here for weeks.'],
 ['ahead', 'Coming up', 'Not soon. Worth knowing about now.'],
 ['whenever', 'Whenever you like', 'No dates. For a day with nothing planned.'],
 ['anywhere', 'From anywhere', 'From the back step, the beach or the other side of the world.'],
];

/* ── Filters: energy, company, budget, time. One choice per group. ── */
const GROUPS = [
 ['energy', 'Energy', [['low', 'Low'], ['medium', 'Some'], ['high', 'Lots']]],
 ['company', 'With', [['solo', 'Just me'], ['date', 'A date'], ['friends', 'Friends']]],
 ['budget', 'Budget', [['free', 'Free'], ['low', 'Under $20'], ['more', 'Any']]],
 ['time', 'When', [['tonight', 'Tonight'], ['week', 'This week'], ['weekend', 'Weekend'], ['later', 'Later']]],
];
const pick = {};
let tuneOpen = matchMedia('(min-width: 900px)').matches;
function fits(i, s){
 if (pick.energy && i.energy !== pick.energy) return false;
 if (pick.company && !i.company.includes(pick.company)) return false;
 if (pick.budget === 'free' && i.budget !== 'free') return false;
 if (pick.budget === 'low' && i.budget === 'more') return false;
 if (pick.time === 'tonight' && !['tonight', 'running'].includes(s) && s !== 'whenever') return false;
 if (pick.time === 'week' && !['tonight', 'running', 'week', 'weekend', 'whenever'].includes(s)) return false;
 if (pick.time === 'weekend' && !['weekend', 'running', 'whenever'].includes(s)) return false;
 if (pick.time === 'later' && s !== 'ahead') return false;
 return true;
}

function flyer(i, cls = ''){
 return `<button class="flyer ${cls}" type="button" data-open="${i.id}" style="--c:${i.c}"><div class="f-head"><p class="f-when">${esc(i.when)}</p><h3 class="f-title">${esc(i.title)}</h3></div><div class="f-body"><p class="f-note">${esc(i.note)}</p><p class="f-facts"><span>${esc(i.place ? i.place.split(',').slice(0, i.place.includes('St. Pete Pier') ? 2 : 1).join(',') : 'Anywhere')}</span><span>${esc(i.cost)}</span></p><span class="f-more">Details</span></div></button>`;
}
function board(){
 const T = MEM.today();
 const placed = ITEMS.map(i => [i, slot(i, T)]);
 const gone = placed.filter(([, s]) => s === 'gone').length;
 const on = placed.filter(([i, s]) => s !== 'gone');
 const any = Object.values(pick).some(Boolean);
 const plans = PLANS.filter(p => p.steps.every(([id]) => slot(BY[id], T) !== 'gone') && (!p.until || p.until >= T)).filter(p => { const d = p.for.match(/(\d+) December/); return !d || `2026-12-${d[1].padStart(2, '0')}` >= T; });
 let shown = 0;
 const secs = SECTIONS.map(([k, h, say]) => {
  const list = on.filter(([, s]) => s === k).map(([i]) => i).sort((a, b) => (a.start || '9') < (b.start || '9') ? -1 : 1);
  if (!list.length) return '';
  const vis = list.filter(i => fits(i, k)); shown += vis.length;
  if (any && !vis.length) return '';
  return `<section class="band" aria-labelledby="h-${k}"><div class="in"><h2 id="h-${k}">${h}</h2><p class="say">${say}</p><div class="grid">${vis.map(i => flyer(i)).join('')}</div></div></section>`;
 }).join('');
 return { html: `${secs}${any && !shown ? `<section class="band"><div class="in"><p class="say">Nothing on the board fits all of those. <button type="button" class="linkish" id="tune-reset2">Clear the filters</button></p></div></section>` : ''}`, gone, shown, total: on.length, plans };
}
function page(){
 const b = board(), T = MEM.today(), dt = d0(T);
 return `<header class="mast in"><div class="row"><span class="word"><i></i>Pulse</span><span class="posted">${DAYN[dt.getDay()]} ${dt.getDate()} ${['January','February','March','April','May','June','July','August','September','October','November','December'][dt.getMonth()]}</span></div></header>
 <div id="board">
 <section class="lead-in in"><h1>Something worth doing</h1><p>Around the bay and a little further. Tonight, this weekend and months from now. None of it is homework.</p></section>
 <section class="tune in" aria-label="Narrow it down"><details id="p-tune"${Object.values(pick).some(Boolean) || tuneOpen ? ' open' : ''}><summary>Narrow it down${Object.values(pick).some(Boolean) ? ` <small>${Object.values(pick).filter(Boolean).length} chosen</small>` : ''}</summary><div class="groups">${GROUPS.map(([g, label, opts]) => `<div class="grp" role="group" aria-label="${label}"><span class="glabel">${label}</span>${opts.map(([v, t]) => `<button class="chip" type="button" data-g="${g}" data-v="${v}" aria-pressed="${pick[g] === v}">${t}</button>`).join('')}</div>`).join('')}</div></details>
 <p class="tune-note" id="tune-note" aria-live="polite">${Object.values(pick).some(Boolean) ? `${b.shown} of ${b.total} fit. <button type="button" class="linkish" id="tune-reset">Show everything</button>` : ''}</p></section>
 <div id="sections">${b.html}</div>
 ${b.plans.length ? `<section class="band plans" aria-labelledby="h-plans"><div class="in"><h2 id="h-plans">Strung together</h2><p class="say">A few evenings that are more than one thing.</p><div class="plan-list">${b.plans.map(p => `<article class="plan"><p class="p-for">${esc(p.for)}</p><h3>${esc(p.title)}</h3><ol>${p.steps.map(([id, t, line]) => `<li><small>${esc(t)}</small><button type="button" data-open="${id}">${esc(BY[id].title)}</button><span>${esc(line)}</span></li>`).join('')}</ol></article>`).join('')}</div></div></section>` : ''}
 <section class="close-band in"><p>That’s the board for now. Dated listings leave on their own once they’ve happened${b.gone ? `; ${b.gone} already ha${b.gone === 1 ? 's' : 've'}` : ''}.</p>
 <small>Checked on ${d0(CHECKED).getDate()} December 2026 against the sources in each listing. Where a source didn’t publish a detail, the listing says so. Details change: check the source before you go.</small><div data-door></div></section>
 </div>`;
}
function sheet(i){
 const kept = MEM.inBox('pulse-' + i.id);
 return `<div class="sheet" id="sheet" role="dialog" aria-modal="true" aria-labelledby="ps-title"><div class="sheet-card" style="--c:${i.c}">
 <div class="s-close"><button type="button" data-close>Close</button></div>
 <div class="f-head"><p class="f-when">${esc(i.when)}</p><h2 class="f-title" id="ps-title" tabindex="-1">${esc(i.title)}</h2></div>
 <div class="s-in"><p class="f-note">${esc(i.note)}</p>
 <dl>${i.details.map(([k, v]) => `<dt>${esc(k)}</dt><dd${v === null ? ' class="unk"' : ''}>${v === null ? 'Not published. Check before you go.' : esc(v)}</dd>`).join('')}</dl>
 <div class="s-links">${i.place ? `<a href="${esc(MAP(i.place))}" target="_blank" rel="noopener">Map ↗</a><a href="${esc(DIR(i.place))}" target="_blank" rel="noopener">Directions ↗</a>` : ''}<button type="button" class="s-keep" data-keep="pulse-${i.id}" data-title="${esc(i.title)}" data-kind="${esc(i.when)}" data-where="#i-${i.id}" data-tint="${i.c}" aria-pressed="${kept}">${kept ? 'In your Shoebox' : 'Keep in Shoebox'}</button></div>
 <div class="s-src">Checked ${d0(CHECKED).getDate()} December 2026 against: ${i.sources.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join('; ')}.</div></div></div></div>`;
}

/* ── Mount, routing and interactions ── */
const app = document.getElementById('v-pulse');
function render(){ const sh = document.getElementById('sheet'); app.innerHTML = page(); if (sh) app.appendChild(sh); if (window.PLACE_DOORS) window.PLACE_DOORS(); }
let opener = null, pushed = false;
function route(){
 const m = /^#i-([a-z]+)$/.exec(location.hash), i = m && BY[m[1]];
 const open = document.getElementById('sheet');
 if (i) { if (open) open.remove(); app.insertAdjacentHTML('beforeend', sheet(i)); document.body.classList.add('locked'); document.getElementById('ps-title').focus({ preventScroll: true }); return i.title; }
 if (open) { open.remove(); document.body.classList.remove('locked'); const el = opener && app.querySelector(`[data-open="${opener}"]`); if (el) el.focus({ preventScroll: true }); }
 return null;
}
function close(){ if (pushed) { pushed = false; history.back(); } else { history.replaceState(null, '', '#pulse'); route(); } }
document.addEventListener('click', e => {
 const o = e.target.closest('#v-pulse [data-open]'); if (o) { opener = o.dataset.open; pushed = true; location.hash = 'i-' + o.dataset.open; return; }
 if (e.target.closest('#sheet [data-close]') || e.target.id === 'sheet') { close(); return; }
 const chip = e.target.closest('#v-pulse .chip'); if (chip) { const g = chip.dataset.g; pick[g] = pick[g] === chip.dataset.v ? null : chip.dataset.v; const y = window.scrollY; render(); window.scrollTo(0, y); app.querySelector(`.chip[data-g="${g}"][data-v="${chip.dataset.v}"]`).focus({ preventScroll: true }); return; }
 if (e.target.closest('#tune-reset, #tune-reset2')) { for (const k in pick) pick[k] = null; render(); const f = app.querySelector('.chip'); if (f) f.focus({ preventScroll: true }); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.getElementById('sheet')) close(); });
document.addEventListener('toggle', e => { if (e.target.id === 'p-tune') tuneOpen = e.target.open; }, true);
render();
let shownDate = MEM.today();
MEM.on(() => { if (shownDate !== MEM.today()) { shownDate = MEM.today(); render(); if (/^#i-/.test(location.hash)) route(); } });
window.PULSE = {
 route, render,
 /* One listing for Home's "meanwhile": tonight first, then this week. */
 pick(){ const T = MEM.today(); for (const s of ['tonight', 'week', 'weekend', 'running']) { const i = ITEMS.find(x => slot(x, T) === s && x.reach !== 'home' && x.reach !== 'world'); if (i) return i; } return null; },
 items: ITEMS, slot,
};
}
