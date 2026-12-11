// Creative Study 10: interaction, A/B, accessibility and data checks, with evidence captures.
//
//   node studies/creative-study-10/build.mjs /tmp/s10 && node studies/creative-study-10/verify.mjs /tmp/s10
//
// Uses the Playwright already in the repository. Audio is checked by state (headless browsers can't hear).
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, '..', '..');
const { chromium } = createRequire(join(repo, 'package.json'))('playwright');
const dir = resolve(process.argv[2] ?? join(here, 'dist'));
const ev = join(here, 'evidence');
mkdirSync(ev, { recursive: true });
let pass = 0;
const fails = [];
const ok = (c, msg) => { if (c) pass++; else { fails.push(msg); console.log('✖', msg); } };
const url = (v, h = '') => `file://${dir}/study-10-${v}.html${h ? '#' + h : ''}`;
const browser = await chromium.launch();
async function page(v, w = 390, h = 844, hash = '', opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: opts.reduced ? 'reduce' : 'no-preference' });
  const p = await ctx.newPage();
  p.errs = [];
  p.on('pageerror', (e) => p.errs.push(e.message));
  p.on('console', (m) => m.type() === 'error' && p.errs.push(m.text()));
  await p.goto(url(v, hash));
  await p.waitForTimeout(300);
  return p;
}
const close = async (p) => { ok(!p.errs.length, `no script errors (${p.errs.join('; ')})`); await p.context().close(); };
const go = async (p, hash) => { await p.evaluate((h) => { location.hash = h; }, hash); await p.waitForTimeout(250); };
const visibleView = (p) => p.evaluate(() => [...document.querySelectorAll('.view')].filter((v) => !v.hidden).map((v) => v.id));

// ── Data: the Constellation is validated, published material plus labelled study links ──
const data = JSON.parse(/window\.STUDY=(.*?);\n/.exec(readFileSync(join(dir, 'study-10-a.html'), 'utf8'))[1]);
const ids = new Set(Object.keys(data.nodes));
for (const f of readdirSync(join(repo, 'content/discoveries')).filter((f) => f.endsWith('.json'))) {
  const d = JSON.parse(readFileSync(join(repo, 'content/discoveries', f), 'utf8'));
  if (d.status !== 'published' || d.publishDate > data.date) ok(!ids.has(d.id), `unpublished or future record ${d.id} is not a star`);
}
ok(data.edges.length > 60 && ids.size > 60, `enough connected material to wander (${ids.size} stars, ${data.edges.length} threads)`);
ok(data.edges.every((e) => e.note && ['fact', 'editorial'].includes(e.basis) && ids.has(e.a) && ids.has(e.b)), 'every thread has a note, a basis and two real ends');
ok(data.edges.filter((e) => /^(explore|pulse)-/.test(e.a) && e.basis === 'editorial').every((e) => /^Our pairing/.test(e.note)), 'study associations are labelled as ours');
ok(data.parts.length >= 5 && data.parts[0].ids.length < ids.size / 3, `the sky has meaningful parts (${data.parts.length})`);
ok(data.drop.features.length === 4 && data.drop.features.every((f) => data.images[f.image]?.credit && data.images[f.image]?.license), 'the drop: four features, each photo credited and licensed');

// ── Navigation: three places, never a fourth ──
for (const v of ['a', 'b']) {
  const p = await page(v);
  ok((await p.locator('.tabs a').count()) === 3, `${v}: three tabs`);
  ok((await p.locator('.rail nav a').count()) === 3, `${v}: three rail links`);
  ok(JSON.stringify(await visibleView(p)) === '["v-home"]', `${v}: opens on Home`);
  for (const t of ['explore', 'pulse', 'home']) {
    await p.click(`.tabs a[data-tab=${t}]`); await p.waitForTimeout(200);
    ok(JSON.stringify(await visibleView(p)) === `["v-${t}"]`, `${v}: tab ${t} shows ${t}`);
    ok((await p.getAttribute(`.tabs a[data-tab=${t}]`, 'aria-current')) === 'page', `${v}: tab ${t} is current`);
  }
  await close(p);
}

