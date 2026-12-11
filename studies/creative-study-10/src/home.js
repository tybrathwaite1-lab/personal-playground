/* Home: the Weekly Drop behind a living cover (Study 10). Rendered by the shell with HOME.render(day). */
{
const S = window.STUDY, D = S.drop, N = S.nodes, IMG = S.images;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function print(id, sizes, cls = '', plain = false){
 const im = IMG[id];
 const said = im.kind === 'contextual' ? 'Example' : 'Photo';
 return `<figure class="print ${cls}"><div class="frame"><img src="${im.s600}" srcset="${im.s600} 600w, ${im.s1200} 1200w" sizes="${sizes}" alt="${esc(im.alt)}" style="object-position:${esc(im.focus)}" decoding="async"></div>
 <figcaption>${said}: ${esc(im.depicts)}. ${esc(im.credit)}, ${plain ? esc(im.license) : `<a href="${esc(im.source)}" target="_blank" rel="noopener">${esc(im.license)}</a>`}</figcaption></figure>`;
}
const feature = id => D.features.find(f => f.id === id);
const link = n => n.url ? `<a class="go" href="${esc(n.url)}" target="_blank" rel="noopener">${esc(n.urlLabel || 'Open')} <span aria-hidden="true">↗</span></a>` : '';
const hint = id => D.hints.includes(id) && window.THREAD_HINT ? window.THREAD_HINT(id) : '';
const note = f => f.note ? `<p class="note">${esc(f.note)}</p>` : '';
const more = n => n.summary ? `<details class="more"><summary>More about it</summary><p>${esc(n.summary)}</p></details>` : '';

function cover(id){
 const f = feature(id), n = N[id];
 return `<section class="cover" aria-labelledby="h-cover" id="f-${esc(id)}"><div class="cover-grid">
 <div class="media">${print(f.image, '(min-width: 1100px) 56vw, (min-width: 900px) 52vw, 100vw')}</div>
 <div><p class="verb">${esc(f.verb)}</p>${n.subject ? `<p class="subject">${esc(n.subject)}</p>` : ''}<h2 id="h-cover">${esc(n.title)}</h2>
 <p class="line">${esc(f.line)}</p>${note(f)}
 <div class="acts">${link(n)}</div>${more(n)}${hint(id)}</div></div></section>`;
}
function contact(){
 const tilt = ['-1.2deg', '.9deg', '-.6deg', '1.3deg'];
 return `<section class="cover" aria-labelledby="h-cover"><h2 id="h-cover" class="stamp">The whole drop at once</h2><div class="contact">${D.features.map((f, i) =>
  `<a href="#home-${esc(f.id)}" style="--r:${tilt[i]}">${print(f.image, '(min-width: 900px) 22vw, 46vw', '', true)}<small>${esc(f.verb)}</small><b>${esc(N[f.id].title)}</b></a>`).join('')}</div></section>`;
}
function feat(f){
 const n = N[f.id], kind = f.verb.toLowerCase();
 return `<article class="feat ${esc(kind)}" id="f-${esc(f.id)}" aria-labelledby="h-${esc(f.id)}">
 <div class="media">${print(f.image, '(min-width: 1100px) 34vw, (min-width: 760px) 46vw, 100vw')}</div>
 <div><p class="verb">${esc(f.verb)}</p>${n.subject ? `<p class="subject">${esc(n.subject)}</p>` : ''}${/^Weekly Drop/.test(n.kind) ? `<p class="subject">${esc(n.kind)}</p>` : ''}
 <h2 id="h-${esc(f.id)}">${esc(n.title)}</h2><p class="line">${esc(f.line)}</p>${note(f)}
 <div class="acts">${link(n)}</div>${more(n)}${hint(f.id)}</div></article>`;
}
function render(day){
 const now = new Date();
 const coverId = D.covers[day];
 const rest = D.features.filter(f => f.id !== coverId);
 const app = document.getElementById('v-home');
 app.innerHTML = `<div class="in">
 <header class="mast"><a class="pp-word" href="#home"><i aria-hidden="true"></i>Personal Playground</a><p class="today">${DAYS[now.getDay()]} ${now.getDate()} ${MONTHS[now.getMonth()]}</p></header>
 <section class="drop-head" aria-labelledby="h-home"><p class="stamp">This week’s drop</p><h1 id="h-home" tabindex="-1">${esc(D.title)}</h1><p>${esc(D.intro)}</p></section>
 <div class="home-grid"><div class="cover-col">${coverId ? cover(coverId) : contact()}</div>
 <div class="stream">${(coverId ? rest : D.features).map(feat).join('')}</div></div>
 <section class="meanwhile" aria-labelledby="h-meanwhile"><h2 id="h-meanwhile">Meanwhile</h2><div class="doors">
  <a class="glimpse gallery" href="#room-numbers"><small>In Explore</small><b>Something is transmitting</b><span>There’s a radio in the exhibition. Find the voice under the static.</span></a>
  <a class="glimpse board" href="#i-boats"><b>Boats in lights on the bay</b><small>On the Pulse board · Saturday 12 December, 6:30 pm</small><span>You don’t need to be into boats to enjoy this one.</span></a></div></section>
 <section class="close"><p>That’s this week’s drop. It changes when there’s a reason to.</p><div data-door></div></section>
 </div>`;
}
window.HOME = { render };
}
