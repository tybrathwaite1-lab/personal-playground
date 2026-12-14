/* Explore: the exhibition from Creative Study 08 (PR #71 @ 3163348) with one new room, "Stir the water".
   Rooms, stories, audio and wayfinding are unchanged except for the mount and the new room. */
{
/* Shared editorial material, identical to Creative Study 07 (checked 9 December 2026) */
const STORIES = [
{ id:'ghana', kick:'Painting, Ghana, the 1980s to the 2000s', title:'Coming tonight, painted on a flour sack',
  dek:'When travelling video shows reached towns and villages, painters advertised them on recycled flour sacks, and often painted scenes that never appeared on screen.',
  teaser:'Video-show posters, painted with more nerve than the films had.', mins:4,
  body:[
   ['Cinema on a truck','In the late 1980s, mobile cinemas toured Ghanaian villages that had no theatre and often no electricity. Each one travelled with a diesel generator, a VCR and a television or projector loaded onto a truck. In towns, small video centres rented out VHS tapes and screened films too.'],
   ['A sack and a brush','There were no original posters to hand and nowhere to print new ones, so the clubs hired local artists to paint their advertisements, usually in acrylic on recycled flour sacks. Each poster was a single painting, made to be carried from village to village and hung where people would pass.'],
   ['Painting what was not there','The painters did not always see the films first, and they did not feel bound by them. One of them, Heavy J, recalled that when a film was dull he “had to do it by my own imagination”. Monsters, fire, gore and supernatural beings filled the canvases. The painter called Leonardo was known best for his gore and fire.'],
   ['Names like graffiti writers','The artists often worked under noms de plume “with the street style of graffiti artists”: Leonardo, Heavy J, Death is Wonder, D.A. Jasper, Stoger, Socrates. In the 1990s, at the height of the video-club business, several dozen of them were painting posters.'],
   ['After the boom','Cheap printing and home viewing brought the golden age to an end from the late 1990s into the 2000s. By then the posters had found collectors. Ernie Wolfe published two books of them, Extreme Canvas (2000) and Extreme Canvas 2 (2012), and in 2019 Poster House in New York showed them as Baptized by Beefcake.']],
  sources:[['Ghanaian film poster','Wikipedia','https://en.wikipedia.org/wiki/Ghanaian_film_poster'],['The unexpected art of Ghana’s hand-painted movie posters','MyJoyOnline','https://www.myjoyonline.com/the-unexpected-art-of-ghanas-hand-painted-movie-posters/'],['Ghana’s handmade movie poster boom','The New York Review of Books','https://www.nybooks.com/daily/2020/01/18/ghanas-handmade-movie-poster-boom/']],
  further:[['Ghana’s handmade movie poster boom','The New York Review of Books','https://www.nybooks.com/daily/2020/01/18/ghanas-handmade-movie-poster-boom/'],['Hand-painted movie posters from Ghana','Chapman University collections blog','https://blogs.chapman.edu/collections/2015/09/28/hand-painted-movie-posters-from-ghana/']] },
{ id:'numbers', kick:'Radio, from the Cold War to now', title:'Voices reading numbers into the dark',
  dek:'For decades, anyone with a shortwave radio could hear a voice reading out strings of numbers. Nobody said who was sending them, or who was listening.',
  teaser:'Strings of numbers on shortwave, sent to someone.', mins:4,
  body:[
   ['What you would hear','Tune across the shortwave bands and you might find a voice reciting numbers, steadily, for minutes at a time. These broadcasts have been heard for decades. They carry no information about where the transmitter is or who the audience might be.'],
   ['Why numbers','The usual explanation is espionage: messages to agents abroad, encrypted with a one-time pad, a sheet of random digits in groups of five or more. The message is combined with the pad and read out as numbers. Without the recipient’s copy of the pad, it cannot be decoded. Shortwave suits the job because the signals reflect back down to Earth far beyond the horizon, so a station at home can reach a listener in another country.'],
   ['Evidence in court','The explanation is not only folklore. In the 2001 trial of the Cuban Five, prosecutors showed that coded messages had been sent to the spies by radio and entered into a laptop.'],
   ['An archive, and a record','In 1997 the London label Irdial-Discs released The Conet Project, four CDs of numbers-station recordings, and made the collection free to download. Wilco sampled one of its tracks on “Poor Places” from Yankee Hotel Foxtrot without permission; the case was settled out of court. The recordings have turned up since in films, records and, in 2022, the game Signalis.']],
  sources:[['The shortwave numbers mystery','NPR','https://www.npr.org/2004/05/26/3202088/the-shortwave-numbers-mystery'],['Explaining the “mystery” of numbers stations','War on the Rocks','https://warontherocks.com/explaining-the-mystery-of-numbers-stations/'],['The Conet Project','Wikipedia','https://en.wikipedia.org/wiki/The_Conet_Project']],
  further:[['Numbers Stations','99% Invisible','https://99percentinvisible.org/episode/numbers-stations/'],['Explaining the “mystery” of numbers stations','War on the Rocks','https://warontherocks.com/explaining-the-mystery-of-numbers-stations/']] },
{ id:'superstudio', kick:'Architecture, Florence, 1966 to 1978', title:'The grid that was meant to cover the Earth',
  dek:'A group of young Florentine architects drew one endless building running across landscapes and cities, as a warning about where architecture was heading.',
  teaser:'One endless building, drawn across the world as a warning.', mins:4,
  body:[
   ['A manifesto, not a practice','Superstudio was founded in Florence in 1966 by Adolfo Natalini and Cristiano Toraldo di Francia, who had studied at the University of Florence alongside Andrea Branzi of Archizoom. Their first show, Superarchitettura in 1966, became a manifesto of the movement later called Radical Design.'],
   ['The Continuous Monument','In 1969 they presented the Continuous Monument: a single uniform structure, drawn and collaged so that it ran across deserts, rivers and cities. Dezeen describes it as “a huge grid that could envelop the earth and turn it into a homogenised urban landscape”. It was a model of total urbanisation, made to criticise the planning of its time. In one collage, now in MoMA’s collection, the structure extends Manhattan’s profile across part of the island, its top reflecting the sky.'],
   ['A grid you can sit at','In 1970 the grid became furniture. The Quaderna range, tables and benches covered in white plastic laminate screen-printed so that they look tiled, is still produced today by Zanotta.'],
   ['Afterwards','Superstudio took part in MoMA’s 1972 exhibition Italy: The New Domestic Landscape. Its later Fundamental Acts imagined life with no buildings at all, only free movement across natural land. The collective disbanded in 1978. Critics trace its strong geometric line and its megastructures in the early work of Rem Koolhaas and Zaha Hadid, and in Bernard Tschumi’s.']],
  sources:[['Superstudio','Wikipedia','https://en.wikipedia.org/wiki/Superstudio'],['The Continuous Monument: New York Extrusion Project, 1969','The Museum of Modern Art','https://www.moma.org/collection/works/938'],['Superstudio co-founder Adolfo Natalini dies at 78','Dezeen','https://www.dezeen.com/2020/01/28/superstudio-adolfo-natalini-obituary/']],
  further:[['The Continuous Monument: New York Extrusion Project','The Museum of Modern Art','https://www.moma.org/collection/works/938'],['Superstudio','Zanotta magazine','https://www.zanotta.com/en-us/magazine/quaderna-50/superstudio']] },
{ id:'detroit', kick:'Music, Detroit, the 1980s', title:'Three friends from Belleville and a new kind of dance music',
  dek:'Juan Atkins, Derrick May and Kevin Saunderson met at school outside Detroit and built techno out of Kraftwerk, funk and a radio show that came on late at night.',
  teaser:'Machines, funk and a late-night radio show.', mins:4,
  body:[
   ['After midnight on the radio','Charles Johnson, known on air as the Electrifying Mojo, hosted a long-running late-night show on Detroit radio that mixed electronic music with funk. Kraftwerk, Parliament and Prince were among the records three teenagers from Belleville, a small town outside the city, shared.'],
   ['Belleville','Kevin Saunderson befriended Juan Atkins and Derrick May at Belleville High School. Atkins went on to form Cybotron with Rick Davis, whom he met at community college; its records included “Alleys of Your Mind” and “Clear” (1983). The futurist Alvin Toffler supplied some of the words, Cybotron and Metroplex among them.'],
   ['The first techno records','In 1985 Atkins began recording as Model 500 on his own label, Metroplex. Its single “No UFO’s” is generally considered the first techno production. May, recording as Rhythim Is Rhythim, made “Strings of Life” (1987), a classic of both house and techno. Saunderson’s group Inner City, with the singer Paris Grey, crossed over with “Big Fun” in the autumn of 1988.'],
   ['A name for it','In mid-1988 a UK compilation, Techno! The New Dance Sound of Detroit, compiled by Neil Rushton, introduced the word techno to British audiences. The three are credited with inventing the genre; Underground Resistance, formed by Jeff Mills and Mike Banks, carried it into the 1990s.']],
  sources:[['Detroit techno','Wikipedia','https://en.wikipedia.org/wiki/Detroit_techno'],['The Belleville Three','Wikipedia','https://en.wikipedia.org/wiki/The_Belleville_Three']],
  further:[['Detroit techno','Carnegie Hall: Timeline of African American Music','https://timeline.carnegiehall.org/genres/detroit-techno'],['The Belleville Three','Wikipedia','https://en.wikipedia.org/wiki/The_Belleville_Three']] },
{ id:'nhk', kick:'Music, Tokyo, from 1955', title:'A broadcaster’s laboratory for sounds no one had heard',
  dek:'Inside Japan’s national broadcaster, composers built music out of oscillators and tape. In 1966 Karlheinz Stockhausen came to Tokyo to make a piece there.',
  teaser:'Oscillators, tape and a visit from Stockhausen.', mins:4,
  body:[
   ['Tape and oscillators','NHK, Japan’s public broadcaster, began experimenting with electronic music on tape in 1955, in a studio set up by its radio producers, engineers and composers. Its equipment was modest and exact: six stepped and three continuously variable sine-wave oscillators, tape recorders, two ring modulators, a 32-band filter, an ondes Martenot, a Monochord and a Melochord.'],
   ['The principle of seven','Toshiro Mayuzumi and Makoto Moroi’s early piece, known as Variations on the Numerical Principle of Seven, dates from 1956. Like other early NHK works it owed a clear debt to Stockhausen’s Studies I and II. By the late 1950s Toru Takemitsu was a regular in the studio, alongside composers such as Minao Shibata, Toshi Ichiyanagi and Joji Yuasa.'],
   ['Stockhausen in Tokyo','On his first visit to Japan, in 1966, Stockhausen composed Telemusik at the NHK studio between January and March. He built it from recordings of traditional music from around the world, including Japanese temple music, ring-modulated with electronic sounds and with each other. It was first performed at NHK on 25 April 1966.'],
   ['','“In this way, symbiotic things can be generated, which have never before been heard.” Karlheinz Stockhausen, on Telemusik']],
  sources:[['Stockhausen in Japan','Red Bull Music Academy Daily','https://daily.redbullmusicacademy.com/2014/10/stockhausen-in-japan'],['Crosscurrents in early electronic music of Japan','Thom Holmes','https://www.thomholmes.com/post/crosscurrents-in-early-electronic-music-of-japan'],['Telemusik','Wikipedia','https://en.wikipedia.org/wiki/Telemusik']],
  further:[['Stockhausen in Japan','Red Bull Music Academy Daily','https://daily.redbullmusicacademy.com/2014/10/stockhausen-in-japan'],['Telemusik','IRCAM, Brahms','https://brahms.ircam.fr/en/work/telemusik']] },
{ id:'chess', kick:'Games, Reykjavík, 1972', title:'The world title moved to a ping-pong room',
  dek:'In the summer of 1972, the American challenger Bobby Fischer met the Soviet champion Boris Spassky in Reykjavík, in a match followed far beyond the chessboard.',
  teaser:'Fischer, Spassky and the Match of the Century.', mins:4,
  body:[
   ['The Match of the Century','The first game was played on 11 July 1972 at the Laugardalshöll arena in Reykjavík. Spassky, the defending champion, was rated 2660; Fischer, the challenger, 2785. It was played in the middle of the Cold War, and in the United States it was shown on ABC’s Wide World of Sports and on public television.'],
   ['The game that never happened','Fischer did not appear for game two and forfeited it. For game three, on 16 July, Spassky agreed to play in the back ping-pong room of the arena. Even there Fischer objected to a single closed-circuit camera, wrapped in blankets. He won: his first win ever against Spassky.'],
   ['Adjourned, then resigned','The twenty-first game began on 31 August and was adjourned after 40 moves. Spassky resigned the next day without resuming play. Fischer won the match 12½ to 8½, the first champion born in the United States, ending, for a while, 24 years of Soviet dominance of the title.']],
  sources:[['World Chess Championship 1972','Wikipedia (Wikiwand)','https://wikiwand.com/en/World_Chess_Championship_1972'],['50-year anniversary: Fischer–Spassky game 3','Chess.com','https://www.chess.com/article/view/50-year-anniversary-fischer-spassky-game-3']],
  further:[['The Match of the Century','Chess.com','https://www.chess.com/article/the-match-of-the-century'],['Fischer vs Spassky, 50 years ago','ChessBase','https://en.chessbase.com/post/fischer-vs-spassky-50-years-ago/1']] }
];
const BY = Object.fromEntries(STORIES.map(s => [s.id, s]));
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd = seed => () => (seed = seed * 16807 % 2147483647) / 2147483647;
const PLAY = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 1 L13 7 L2 13Z" fill="currentColor"/></svg>';
const STOP = '<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="2" width="10" height="10" rx="1.5" fill="currentColor"/></svg>';

/* ── Sound: one context, made on the first tap; nothing plays by itself ── */
const AU = { ctx: null, stops: new Map() };
function audio(){ if (!AU.ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; AU.ctx = new C(); } if (AU.ctx.state === 'suspended') AU.ctx.resume(); return AU.ctx; }
function noiseBuffer(ctx){ if (AU.noise) return AU.noise; const b = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return (AU.noise = b); }
function stopAll(except){ for (const [k, f] of AU.stops) if (k !== except) f(); }

/* ── Room 1: numbers. An original demonstration: the station, its frequency and its numbers are invented. ── */
const MESSAGE = 'TUNEINTOMORROW';
const SPACED = 'TUNE IN TOMORROW';
const plainDigits = [...MESSAGE].map(c => String(c.charCodeAt(0) - 64).padStart(2, '0')).join('');
const padLen = Math.ceil(plainDigits.length / 5) * 5;
const plain = plainDigits.padEnd(padLen, '0');
const r = rnd(4242); const pad = Array.from({ length: padLen }, () => Math.floor(r() * 10)).join('');
const cipher = [...plain].map((d, i) => (Number(d) + Number(pad[i])) % 10).join('');
const groups = s => s.match(/.{5}/g);
const STATION = 6.84;

function roomNumbers(){
 let ticks = ''; for (let i = 0; i <= 70; i++) { const x = (i / 70) * 100; ticks += `<line x1="${x}%" y1="${i % 10 ? 62 : 50}%" x2="${x}%" y2="84%" stroke="#f3e6c4" stroke-width="${i % 10 ? 1 : 1.8}"/>`; if (i % 10 === 0) ticks += `<text x="${x}%" y="34%" fill="#f3e6c4" font-size="13" font-family="system-ui" text-anchor="${i === 0 ? 'start' : i === 70 ? 'end' : 'middle'}">${3 + i / 10}</text>`; }
 return `<section class="room r-numbers" id="room-numbers" aria-labelledby="h-numbers" data-room><div class="in">
 <div class="head"><h2 id="h-numbers">Something is transmitting</h2><p class="invite">Turn the radio on and find the voice under the static.</p></div>
 <div class="main"><div class="radio" id="radio"><div class="dial"><div class="dial-glow"></div><svg aria-hidden="true">${ticks}</svg><div class="needle" id="needle"></div></div>
  <div class="readout" id="readout" aria-live="off"><span class="quiet">·····</span></div>
  <div class="radio-row"><button class="btn" id="radio-power" type="button" aria-pressed="false">${PLAY}<span>Turn on</span></button>
  <label class="ctl" for="tune">Tuning <output id="tune-out">4.20 MHz</output><input id="tune" type="range" min="3" max="10" step="0.01" value="4.2" style="--trk:#4a3d78"></label></div></div>
  <div class="pad" id="pad"><h3>The message, if you hold the pad</h3>
  <dl class="rows"><dt>Heard</dt><dd>${groups(cipher).map(g => `<span>${g}</span>`).join('')}</dd><dt>Pad</dt><dd>${groups(pad).map(g => `<span>${g}</span>`).join('')}</dd>
  <dt>Subtract</dt><dd class="res" id="pad-res" aria-live="polite">·····</dd><dt>Read</dt><dd class="msg" id="pad-msg" aria-live="polite"></dd></dl>
  <div class="acts"><button class="btn" id="pad-sub" type="button">Subtract the pad</button><button class="btn" id="pad-read" type="button" disabled>Read as letters</button></div></div></div>
 <div class="side caption"><p>Numbers stations broadcast strings of digits on shortwave. The usual explanation is espionage: a message combined with a one-time pad, readable only by whoever holds the same pad, digit by digit, without carrying.</p>
  <p class="prov">Original demonstration made for this exhibition. The station, its sound and its numbers are invented; this is not a recording.</p>
  <div class="more"><a class="story-link" href="#story-numbers" data-story="numbers">Read the story <small>4 min</small></a><span class="ext">Real recordings: <a href="https://99percentinvisible.org/episode/numbers-stations/" target="_blank" rel="noopener">99% Invisible</a>, <a href="https://irdial.com/conet_page2.htm" target="_blank" rel="noopener">The Conet Project</a></span></div></div>
 </div></section>`;
}
function wireNumbers(){
 const tune = document.getElementById('tune'), out = document.getElementById('tune-out'), needle = document.getElementById('needle'), power = document.getElementById('radio-power'), radio = document.getElementById('radio'), read = document.getElementById('readout');
 let nodes = null, timer = null, idx = 0, shown = [];
 const closeness = () => Math.max(0, 1 - Math.abs(Number(tune.value) - STATION) / 0.22);
 const place = () => { const v = Number(tune.value); out.textContent = v.toFixed(2) + ' MHz'; needle.style.left = ((v - 3) / 7 * 100) + '%'; if (nodes) mix(); };
 const mix = () => { const c = closeness(), t = nodes.ctx.currentTime; nodes.noise.gain.setTargetAtTime(0.16 * (1 - 0.8 * c) + 0.02, t, 0.05); nodes.sig.gain.setTargetAtTime(0.22 * c, t, 0.05); radio.classList.toggle('live', c > 0.5); };
 const beep = (freq, len) => { const ctx = nodes.ctx, o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime; o.type = 'sine'; o.frequency.value = freq; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 0.01); g.gain.setValueAtTime(1, t + len - 0.02); g.gain.linearRampToValueAtTime(0, t + len); o.connect(g).connect(nodes.sig); o.start(t); o.stop(t + len + 0.02); };
 const step = () => { const d = cipher[idx % cipher.length]; beep(520 + Number(d) * 46, 0.16); if (closeness() > 0.45) { shown.push(d); if (shown.length > 15) shown = shown.slice(5); const txt = shown.join(''); read.innerHTML = (txt.match(/.{1,5}/g) || []).map(g => `<span>${g}</span>`).join(''); } else { read.innerHTML = '<span class="quiet">·····</span>'; } idx++; if (idx % 5 === 0) { clearInterval(timer); setTimeout(() => { if (nodes) timer = setInterval(step, 330); }, 700); } };
 const stop = () => { if (!nodes) return; clearInterval(timer); timer = null; try { nodes.src.stop(); } catch (e) {} nodes.noise.disconnect(); nodes.sig.disconnect(); nodes = null; radio.classList.remove('live'); power.setAttribute('aria-pressed', 'false'); power.innerHTML = `${PLAY}<span>Turn on</span>`; AU.stops.delete('numbers'); };
 power.addEventListener('click', () => { if (nodes) return stop(); const ctx = audio(); if (!ctx) return; stopAll('numbers');
  const src = ctx.createBufferSource(); src.buffer = noiseBuffer(ctx); src.loop = true; const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1400; bp.Q.value = 0.6; const noise = ctx.createGain(); noise.gain.value = 0; src.connect(bp).connect(noise).connect(ctx.destination); src.start();
  const sig = ctx.createGain(); sig.gain.value = 0; sig.connect(ctx.destination);
  nodes = { ctx, src, noise, sig }; mix(); timer = setInterval(step, 330); power.setAttribute('aria-pressed', 'true'); power.innerHTML = `${STOP}<span>Turn off</span>`; AU.stops.set('numbers', stop); });
 tune.addEventListener('input', place); place();
 const sub = document.getElementById('pad-sub'), rd = document.getElementById('pad-read');
 sub.addEventListener('click', () => { document.getElementById('pad-res').innerHTML = groups(plain).map(g => `<span>${g}</span>`).join(''); rd.disabled = false; });
 rd.addEventListener('click', () => { document.getElementById('pad-msg').textContent = SPACED; });
}