// ── The A/B variable ──
{
  const a = await page('a'), b = await page('b');
  ok((await a.locator('a[href="#wander"]').count()) === 0, 'A: no direct entrance to the Constellation');
  await go(a, 'wander');
  ok(JSON.stringify(await visibleView(a)) === '["v-home"]', 'A: #wander falls back to Home');
  ok((await b.locator('.rail a[href="#wander"]').count()) === 1, 'B: a doorway in the desktop rail');
  ok((await b.locator('#v-home a[href="#wander"]').count()) === 1, 'B: a doorway at the end of Home');
  for (const t of ['explore', 'pulse']) { await go(b, t); ok((await b.locator(`#v-${t} a[href="#wander"]`).count()) === 1, `B: a doorway at the end of ${t}`); }
  ok((await b.locator('.tabs a[href="#wander"]').count()) === 0, 'B: the doorway is not a tab');
  // Everything else identical: compare each place with the doorways and study labels removed.
  for (const t of ['home', 'explore', 'pulse']) {
    const txt = async (p) => { await go(p, t); return p.evaluate((id) => { const c = document.getElementById(id).cloneNode(true); c.querySelectorAll('[data-door], .doorway').forEach((x) => x.remove()); return c.innerHTML.replace(/\s+/g, ' '); }, `v-${t}`); };
    ok((await txt(a)) === (await txt(b)), `A and B: ${t} is identical apart from the doorway`);
  }
  await go(b, 'wander');
  ok((await b.locator('.parts details').count()) === data.parts.length, 'B: the whole sky lists every part');
  ok((await b.locator('.parts a[href^="#thread-"]').count()) === ids.size, 'B: every star is reachable from the parts');
  await b.click('.parts details:first-child summary'); await b.click('.parts details:first-child a'); await b.waitForTimeout(200);
  ok(JSON.stringify(await visibleView(b)) === '["v-thread"]', 'B: a star opens its threads');
  await go(b, 'wander');
  await b.click('#anywhere'); await b.waitForTimeout(200);
  ok(JSON.stringify(await visibleView(b)) === '["v-thread"]', 'B: start somewhere unexpected');
  await close(a); await close(b);
}