/* ── Room 2: the poster. An original illustration in the spirit of the form. ── */
const OBJ = {
ghana(){ const r=rnd(7); let weave=''; for(let y=0;y<420;y+=6) weave+=`<line x1="0" y1="${y}" x2="300" y2="${y+r()*2-1}" stroke="#c7b48c" stroke-width="1" opacity=".35"/>`;
 let rays=''; for(let i=0;i<18;i++){const a=i/18*Math.PI*2; rays+=`<path d="M150 150 L${150+Math.cos(a)*260} ${150+Math.sin(a)*260} L${150+Math.cos(a+.12)*260} ${150+Math.sin(a+.12)*260}Z" fill="#ffcf2e" opacity="${i%2?.85:.55}"/>`;}
 return `<svg viewBox="0 0 300 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="420" fill="#e8d9b4"/>${weave}
 <text x="150" y="404" text-anchor="middle" font-family="Arial Black,system-ui" font-size="15" fill="#9a8a68" opacity=".55" letter-spacing="3">FINEST FLOUR  50 KG</text>
 <g clip-path="url(#gc)"><clipPath id="gc"><path d="M16 18 Q150 10 284 20 L282 372 Q150 382 18 370Z"/></clipPath>
 <rect width="300" height="420" fill="#b3181b"/>${rays}<circle cx="150" cy="150" r="54" fill="#fff3a6"/>
 <path d="M30 372 C40 300 70 280 92 250 C104 200 96 160 120 140 C132 128 168 128 180 140 C204 160 196 200 208 250 C230 280 260 300 270 372Z" fill="#12361f"/>
 <path d="M92 250 C70 220 50 190 36 150 C30 134 46 128 52 142 C64 170 84 196 104 214Z M208 250 C230 220 250 190 264 150 C270 134 254 128 248 142 C236 170 216 196 196 214Z" fill="#12361f"/>
 <circle cx="134" cy="172" r="9" fill="#ff2a12"/><circle cx="166" cy="172" r="9" fill="#ff2a12"/><circle cx="134" cy="172" r="3" fill="#fff"/><circle cx="166" cy="172" r="3" fill="#fff"/>
 <path d="M124 198 Q150 218 176 198 Q170 226 150 228 Q130 226 124 198Z" fill="#140c08"/><path d="M128 201 l5 10 l4 -8 l5 11 l4 -10 l4 11 l4 -11 l4 10 l4 -11 l5 9 l3 -8" fill="#fff3a6"/><path d="M110 150 q14 -12 30 -6 M190 150 q-14 -12 -30 -6" stroke="#0b2414" stroke-width="5" fill="none" stroke-linecap="round"/>
 <path d="M60 300 q10 -30 22 0 q10 -24 20 0 q12 -34 24 0" fill="none" stroke="#ff7a1a" stroke-width="7" stroke-linecap="round"/>
 <path d="M178 312 q10 -30 22 0 q10 -24 20 0 q12 -34 24 0" fill="none" stroke="#ff7a1a" stroke-width="7" stroke-linecap="round"/>
 <g font-family="Arial Black,Impact,system-ui" font-weight="900" text-anchor="middle" paint-order="stroke" stroke="#140c08" stroke-width="6" stroke-linejoin="round">
 <text x="150" y="62" font-size="40" fill="#ffe14d" transform="rotate(-3 150 62)">TONIGHT</text>
 <text x="150" y="350" font-size="27" fill="#fff" transform="rotate(2 150 350)">VIDEO SHOW</text></g></g>
 <path d="M16 18 Q150 10 284 20 L282 372 Q150 382 18 370Z" fill="none" stroke="#7d6b47" stroke-width="2" stroke-dasharray="6 5"/></svg>`; }
};
const SPOTS = [
 { id:'letters', label:'The lettering', x:.10, y:.02, s:2.1, text:'The painters signed with names “with the street style of graffiti artists”: Leonardo, Heavy J, Death is Wonder, D.A. Jasper, Stoger.' },
 { id:'creature', label:'The creature', x:.22, y:.20, s:1.9, text:'They often painted scenes that never appeared on screen. When a film was dull, Heavy J said, he “had to do it by my own imagination”.' },
 { id:'sack', label:'The canvas', x:.05, y:.66, s:1.7, text:'The posters were usually painted in acrylic on recycled flour sacks, then carried from village to village with the travelling video shows.' }];
function roomGhana(){
 return `<section class="room r-ghana" id="room-ghana" aria-labelledby="h-ghana" data-room><div class="in">
 <div class="head"><h2 id="h-ghana">Coming tonight</h2><p class="invite">Painted to pull a village to a video show. Look closer.</p></div>
 <div class="main"><div class="poster"><div class="zoom" id="zoom">${OBJ.ghana().replace('preserveAspectRatio="xMidYMid slice"', 'preserveAspectRatio="xMidYMid meet"')}</div></div>
  <div class="spots" role="group" aria-label="Look at a detail">${SPOTS.map(s => `<button class="spot" type="button" data-spot="${s.id}" aria-pressed="false">${s.label}</button>`).join('')}<button class="spot back" type="button" data-spot="" hidden>Step back</button></div>
  <p class="detail" id="detail" aria-live="polite"></p></div>
 <div class="side caption"><p>From the late 1980s, travelling video shows reached Ghanaian towns and villages with a generator, a VCR and a television on a truck. Local artists painted their advertisements by hand.</p>
  <p class="prov">Original illustration in the spirit of the form, with invented lettering and an invented creature. It is not a reproduction of any real poster.</p>
  <div class="more"><a class="story-link" href="#story-ghana" data-story="ghana">Read the story <small>4 min</small></a><span class="ext">See real posters: <a href="https://blogs.chapman.edu/collections/2015/09/28/hand-painted-movie-posters-from-ghana/" target="_blank" rel="noopener">Chapman University</a>, <a href="https://www.nybooks.com/daily/2020/01/18/ghanas-handmade-movie-poster-boom/" target="_blank" rel="noopener">NYRB</a></span></div></div>
 </div></section>`;
}
function wireGhana(){
 const zoom = document.getElementById('zoom'), detail = document.getElementById('detail'), back = document.querySelector('.spot.back');
 document.querySelectorAll('.spot').forEach(b => b.addEventListener('click', () => {
  const s = SPOTS.find(x => x.id === b.dataset.spot);
  document.querySelectorAll('.spot[data-spot]').forEach(x => x.setAttribute('aria-pressed', String(!!s && x === b)));
  if (!s) { zoom.style.transform = ''; detail.textContent = ''; back.hidden = true; return; }
  zoom.style.transform = `scale(${s.s}) translate(${-s.x * 100}%, ${-s.y * 100}%)`; detail.textContent = s.text; back.hidden = false; }));
}