// ── Threads: not on everything; follow, then return exactly ──
{
  const p = await page('a');
  ok((await p.locator('#v-home .hint').count()) === 2, 'Home: threads on two of four features only');
  await go(p, 'explore');
  ok((await p.locator('#v-explore .hint').count()) === 4, 'Explore: threads on four of six exhibits');
  ok((await p.locator('#room-numbers .hint, #room-ghana .hint').count()) === 0, 'Explore: the numbers and poster rooms stand alone');
  for (const [id, has] of [['evo', true], ['records', true], ['artwalk', true], ['boats', false], ['geminids', false]]) {
    await go(p, `i-${id}`);
    ok((await p.locator('#sheet .hint').count()) === (has ? 1 : 0), `Pulse: ${id} ${has ? 'has' : 'has no'} thread`);
  }
  await p.keyboard.press('Escape'); await go(p, 'home');
  const hint = p.locator('#v-home .hint').nth(1);
  await hint.scrollIntoViewIfNeeded(); await p.evaluate(() => window.scrollBy(0, -120));
  const y = await p.evaluate(() => window.scrollY);
  await hint.click(); await p.waitForTimeout(250);
  ok(JSON.stringify(await visibleView(p)) === '["v-thread"]', 'a thread opens the Constellation');
  ok((await p.locator('#v-thread h1').textContent()) === 'Champion Sound', 'the thread starts at the item');
  ok((await p.evaluate(() => document.activeElement?.tagName)) === 'H1', 'focus moves to the star');
  ok((await p.locator('.paths li em').allTextContents()).every((t) => t === 'Documented' || t === 'Our association'), 'paths say whether each link is documented or ours');
  ok((await p.locator('.paths li em', { hasText: 'Documented' }).count()) >= 2 && (await p.locator('.paths li em', { hasText: 'Our association' }).count()) >= 1, 'both kinds of thread appear');
  ok((await p.getAttribute('.tabs a[data-tab=home]', 'aria-current')) === 'page', 'the Constellation stays in the place you came from');
  await p.click('.paths li:first-child a'); await p.waitForTimeout(200);
  ok((await p.locator('.trail li').count()) === 2, 'your path is remembered while wandering');
  await p.click('.paths li a:has-text("Champion Sound")').catch(() => {}); await p.waitForTimeout(150);
  await p.click('[data-return]'); await p.waitForTimeout(300);
  ok(JSON.stringify(await visibleView(p)) === '["v-home"]', 'back returns to Home');
  ok(Math.abs((await p.evaluate(() => window.scrollY)) - y) < 6, 'back restores the exact scroll position');
  ok(await p.evaluate(() => document.activeElement?.classList.contains('hint')), 'back restores focus to the thread you followed');
  // Find it in a place
  await go(p, 'thread-explore-detroit');
  await p.click('#v-thread .home'); await p.waitForTimeout(500);
  ok(JSON.stringify(await visibleView(p)) === '["v-explore"]', 'Find it in Explore opens Explore');
  ok(await p.evaluate(() => { const r = document.getElementById('ex-detroit').getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }), '…at the Detroit exhibit');
  await go(p, 'thread-pulse-evo'); await p.click('#v-thread .home'); await p.waitForTimeout(300);
  ok((await p.locator('#sheet #ps-title').textContent()) === 'EVO Japan, Tokyo', 'Find it in Pulse opens the flyer');
  await go(p, 'thread-japanese-game-centers'); await p.click('#v-thread .home'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => { const r = document.getElementById('f-japanese-game-centers').getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }), 'Find it in Home scrolls to the feature');
  await close(p);
}

// ── Each place keeps its own position; sound never follows you ──
{
  const p = await page('a');
  await p.evaluate(() => window.scrollTo(0, 900)); await p.waitForTimeout(100);
  await p.click('.tabs a[data-tab=explore]'); await p.waitForTimeout(150);
  await p.evaluate(() => document.getElementById('ex-detroit').scrollIntoView()); await p.waitForTimeout(150);
  await p.click('#seq-play'); await p.waitForTimeout(250);
  ok((await p.getAttribute('#seq-play', 'aria-pressed')) === 'true', 'the drum machine plays on a tap');
  const ey = await p.evaluate(() => window.scrollY);
  await p.click('.tabs a[data-tab=home]'); await p.waitForTimeout(200);
  ok((await p.getAttribute('#seq-play', 'aria-pressed')) === 'false', 'leaving Explore stops its sound');
  ok(Math.abs((await p.evaluate(() => window.scrollY)) - 900) < 6, 'Home keeps its scroll position');
  await p.click('.tabs a[data-tab=explore]'); await p.waitForTimeout(200);
  ok(Math.abs((await p.evaluate(() => window.scrollY)) - ey) < 6, 'Explore keeps its scroll position');
  const st = p.locator('#ex-detroit [data-story=detroit]'); await st.scrollIntoViewIfNeeded(); const sy = await p.evaluate(() => window.scrollY);
  await st.click(); await p.waitForTimeout(250);
  const openedAt = await p.evaluate(() => window.EXPLORE.savedY()); // Playwright may scroll the link before clicking
  ok(Math.abs(openedAt - sy) < 600, 'the story was opened from the Detroit exhibit');
  ok((await p.locator('#story-wrap h1').textContent()).startsWith('Three friends'), 'Explore stories still open');
  await p.click('#story-wrap .back.bottom'); await p.waitForTimeout(300);
  { const ay = await p.evaluate(() => window.scrollY); ok(Math.abs(ay - openedAt) < 6, `a story returns to its exact position (${openedAt} → ${ay})`); }
  await p.click('.tabs a[data-tab=pulse]'); await p.waitForTimeout(200);
  await p.click('.flyer[data-open=boats]'); await p.waitForTimeout(250);
  ok((await p.locator('#sheet').count()) === 1, 'a Pulse flyer opens its details');
  await p.keyboard.press('Escape'); await p.waitForTimeout(250);
  ok((await p.locator('#sheet').count()) === 0 && (await p.evaluate(() => document.activeElement?.dataset?.open)) === 'boats', 'Escape closes it and returns focus');
  await p.click('#v-pulse summary'); await p.click('.chip[data-tag=free]'); await p.waitForTimeout(100);
  ok((await p.locator('#v-pulse .flyer.dim').count()) > 0 && (await p.locator('#tune-note').isVisible()), 'Narrow it down still dims, never hides');
  // Home's glimpses lead into the other places
  await p.click('.tabs a[data-tab=home]'); await p.click('.glimpse.gallery'); await p.waitForTimeout(500);
  ok(JSON.stringify(await visibleView(p)) === '["v-explore"]' && await p.evaluate(() => document.getElementById('room-numbers').getBoundingClientRect().top < innerHeight), 'the Explore glimpse opens at the radio');
  await p.click('.tabs a[data-tab=home]'); await p.click('.glimpse.board'); await p.waitForTimeout(300);
  ok((await p.locator('#sheet #ps-title').textContent()) === 'Boats in lights on the bay', 'the Pulse glimpse opens the flyer');
  await close(p);
}