/* ── Room 3: the sound room. Two original instruments; neither plays recordings. ── */
function roomSound(){
 const rows = [['Kick', 'kick', '#83E3F1', [0,4,8,12]], ['Clap', 'clap', '#FF83B7', [4,12]], ['Hat', 'hat', '#C39AFF', [2,6,10,14,15]]];
 return `<section class="room r-sound" id="room-sound" aria-labelledby="h-sound" data-room><div class="in">
 <div class="head"><h2 id="h-sound">Machines that sing</h2><p class="invite">Two rooms of the twentieth century’s electronic music, as instruments you can play.</p></div>
 <div class="exhibits" style="grid-column:1/-1">
  <div class="exhibit" id="ex-nhk"><h3>Tokyo, 1955 onward</h3><p class="invite">Two sine waves, then multiply them. NHK’s studio built pieces from little more than this.</p>
   <div class="scope"><div class="scope-screen"><svg id="scope-svg" viewBox="0 0 400 170" preserveAspectRatio="none" aria-hidden="true"><path d="M0 85 H400 M200 0 V170" stroke="#1d4a36" stroke-width="1"/><path id="scope-path" fill="none" stroke="#6cf0a8" stroke-width="2.2"/></svg></div>
   <div class="ctls"><label class="ctl" for="osc-a">First oscillator <output id="osc-a-out">220 Hz</output><input id="osc-a" type="range" min="110" max="880" step="1" value="220"></label>
   <label class="ctl" for="osc-b">Second oscillator <output id="osc-b-out">36 Hz</output><input id="osc-b" type="range" min="2" max="600" step="1" value="36"></label></div>
   <div class="row"><button class="btn" id="osc-play" type="button" aria-pressed="false">${PLAY}<span>Play</span></button><button class="toggle" id="ring" type="button" aria-pressed="true">Ring modulator on</button></div></div>
   <div class="caption"><p>The studio’s first equipment included six stepped and three variable sine-wave oscillators and two ring modulators. Stockhausen ring-modulated recordings of music from around the world there to make Telemusik in 1966.</p>
   <p class="prov">Original demonstration of the technique, synthesised live in your browser. It is not a recording of any work.</p>
   <div class="more"><a class="story-link" href="#story-nhk" data-story="nhk">Read the story <small>4 min</small></a><span class="ext">Further: <a href="https://daily.redbullmusicacademy.com/2014/10/stockhausen-in-japan" target="_blank" rel="noopener">Stockhausen in Japan</a></span></div></div></div>
  <div class="exhibit" id="ex-detroit"><h3>Detroit, the 1980s</h3><p class="invite">Program a pattern the way the first techno records were built: on machines, sixteen steps at a time.</p>
   <div class="seq"><div class="seq-grid">${rows.map(([name, key, c, on]) => `<div class="seq-row"><span>${name}</span><div class="steps" role="group" aria-label="${name} steps">${Array.from({ length: 16 }, (_, i) => `<button class="step" type="button" data-row="${key}" data-i="${i}" style="--c:${c}" aria-pressed="${on.includes(i)}" aria-label="${name}, step ${i + 1}"></button>`).join('')}</div></div>`).join('')}</div>
   <div class="row"><button class="btn" id="seq-play" type="button" aria-pressed="false">${PLAY}<span>Play</span></button><label class="ctl" for="bpm">Tempo <output id="bpm-out">124 bpm</output><input id="bpm" type="range" min="100" max="140" step="1" value="124"></label></div></div>
   <div class="caption"><p>Listen to the records themselves:</p>
   <ul class="records"><li><a href="https://en.wikipedia.org/wiki/Clear_(Cybotron_song)" target="_blank" rel="noopener">Cybotron, “Clear”</a> <span>1983</span></li><li><a href="https://www.soundonsound.com/techniques/classic-tracks-model-500-no-ufos" target="_blank" rel="noopener">Model 500, “No UFO’s”</a> <span>1985, made at home on a TR-909 and Sequential synthesizers</span></li><li><a href="https://en.wikipedia.org/wiki/Strings_of_Life" target="_blank" rel="noopener">Rhythim Is Rhythim, “Strings of Life”</a> <span>1987</span></li><li><a href="https://en.wikipedia.org/wiki/Big_Fun_(Inner_City_song)" target="_blank" rel="noopener">Inner City, “Big Fun”</a> <span>1988</span></li></ul>
   <p class="prov">Original drum machine, synthesised live in your browser. The links lead to information about the real recordings; none is reproduced here.</p>
   <div class="more"><a class="story-link" href="#story-detroit" data-story="detroit">Read the story <small>4 min</small></a></div></div></div>
 </div></div></section>`;
}
function wireSound(){
 const a = document.getElementById('osc-a'), b = document.getElementById('osc-b'), ring = document.getElementById('ring'), play = document.getElementById('osc-play'), path = document.getElementById('scope-path');
 let on = null;
 const draw = () => { document.getElementById('osc-a-out').textContent = a.value + ' Hz'; document.getElementById('osc-b-out').textContent = b.value + ' Hz'; const fa = +a.value, fb = +b.value, rm = ring.getAttribute('aria-pressed') === 'true'; let d = ''; for (let i = 0; i <= 200; i++) { const t = i / 200 * 0.03; const va = Math.sin(2 * Math.PI * fa * t), vb = Math.sin(2 * Math.PI * fb * t); const v = rm ? va * vb : (va + vb) / 2; d += `${i ? 'L' : 'M'}${(i * 2).toFixed(1)} ${(85 - v * 68).toFixed(1)}`; } path.setAttribute('d', d);
  if (on) { const t = on.ctx.currentTime; on.a.frequency.setTargetAtTime(fa, t, 0.02); on.b.frequency.setTargetAtTime(fb, t, 0.02); on.wire(rm); } };
 const stop = () => { if (!on) return; on.a.stop(); on.b.stop(); on.out.disconnect(); on = null; play.setAttribute('aria-pressed', 'false'); play.innerHTML = `${PLAY}<span>Play</span>`; AU.stops.delete('nhk'); };
 play.addEventListener('click', () => { if (on) return stop(); const ctx = audio(); if (!ctx) return; stopAll('nhk');
  const oa = ctx.createOscillator(), ob = ctx.createOscillator(), vca = ctx.createGain(), mixB = ctx.createGain(), out = ctx.createGain(); out.gain.value = 0.14; mixB.gain.value = 0.5;
  oa.connect(vca); vca.connect(out); out.connect(ctx.destination); oa.start(); ob.start();
  let mode = null; const wire = rm => { if (mode === rm) return; try { ob.disconnect(); } catch (e) {} if (rm) { vca.gain.value = 0; ob.connect(vca.gain); } else { vca.gain.value = 0.5; ob.connect(mixB).connect(out); } mode = rm; };
  on = { ctx, a: oa, b: ob, out, wire }; draw(); play.setAttribute('aria-pressed', 'true'); play.innerHTML = `${STOP}<span>Stop</span>`; AU.stops.set('nhk', stop); });
 [a, b].forEach(x => x.addEventListener('input', draw));
 ring.addEventListener('click', () => { const v = ring.getAttribute('aria-pressed') !== 'true'; ring.setAttribute('aria-pressed', String(v)); ring.textContent = v ? 'Ring modulator on' : 'Ring modulator off'; draw(); });
 draw();

 const seqPlay = document.getElementById('seq-play'), bpm = document.getElementById('bpm'), steps = [...document.querySelectorAll('.step')];
 steps.forEach(s => s.addEventListener('click', () => s.setAttribute('aria-pressed', String(s.getAttribute('aria-pressed') !== 'true'))));
 bpm.addEventListener('input', () => { document.getElementById('bpm-out').textContent = bpm.value + ' bpm'; });
 let seq = null;
 const voice = (ctx, kind, t) => {
  if (kind === 'kick') { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.14); g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.32); o.connect(g).connect(seq.out); o.start(t); o.stop(t + 0.34); return; }
  const n = ctx.createBufferSource(); n.buffer = noiseBuffer(ctx); const f = ctx.createBiquadFilter(), g = ctx.createGain();
  if (kind === 'clap') { f.type = 'bandpass'; f.frequency.value = 1500; f.Q.value = 0.9; g.gain.setValueAtTime(0.7, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.16); }
  else { f.type = 'highpass'; f.frequency.value = 7000; g.gain.setValueAtTime(0.35, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.05); }
  n.connect(f).connect(g).connect(seq.out); n.start(t, Math.random()); n.stop(t + 0.2); };
 const stopSeq = () => { if (!seq) return; clearInterval(seq.timer); seq.out.disconnect(); steps.forEach(s => s.classList.remove('now')); seq = null; seqPlay.setAttribute('aria-pressed', 'false'); seqPlay.innerHTML = `${PLAY}<span>Play</span>`; AU.stops.delete('detroit'); };
 seqPlay.addEventListener('click', () => { if (seq) return stopSeq(); const ctx = audio(); if (!ctx) return; stopAll('detroit');
  const out = ctx.createGain(); out.gain.value = 0.5; out.connect(ctx.destination);
  seq = { ctx, out, next: ctx.currentTime + 0.05, i: 0, timer: 0 };
  const tick = () => { while (seq && seq.next < ctx.currentTime + 0.12) { const i = seq.i % 16, t = seq.next; steps.filter(s => +s.dataset.i === i && s.getAttribute('aria-pressed') === 'true').forEach(s => voice(ctx, s.dataset.row, t));
   const delay = Math.max(0, (t - ctx.currentTime) * 1000); setTimeout(() => { if (!seq) return; steps.forEach(s => s.classList.toggle('now', +s.dataset.i === i)); }, delay);
   seq.next += 60 / +bpm.value / 4; seq.i++; } };
  seq.timer = setInterval(tick, 25); tick(); seqPlay.setAttribute('aria-pressed', 'true'); seqPlay.innerHTML = `${STOP}<span>Stop</span>`; AU.stops.set('detroit', stopSeq); });
}