// ── The living cover: one collection, a different emphasis each day ──
{
  const p = await page('a');
  await p.click('#about-open');
  for (const [d, title] of [[1, 'Champion Sound'], [2, 'Insert coin, find community'], [4, 'Nujabes and the Samurai Champloo Thread'], [5, 'Evo Moment #37']]) {
    await p.click(`[data-day="${d}"]`); await p.waitForTimeout(100);
    ok((await p.locator('#h-cover').textContent()) === title, `the cover on day ${d} is ${title}`);
    ok((await p.locator('#v-home .feat').count()) === 3, `day ${d}: the other three stay in the drop`);
  }
  for (const d of [3, 6, 0]) { await p.click(`[data-day="${d}"]`); await p.waitForTimeout(100); ok((await p.locator('#v-home .contact a').count()) === 4, `day ${d}: the whole drop at once`); }
  await close(p);
}

// ── Layout and accessibility at every width ──
const contrast = (a, b) => { const L = (h) => { const [r, g, bb] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * bb; }; const [x, y] = [L(a), L(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
for (const [fg, bg, what] of [['#C9B9E5', '#19132E', 'Home muted text'], ['#F4C632', '#19132E', 'handwritten notes'], ['#19132E', '#F4C632', 'verb stamps'], ['#4f466e', '#FAF7FF', 'photo captions'], ['#C9B9E5', '#0b0916', 'sky muted text'], ['#C39AFF', '#0b0916', 'sky stamps'], ['#4f466e', '#FAF7FF', 'thread on a flyer sheet'], ['#C9B9E5', '#100D20', 'tabs and ribbon'], ['#ddd0f2', '#17122c', 'thread notes'], ['#17121f', '#83E3F1', 'Pulse glimpse']]) ok(contrast(fg, bg) >= 4.5, `contrast ${what} ${contrast(fg, bg).toFixed(2)} ≥ 4.5`);
for (const [v, w, h] of [['a', 360, 740], ['b', 390, 844], ['b', 768, 1024], ['b', 1280, 800]]) {
  const p = await page(v, w, h);
  for (const t of ['home', 'explore', 'pulse', 'thread-evo-moment-37', ...(v === 'b' ? ['wander'] : [])]) {
    await go(p, t);
    ok((await p.evaluate(() => document.documentElement.scrollWidth)) <= w, `${v} ${w}px ${t}: no sideways scroll`);
    ok((await p.evaluate(() => [...document.querySelectorAll('.view:not([hidden]) h1')].length)) === 1, `${v} ${w}px ${t}: one h1`);
    const small = await p.evaluate(() => [...document.querySelectorAll('.view:not([hidden]) :is(.go,.hint,.doorway,.back,.paths a,.parts a,.parts summary,.more summary,.card .acts a,.glimpse,.start button), .tabs a, #about-open')].filter((e) => e.offsetParent && e.getBoundingClientRect().height < 44).map((e) => e.className || e.textContent.slice(0, 20)));
    ok(!small.length, `${v} ${w}px ${t}: targets ≥ 44px (${small.join(', ')})`);
    const unnamed = await p.evaluate(() => [...document.querySelectorAll('.view:not([hidden]) a:not([tabindex="-1"]), .view:not([hidden]) button, .tabs a')].filter((e) => e.offsetParent && !(e.getAttribute('aria-label') || e.textContent.trim())).length);
    ok(!unnamed, `${v} ${w}px ${t}: every control has a name`);
  }
  ok(await p.evaluate(() => [...document.querySelectorAll('img')].every((i) => i.alt)), `${v} ${w}px: every photo has alt text`);
  await close(p);
}
{ // keyboard: skip link and tabs; reduced motion
  const p = await page('a', 390, 844, '', { reduced: true });
  await p.keyboard.press('Tab');
  ok((await p.evaluate(() => document.activeElement?.className)) === 'skip', 'the first Tab reaches the skip link');
  await p.focus('.tabs a[data-tab=pulse]'); await p.keyboard.press('Enter'); await p.waitForTimeout(250);
  ok(JSON.stringify(await visibleView(p)) === '["v-pulse"]', 'tabs work from the keyboard');
  ok((await p.evaluate(() => getComputedStyle(document.querySelector('#v-pulse .sweep')).animationName)) === 'none', 'reduced motion stops the radar sweep');
  await close(p);
}

// ── Evidence ──
const shot = async (v, w, h, hash, name, full = false, prep) => { const p = await page(v, w, h, hash); if (prep) await prep(p); await p.waitForTimeout(300); await p.screenshot({ path: join(ev, `${name}.jpg`), quality: 72, fullPage: full }); await p.context().close(); };
await shot('a', 390, 844, '', 'home-390');
await shot('a', 1280, 800, '', 'home-1280');
await shot('a', 390, 844, '', 'home-390-drop', false, (p) => p.evaluate(() => document.getElementById('f-jaylib-champion-sound').scrollIntoView()));
await shot('a', 390, 844, '', 'home-390-meanwhile', false, (p) => p.evaluate(() => document.querySelector('#v-home .meanwhile').scrollIntoView()));
await shot('b', 390, 844, '', 'home-390-b-end', false, (p) => p.evaluate(() => window.scrollTo(0, document.body.scrollHeight)));
await shot('a', 390, 844, 'explore', 'explore-390');
await shot('a', 390, 844, 'pulse', 'pulse-390');
await shot('a', 390, 844, 'i-evo', 'pulse-sheet-thread-390', false, (p) => p.evaluate(() => document.querySelector('#sheet .hint').scrollIntoView({ block: 'center' })));
await shot('a', 390, 844, 'thread-jaylib-champion-sound', 'thread-390');
await shot('a', 1280, 800, 'thread-evo-moment-37', 'thread-1280');
await shot('b', 390, 844, 'wander', 'wander-390');
await shot('b', 1280, 800, 'wander', 'wander-1280');
await shot('a', 390, 844, '', 'about-390', false, (p) => p.click('#about-open'));
await browser.close();
console.log(`\n${pass} checks passed, ${fails.length} failed.`);
process.exit(fails.length ? 1 : 0);