/* ── Room 4: the monolith. An original illustration of the idea, not of any collage. ── */
const SCENES = { desert: ['#6fa6e2', '#f2d6c6', '#d9a86a', '#c48a4f'], river: ['#7fb4e8', '#e6eef6', '#7c9a6a', '#5e7d55'], city: ['#8fb2dd', '#f0dccf', '#8d86a3', '#6f6888'] };
function monolith(scene, T){
 const [sky1, sky2, far, near] = SCENES[scene], L = (a, b, t) => a + (b - a) * t, P = t => Math.pow(t, 1.25);
 const X = t => L(-20, 470, P(t));
 let grid = '', top = '';
 const n = Math.max(1, Math.round(22 * T));
 for (let i = 0; i <= n; i++) { const t = i / 22; grid += `<line x1="${X(t)}" y1="${L(86,118,P(t))}" x2="${X(t)}" y2="${L(196,134,P(t))}" stroke="#b9b4cc" stroke-width="${L(1.6,.5,P(t)).toFixed(2)}"/>`; top += `<line x1="${X(t)}" y1="${L(86,118,P(t))}" x2="${X(t) + L(26,4,P(t))}" y2="${L(60,114,P(t))}" stroke="#fff" stroke-width=".8" opacity=".6"/>`; }
 const xe = X(T), ye1 = L(86, 118, P(T)), ye2 = L(196, 134, P(T)), yt = L(60, 114, P(T)), xt = xe + L(26, 4, P(T));
 for (let j = 1; j < 6; j++) { const u = j / 6; grid += `<line x1="-20" y1="${L(86,196,u)}" x2="${xe}" y2="${L(ye1,ye2,u)}" stroke="#b9b4cc" stroke-width="1"/>`; }
 let ground = scene === 'river' ? `<path d="M0 150 L440 128 L440 200 L0 200Z" fill="${far}"/><path d="M150 200 C200 170 240 160 300 150 C340 144 380 140 440 136 L440 142 C380 148 330 156 300 162 C250 172 220 184 200 200Z" fill="#9cc8f0"/>`
  : scene === 'city' ? (() => { const rr = rnd(9); let b = ''; for (let x = 0; x < 440; x += 14) { const h = 30 + rr() * 70; b += `<rect x="${x}" y="${150 - h}" width="12" height="${h + 50}" fill="${rr() > .5 ? far : near}"/>`; } return b; })()
  : `<path d="M0 150 L90 128 L180 140 L260 126 L340 136 L440 128 L440 200 L0 200Z" fill="${far}"/>`;
 return `<svg viewBox="0 0 440 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="msk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky1}"/><stop offset=".8" stop-color="${sky2}"/></linearGradient><linearGradient id="mf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d9d6e6"/></linearGradient><linearGradient id="mt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sky1}"/><stop offset="1" stop-color="${sky2}"/></linearGradient></defs>
 <rect width="440" height="200" fill="url(#msk)"/><path d="M0 112 L40 98 L70 106 L120 84 L170 104 L210 96 L260 110 L320 100 L380 112 L440 106 L440 200 L0 200Z" fill="#a58fb3" opacity=".7"/>${ground}
 <path d="M-20 86 L6 60 L${xt} ${yt} L${xe} ${ye1}Z" fill="url(#mt)" opacity=".95"/>${top}
 <path d="M-20 86 L${xe} ${ye1} L${xe} ${ye2} L-20 196Z" fill="url(#mf)"/>${grid}
 <path d="M${xe} ${ye1} L${xt} ${yt}" stroke="#fff" stroke-width="1.2"/>
 <path d="M0 200 L440 200 L440 178 Q300 186 200 198 Z" fill="${near}" opacity=".9"/></svg>`;
}
function roomSuper(){
 return `<section class="room r-super" id="room-superstudio" aria-labelledby="h-super" data-room><div class="in">
 <div class="head"><h2 id="h-super">One building, everywhere</h2><p class="invite">In 1969, a group of Florentine architects imagined a single structure crossing the whole planet. Push it further.</p></div>
 <div class="main"><div class="mono" id="mono"></div>
  <div class="mono-ctl"><label class="ctl" for="extend">How far it reaches <output id="extend-out">halfway to the horizon</output><input id="extend" type="range" min="8" max="100" step="1" value="45"></label>
  <div class="scenes" role="group" aria-label="Landscape"><button type="button" data-scene="desert" aria-pressed="true">Desert</button><button type="button" data-scene="river" aria-pressed="false">River</button><button type="button" data-scene="city" aria-pressed="false">City</button></div></div></div>
 <div class="side caption"><p>Superstudio’s Continuous Monument was “a huge grid that could envelop the earth and turn it into a homogenised urban landscape”: a model of total urbanisation, drawn to criticise the planning of its time.</p>
  <p class="prov">Original illustration of the idea. Superstudio’s own collages are at MoMA; none is reproduced here.</p>
  <div class="more"><a class="story-link" href="#story-superstudio" data-story="superstudio">Read the story <small>4 min</small></a><span class="ext">See the collage: <a href="https://www.moma.org/collection/works/938" target="_blank" rel="noopener">MoMA</a></span></div></div>
 </div></section>`;
}
function wireSuper(){
 const mono = document.getElementById('mono'), ext = document.getElementById('extend'), out = document.getElementById('extend-out'); let scene = 'desert';
 const words = v => v < 20 ? 'a short stretch' : v < 45 ? 'a quarter of the way' : v < 75 ? 'halfway to the horizon' : v < 98 ? 'almost to the horizon' : 'past the horizon';
 const draw = () => { mono.innerHTML = monolith(scene, Number(ext.value) / 100); out.textContent = words(Number(ext.value)); };
 ext.addEventListener('input', draw);
 document.querySelectorAll('[data-scene]').forEach(b => b.addEventListener('click', () => { scene = b.dataset.scene; document.querySelectorAll('[data-scene]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); draw(); }));
 draw();
}

/* ── Room 5: five moments in Reykjavík. Illustrated scenes; the facts are from the sources. ── */
const MOMENTS = [
 { tab:'11 July', title:'Game one', text:'The match opens at the Laugardalshöll arena. Spassky, the Soviet champion, wins.', score:['1','0'], scene:'arena' },
 { tab:'Game two', title:'The chair stays empty', text:'Fischer does not arrive. Spassky wins game two by forfeit.', score:['2','0'], scene:'empty' },
 { tab:'16 July', title:'The ping-pong room', text:'Spassky agrees to play game three in the arena’s back ping-pong room. Fischer still objects to a camera wrapped in blankets, then wins: his first win ever against Spassky.', score:['2','1'], scene:'pingpong' },
 { tab:'31 August', title:'Adjourned', text:'Game twenty-one begins and is adjourned after 40 moves.', score:null, scene:'adjourned' },
 { tab:'Next day', title:'Resigned', text:'Spassky resigns without resuming play. Fischer wins the match 12½ to 8½, the first champion born in the United States.', score:['8½','12½'], scene:'final' }];
function chessScene(kind){
 const board = (x, y, s2) => { let b = ''; for (let r2 = 0; r2 < 3; r2++) for (let c = 0; c < 8; c++) b += `<rect x="${x + c * s2}" y="${y + r2 * s2 * .45}" width="${s2}" height="${s2 * .45}" fill="${(r2 + c) % 2 ? '#6b4a2e' : '#e6d3ad'}"/>`; return b; };
 const table = `<path d="M96 176 L344 176 L336 190 L104 190Z" fill="#5b371b"/><rect x="118" y="190" width="10" height="60" fill="#3d2513"/><rect x="312" y="190" width="10" height="60" fill="#3d2513"/>${board(140, 150, 20)}`;
 const clock = `<rect x="186" y="122" width="68" height="26" rx="5" fill="#7a4b26"/><circle cx="207" cy="135" r="8" fill="#f6f1e4"/><circle cx="233" cy="135" r="8" fill="#f6f1e4"/><line x1="207" y1="135" x2="207" y2="130" stroke="#19132E" stroke-width="2"/><line x1="233" y1="135" x2="237" y2="133" stroke="#19132E" stroke-width="2"/>`;
 const player = (x, face) => `<path d="M${x - 34} 250 L${x - 34} 150 a10 10 0 0 1 10 -10 h48 a10 10 0 0 1 10 10 L${x + 34} 250Z" fill="#4b2f19"/><path d="M${x - 30} 178 q30 -62 60 0 v20 h-60z" fill="#141019"/><circle cx="${x}" cy="108" r="19" fill="#141019"/><path d="M${x + face * 22} 168 q${face * 18} 2 ${face * 26} 10" stroke="#141019" stroke-width="10" stroke-linecap="round" fill="none"/>`;
 const chairEmpty = x => `<path d="M${x - 34} 250 L${x - 34} 150 a10 10 0 0 1 10 -10 h48 a10 10 0 0 1 10 10 L${x + 34} 250Z" fill="#4b2f19"/>`;
 const lights = Array.from({ length: 9 }, (_, i) => `<circle cx="${30 + i * 48}" cy="26" r="7" fill="#f6e7b8" opacity=".55"/><path d="M${30 + i * 48} 33 l-22 70 h44z" fill="#f6e7b8" opacity=".05"/>`).join('');
 if (kind === 'pingpong') return `<svg viewBox="0 0 440 275" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="440" height="275" fill="#3a3326"/><rect y="226" width="440" height="49" fill="#2b241a"/><path d="M30 262 L410 262 L392 232 L48 232Z" fill="#1f5a3a"/><line x1="220" y1="232" x2="220" y2="262" stroke="#fff" stroke-width="2.5"/><line x1="30" y1="262" x2="410" y2="262" stroke="#fff" stroke-width="2"/>${player(66, 1)}${player(374, -1)}${table}${clock}<g transform="translate(360 38)"><path d="M-14 -8 q36 -18 74 6 q6 34 -10 50 q-32 10 -56 -6 q-14 -22 -8 -50z" fill="#9b8b6e"/><path d="M-6 6 q20 -6 44 2 M-4 22 q24 -4 46 4" stroke="#7c6d52" stroke-width="2" fill="none"/></g></svg>`;
 if (kind === 'adjourned') return `<svg viewBox="0 0 440 275" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="440" height="275" fill="#2e2117"/><g transform="rotate(-6 220 140)"><rect x="110" y="72" width="220" height="132" rx="6" fill="#efe3c8"/><path d="M110 78 L220 150 L330 78" fill="none" stroke="#b9a27a" stroke-width="3"/><circle cx="220" cy="160" r="18" fill="#b3181b"/></g><text x="220" y="250" fill="#cdb89a" font-family="system-ui" font-size="16" text-anchor="middle">Play stops after move 40</text></svg>`;
 const right = kind === 'empty' ? chairEmpty(374) : player(374, -1), left = kind === 'final' ? chairEmpty(66) : player(66, 1);
 return `<svg viewBox="0 0 440 275" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="440" height="275" fill="#3b2a1b"/><path d="M0 0 h440 v56 h-440z" fill="#2a1d12"/>${lights}<rect y="226" width="440" height="49" fill="#2f2216"/>${left}${right}${table}${clock}</svg>`;
}
function roomChess(){
 return `<section class="room r-chess" id="room-chess" aria-labelledby="h-chess" data-room><div class="in">
 <div class="head"><h2 id="h-chess">The match moved to a ping-pong room</h2><p class="invite">Reykjavík, summer 1972. Step through five moments of the Match of the Century.</p></div>
 <div class="main"><div class="match"><div class="match-scene" id="match-scene"></div>
  <div class="moments" role="group" aria-label="Moments">${MOMENTS.map((m, i) => `<button type="button" data-m="${i}" aria-pressed="${i === 0}">${m.tab}</button>`).join('')}</div>
  <div class="moment-text" aria-live="polite"><h3 id="m-title"></h3><p id="m-text"></p></div></div></div>
 <div class="side caption"><p>Fischer, the American challenger, against Spassky, the Soviet champion, in the middle of the Cold War: a match followed far beyond the chessboard.</p>
  <p class="prov">Original illustrations of each moment. There are no photographs here.</p>
  <div class="more"><a class="story-link" href="#story-chess" data-story="chess">Read the story <small>4 min</small></a><span class="ext">Replay game three: <a href="https://www.chess.com/article/view/50-year-anniversary-fischer-spassky-game-3" target="_blank" rel="noopener">Chess.com</a></span></div></div>
 </div></section>`;
}
function wireChess(){
 const scene = document.getElementById('match-scene');
 const show = i => { const m = MOMENTS[i]; scene.innerHTML = chessScene(m.scene) + (m.score ? `<div class="score">Spassky <b>${m.score[0]}</b><br>Fischer <b>${m.score[1]}</b></div>` : ''); document.getElementById('m-title').textContent = m.title; document.getElementById('m-text').textContent = m.text; document.querySelectorAll('[data-m]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.m === i))); };
 document.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => show(+b.dataset.m)));
 show(0);
}


/* ── Room: Stir the water. Shared with the Bioluminescence collectible (stir.js). ── */
function roomGlow(){
 return `<section class="room r-glow" id="room-glow" aria-labelledby="h-glow" data-room><div class="in">
 <div class="head"><h2 id="h-glow">Stir the water</h2><p class="invite">Move your hand through the tank. The light follows, then fades.</p></div>
 <div class="main"><div class="glow-tank" id="glow-tank"></div><p class="glow-desc" id="glow-desc">A tank of plankton in the dark. Drag across it, or press Enter to stir. With reduced motion, each tap lights one still ripple instead.</p></div>
 <div class="side caption"><p>In warm bays at night, a boat’s wake or a swimmer’s arm can light up blue. The glow comes from dinoflagellates, single-celled plankton that flash when the water around them is disturbed: a chemical called luciferin reacting with an enzyme, luciferase.</p>
  <p>Most living light in the sea is blue or green, the colours that travel furthest through water.</p>
  <p class="prov">Original illustration made for this exhibition, not a recording or a photograph.</p>
  <p class="glow-src">Source: <a href="https://www.sciencefocus.com/nature/dinoflagellates-bioluminescence" target="_blank" rel="noopener">BBC Science Focus, 15 November 2026</a></p>
  <div class="more"><button type="button" class="glow-keep" data-keep="explore-glow" data-title="Stir the water" data-kind="A room in Explore" data-where="#room-glow" data-tint="#5fd8ff" aria-pressed="false">Keep in Shoebox</button></div></div>
 </div></section>`;
}
let glowTank = null;
function wireGlow(){
 const host = document.getElementById('glow-tank');
 const io2 = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting && !glowTank) glowTank = window.STIR.mount(host, { count: 520, seed: 19, descId: 'glow-desc' }); }), { rootMargin: '200px' });
 io2.observe(host);
}

/* ── The exhibition ── */
const ROOMS = [['numbers', 'Something is transmitting', 'Listen, then decode'], ['ghana', 'Coming tonight', 'Look closely at a painted poster'], ['sound', 'Machines that sing', 'Play two instruments'], ['superstudio', 'One building, everywhere', 'Extend an idea'], ['chess', 'The match moved to a ping-pong room', 'Step through a moment'], ['glow', 'Stir the water', 'Light up the dark']];
const roomId = k => k === 'nhk' ? 'ex-nhk' : k === 'detroit' ? 'ex-detroit' : 'room-' + k;
function exhibition(){
 return `<header class="bar"><div class="in"><a class="word" href="#explore"><i></i>Explore</a><button class="plan-btn" type="button" id="plan-open" aria-haspopup="dialog">Rooms</button></div></header>
 <main id="hall">
 <section class="entrance in"><h1>Signals, paint, machines and light</h1><p>A small exhibition for a slow afternoon. Listen, look, play and stir. Stay for a minute or an hour.</p></section>
 ${roomNumbers()}
 <div class="interlude in"><p>A broadcaster’s studio in Tokyo, 1956. <span>Two composers write a piece around the number seven.</span></p></div>
 ${roomGhana()}
 ${roomSound()}
 <div class="interlude in"><p>Florence, 1966. <span>Two young architects decide a building can be a warning.</span></p></div>
 ${roomSuper()}
 ${roomChess()}
 <div class="interlude in"><p>A warm bay, after midnight. <span>Someone wades in and the water lights up around their legs.</span></p></div>
 ${roomGlow()}
 <section class="exit in" aria-labelledby="h-exit"><h2 id="h-exit" tabindex="-1">The exhibition ends here</h2><p>Go back to any room, or come back another afternoon.</p>
 <ul>${ROOMS.map(([k, t]) => `<li><button type="button" data-go="${k}">${esc(t)}</button></li>`).join('')}</ul></section>
 </main>`;
}
function plan(){
 return `<div class="plan" id="plan" role="dialog" aria-modal="true" aria-labelledby="plan-h"><div class="plan-card"><h2 id="plan-h">Rooms</h2><ol>${ROOMS.map(([k, t, d]) => `<li><button type="button" data-go="${k}"><b>${esc(t)}</b><span>${esc(d)}</span></button></li>`).join('')}</ol><button class="close" type="button" id="plan-close">Close</button></div></div>`;
}
function storyView(s){
 return `<article class="story" aria-labelledby="s-title"><div class="s-top"><div class="in"><a class="back" href="#explore" data-back>← Back to the exhibition</a><span class="word"><i></i>Explore</span></div></div>
 <div class="s-body"><p class="kick">${esc(s.kick)}</p><h1 id="s-title" tabindex="-1">${esc(s.title)}</h1><p class="dek">${esc(s.dek)}</p>
 ${s.body.map(([h, p]) => h ? `<h2>${esc(h)}</h2><p>${esc(p)}</p>` : `<blockquote>${esc(p)}</blockquote>`).join('')}
 <div class="s-end"><section><h3>Read further</h3><ul>${s.further.map(([t, pub, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a> ${esc(pub)}, opens in a new tab</li>`).join('')}</ul></section>
 <section><h3>Where these facts come from</h3><ul>${s.sources.map(([t, pub, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>, ${esc(pub)}</li>`).join('')}</ul></section></div>
 <p class="s-foot">Facts checked against the sources above on 9 December 2026.</p>
 <a class="back bottom" href="#explore" data-back>← Back to the exhibition</a></div></article>`;
}

/* ── Routing: the hall at #, stories at #story-<id>. The hall is kept alive while a story is open. ── */
const app = document.getElementById('v-explore');
app.innerHTML = `<div id="hall-wrap">${exhibition()}</div><div id="story-wrap" hidden></div>`;
wireNumbers(); wireGhana(); wireSound(); wireSuper(); wireChess(); wireGlow();
const hallWrap = document.getElementById('hall-wrap'), storyWrap = document.getElementById('story-wrap');
let saved = { y: 0, from: null }, pushed = false;
function route(){
 const m = /^#story-([a-z]+)$/.exec(location.hash), s = m && BY[m[1]];
 if (s) { if (!hallWrap.hidden) saved.y = window.scrollY; stopAll(); storyWrap.innerHTML = storyView(s); hallWrap.hidden = true; storyWrap.hidden = false; window.scrollTo(0, 0); document.getElementById('s-title').focus({ preventScroll: true }); document.title = s.title + ' · Explore'; return true; }
 else if (hallWrap.hidden) { storyWrap.hidden = true; storyWrap.innerHTML = ''; hallWrap.hidden = false; if (/^#explore/.test(location.hash)) { window.scrollTo(0, saved.y); const el = saved.from && document.querySelector(`[data-story="${saved.from}"]`); if (el) el.focus({ preventScroll: true }); return true; } }
}
document.addEventListener('click', e => {
 const st = e.target.closest('[data-story]'); if (st) { saved.from = st.dataset.story; saved.y = window.scrollY; pushed = true; return; }
 const bk = e.target.closest('[data-back]'); if (bk) { e.preventDefault(); if (pushed) { pushed = false; history.back(); } else { history.replaceState(null, '', '#explore'); route(); } return; }
 const go = e.target.closest('[data-go]'); if (go) { closePlan(); goRoom(go.dataset.go); return; }
});
function goRoom(k, instant){ const room = document.getElementById(roomId(k)); if (!room) return; room.scrollIntoView({ behavior: instant || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); const h = room.querySelector('h2, h3'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
function closePlan(){ const p = document.getElementById('plan'); if (p) { p.remove(); document.getElementById('plan-open').focus({ preventScroll: true }); } }
document.getElementById('plan-open').addEventListener('click', () => { if (document.getElementById('plan')) return; app.insertAdjacentHTML('beforeend', plan()); document.getElementById('plan-close').addEventListener('click', closePlan); document.getElementById('plan').addEventListener('click', e => { if (e.target.id === 'plan') closePlan(); }); document.querySelector('#plan [data-go]').focus(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePlan(); });
/* Sound never follows you: leaving a room, opening a story or hiding the page stops it */
const io = new IntersectionObserver(es => es.forEach(en => { if (!en.isIntersecting) { const k = en.target.id === 'room-numbers' ? 'numbers' : en.target.id === 'room-sound' ? null : null; if (k) AU.stops.get(k)?.(); if (en.target.id === 'room-sound') { AU.stops.get('nhk')?.(); AU.stops.get('detroit')?.(); } } }), { threshold: 0 });
document.querySelectorAll('[data-room]').forEach(r => io.observe(r));
document.addEventListener('visibilitychange', () => { if (document.hidden) stopAll(); });
/* The shell owns hash routing and calls route() for Explore's hashes. */
window.EXPLORE = { route, stopAll, goRoom, savedY: () => saved.y };
}
