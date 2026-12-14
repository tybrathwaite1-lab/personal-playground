// Creative Study 12: checks the built preview in a real browser and writes the evidence screenshots.
//
//   node studies/creative-study-12/verify.mjs <built study-12.html> [evidence-dir]
//
// Uses the repository's own Playwright. Exits non-zero if any check fails.
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { mkdirSync } from 'node:fs';

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, '..', '..');
const { chromium } = createRequire(join(repo, 'package.json'))('playwright');
const file = resolve(process.argv[2] ?? join(here, 'dist', 'study-12.html'));
const shots = process.argv[3] ? resolve(process.argv[3]) : null;
if (shots) mkdirSync(shots, { recursive: true });
const URL0 = pathToFileURL(file).href;
const KEY = 'pp-preview-living:v1';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL', m); } };

const browser = await chromium.launch();
async function page(w = 390, h = 844, opts = {}){
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, ...opts });
  const p = await ctx.newPage();
  p.errors = [];
  p.on('pageerror', (e) => p.errors.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error') p.errors.push(m.text()); });
  return p;
}
const go = async (p, hash, date) => { await p.goto(URL0 + hash); if (date) await setDate(p, date); await p.waitForTimeout(700); };
const setDate = (p, d) => p.evaluate((d) => window.MEM.setDate(d), d);
const shot = async (p, name, full = false) => { if (shots) await p.screenshot({ path: join(shots, name + '.jpg'), type: 'jpeg', quality: 72, fullPage: full }); };
const overflow = (p) => p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

// ── Every place at every width: no errors, no sideways scrolling ──
for (const w of [360, 390, 430, 768, 1280, 1440]) {
  const p = await page(w, w < 760 ? 844 : 900);
  for (const h of ['#home', '#explore', '#pulse', '#sky', '#star-ma']) {
    await go(p, h, '2026-12-14');
    ok((await overflow(p)) <= 0, `${h} overflows sideways at ${w}px`);
  }
  await go(p, '#home', '2026-12-14'); await shot(p, `home-${w}`);
  await go(p, '#sky', '2026-12-14'); await shot(p, `sky-first-${w}`);
  ok(!p.errors.length, `errors at ${w}px: ${p.errors.join(' | ')}`);
  await p.context().close();
}

// ── Home: the edition is chosen by date; covers, reader, shelf ──
{
  const p = await page(390, 844);
  await go(p, '#home', '2026-12-14');
  ok(/Worlds Drawn by Hand/.test(await p.textContent('#h-home')), 'No. 05 is this week on 14 December');
  ok((await p.$$('#v-home .cv a.room')).length === 6, 'the cover has six rooms');
  ok(/apricot sunset/.test(await p.getAttribute('#v-home .cv', 'aria-label')), 'No. 05 cover is the block at apricot sunset');
  for (const v of ['Turntable', 'Nujabes', 'Madlib', 'Street Fighter', 'vinyl']) ok(!(await p.textContent('#v-home .ed-grid')).includes(v), `this week's edition avoids ${v}`);
  ok((await p.$$('#v-home .shelf li')).length >= 3, 'earlier editions are on the shelf');
  ok(/18 December/.test(await p.textContent('#v-home .next')), 'the next edition date is shown');
  await p.click('#v-home .cv a.room >> nth=0');
  await p.waitForTimeout(400);
  ok(await p.isVisible('#reader'), 'a window opens its piece');
  ok((await p.evaluate(() => document.activeElement.id)) === 'r-title', 'the reader takes focus');
  await shot(p, 'home-reader-390');
  await p.keyboard.press('Escape'); await p.waitForTimeout(400);
  ok(!(await p.$('#reader')), 'Escape closes the reader');
  ok(await p.evaluate(() => !!document.querySelector('#v-home .cv a.room.lit')), 'an opened window stays lit');
  await setDate(p, '2026-12-18'); await p.waitForTimeout(300);
  ok(/The Lost Internet/.test(await p.textContent('#h-home')), 'No. 06 takes over on 18 December, by itself');
  ok(/after midnight/.test(await p.getAttribute('#v-home .cv', 'aria-label')), 'No. 06 cover is the block after midnight');
  await shot(p, 'home-next-week-390');
  await p.click('#v-home .shelf a >> nth=0'); await p.waitForTimeout(400);
  ok(/From the shelf/.test(await p.textContent('#v-home .stamp')), 'an earlier edition opens from the shelf');
  ok(await p.isVisible('#v-home .to-now'), 'there is a way back to this week');
  ok(!p.errors.length, 'home errors: ' + p.errors.join(' | '));
  await p.context().close();
}

// ── The sky: date-driven stars, memory, camera, list ──
{
  const p = await page(1280, 860);
  await go(p, '#sky', '2026-12-14');
  const a = await p.evaluate(() => window.SKY.live());
  ok(!(await p.$('[data-id="geocities-afterlife"]')), 'next week\'s pieces are not in the sky yet');
  await setDate(p, '2026-12-18'); await p.waitForTimeout(300);
  const b2 = await p.evaluate(() => window.SKY.live());
  ok(b2.stars > a.stars && !!(await p.$('[data-id="geocities-afterlife"]')), 'the sky grows when an edition goes live');
  await setDate(p, '2026-12-14'); await p.waitForTimeout(300);
  ok(!(await p.evaluate((k) => localStorage.getItem(k), KEY)), 'nothing stored before a visit');
  ok(await p.isVisible('#welcome'), 'first visit: one short welcome');
  ok((await p.$$('#edges path.walked')).length === 0, 'first visit: no gold paths');
  ok((await p.$$eval('#auroras image', (els) => els.filter((e) => +e.getAttribute('opacity') > 0).length)) === 0, 'first visit: no auroras');
  await shot(p, 'sky-first-visit-1280');
  // camera
  const c0 = await p.evaluate(() => window.SKY.camera());
  await p.mouse.move(640, 450); await p.mouse.wheel(0, -400); await p.waitForTimeout(200);
  const c1 = await p.evaluate(() => window.SKY.camera());
  ok(c1.k > c0.k, 'scroll zooms in');
  await p.mouse.move(640, 450); await p.mouse.down(); await p.mouse.move(520, 380, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(150);
  const c2 = await p.evaluate(() => window.SKY.camera());
  ok(Math.abs(c2.x - c1.x) > 5, 'dragging pans');
  ok(!/#star-/.test(await p.evaluate(() => location.hash)), 'a drag does not open a star');
  await p.focus('#stage'); await p.keyboard.press('0'); await p.waitForTimeout(800);
  const c3 = await p.evaluate(() => window.SKY.camera());
  ok(Math.abs(c3.k - c3.fitK) < 0.01, '0 shows the whole sky');
  await p.keyboard.press('+'); await p.waitForTimeout(100);
  ok((await p.evaluate(() => window.SKY.camera().k)) > c3.k, '+ zooms in');
  await p.keyboard.press('ArrowRight'); await p.waitForTimeout(100);
  ok((await p.evaluate(() => window.SKY.camera().x)) > c3.x, 'arrow keys pan');
  // walk: star → path → star
  await p.evaluate(() => { location.hash = '#star-japanese-game-centers'; }); await p.waitForTimeout(1200);
  ok(await p.isVisible('#panel'), 'a star opens its panel');
  ok((await p.$$('#labels text.t0')).length === 1, 'the current star is labelled first');
  const first = await p.getAttribute('#panel .p-paths a >> nth=0', 'href');
  await p.click('#panel .p-paths a >> nth=0'); await p.waitForTimeout(1400);
  ok((await p.evaluate(() => location.hash)) === first, 'following a path moves to the next star');
  const k = ['japanese-game-centers', first.slice(6)].sort().join('>');
  ok(await p.evaluate((k) => document.querySelector(`#edges path[data-e="${k}"]`).classList.contains('walked'), k), 'the walked path turns gold');
  ok((await p.$$('#edges path.walked')).length === 1, 'only the walked path is gold');
  const stored = JSON.parse(await p.evaluate((k) => localStorage.getItem(k), KEY));
  ok(stored && stored.walked[k], 'the walk is remembered in the study\'s own storage');
  ok((await p.evaluate(() => Object.keys(localStorage))).every((x) => x === KEY), 'no other storage keys are written');
  await p.reload(); await p.waitForTimeout(900);
  ok(await p.evaluate((k) => document.querySelector(`#edges path[data-e="${k}"]`).classList.contains('walked'), k), 'gold paths survive a reload');
  await shot(p, 'sky-after-a-walk-1280');
  // list alternative
  await p.click('#z-list'); await p.waitForTimeout(300);
  const live = await p.evaluate(() => window.SKY.live().stars);
  ok((await p.$$('#list-body a')).length === live, 'the list has every star in the sky');
  await p.fill('#find', 'dreamcast'); await p.waitForTimeout(150);
  ok((await p.$$('#list-body a')).length >= 1 && (await p.$$('#list-body a')).length < 6, 'Find a star narrows the list');
  await shot(p, 'sky-list-1280');
  await p.click('#list-close');
  // simulated histories never touch storage
  const before = await p.evaluate((k) => localStorage.getItem(k), KEY);
  for (const [s, name] of [['early', 'early'], ['established', 'established'], ['long', 'long-term']]) {
    await p.evaluate(() => { location.hash = '#sky'; });
    await p.click('#tools-open'); await p.click(`[data-sim="${s}"]`); await p.click('#tools-open'); await p.waitForTimeout(1400);
    await shot(p, `sky-${name}-1280`);
  }
  const lit = await p.$$eval('#auroras image', (els) => els.filter((e) => +e.getAttribute('opacity') > 0).length);
  ok(lit >= 3, 'long-term history: regional auroras appear');
  ok((await p.$$('#edges path.walked')).length > 10, 'long-term history: many gold paths');
  ok((await p.$$('#edges path:not(.walked)')).length > 20, 'long-term history: plenty left unwalked');
  await p.evaluate(() => { location.hash = '#star-dreamcast'; }); await p.waitForTimeout(1500);
  if (await p.$('#collect')) { await p.click('#collect .c-mark'); await p.keyboard.press('Escape'); }
  ok((await p.evaluate((k) => localStorage.getItem(k), KEY)) === before, 'simulated histories are never written to storage');
  await p.click('#tools-open'); await p.click('[data-sim=""]'); await p.click('#tools-open');
  ok(!p.errors.length, 'sky errors: ' + p.errors.join(' | '));
  await p.context().close();
}

// ── Collectibles: treatment C, three ways in ──
for (const [w, h] of [[390, 844], [1280, 860]]) {
  const p = await page(w, h);
  await p.addInitScript(() => { const C = window.AudioContext; window.__audio = 0; window.AudioContext = function(...a){ window.__audio++; return new C(...a); }; });
  for (const id of ['dreamcast', 'ma', 'bioluminescence']) {
    await go(p, '#star-' + id, '2026-12-14'); await p.waitForTimeout(1300);
    ok(await p.isVisible('#collect .c-card'), `${id} opens as a card`);
    for (const sel of ['.c-kick', '.c-act', '.c-rows a', '.c-mark', '#c-title']) ok(!!(await p.$('#collect ' + sel)), `${id} card has ${sel}`);
    ok((await p.evaluate(() => document.activeElement.id)) === 'c-title', `${id} card takes focus`);
    await shot(p, `card-${id}-${w}`);
    if (id === 'ma') {
      ok((await p.evaluate(() => window.__audio)) === 0, 'Ma makes no sound until asked');
      await p.click('#collect .c-act'); await p.waitForTimeout(150);
      ok((await p.evaluate(() => window.__audio)) === 1, 'Hear the pause plays the interval');
      ok((await p.getAttribute('#collect .c-act', 'aria-pressed')) === 'true', 'the sound can be stopped');
      await p.click('#collect .c-act');
    }
    if (id === 'dreamcast') { await p.click('#collect .c-act'); await p.waitForTimeout(150); ok(/Visual Memory Unit/.test(await p.getAttribute('#c-img', 'alt') + await p.textContent('#c-cap')), 'Meet the VMU shows the memory unit'); }
    if (id === 'bioluminescence') { await p.click('#collect .c-act'); await p.waitForTimeout(600); await shot(p, `card-bioluminescence-stirred-${w}`); }
    await p.keyboard.press('Escape'); await p.waitForTimeout(200);
    ok(!(await p.$('#collect')), `${id} card closes with Escape`);
  }
  ok(!p.errors.length, 'card errors: ' + p.errors.join(' | '));
  await p.context().close();
}
// reduced motion: the water never animates on its own
{
  const p = await page(390, 844, { reducedMotion: 'reduce' });
  await go(p, '#star-bioluminescence', '2026-12-14'); await p.waitForTimeout(600);
  ok(await p.isVisible('#collect'), 'with reduced motion the card opens at once');
  await p.click('#collect .tank-hit', { position: { x: 120, y: 80 } });
  const a = await p.evaluate(() => document.querySelector('#collect canvas').toDataURL());
  await p.waitForTimeout(500);
  const b = await p.evaluate(() => document.querySelector('#collect canvas').toDataURL());
  ok(a === b, 'reduced motion: a tap lights a still ripple that does not move');
  ok(/Each tap lights the water once/.test(await p.textContent('#collect')), 'reduced motion: the card says how the water behaves');
  await shot(p, 'card-bioluminescence-reduced-motion-390');
  await p.context().close();
}

// ── Shoebox: keep from anywhere, come back to where you found it ──
{
  const p = await page(390, 844);
  await go(p, '#i-krampus', '2026-12-14');
  await p.click('#sheet .s-keep');
  await go(p, '#read-moebius', '2026-12-14');
  await p.click('#reader [data-keep]');
  await p.keyboard.press('Escape');
  await go(p, '#star-ma', '2026-12-14'); await p.waitForTimeout(1200);
  await p.click('#collect .c-mark'); await p.keyboard.press('Escape');
  ok((await p.textContent('#box-count')) === '3', 'the Shoebox counts what you kept');
  await go(p, '#pulse', '2026-12-14');
  await p.click('#box-open'); await p.waitForTimeout(300);
  ok((await p.$$('#box .polaroids li')).length === 3, 'three polaroids');
  ok(/kept .* in Pulse/.test(await p.textContent('#box')), 'each one says where it was found');
  await shot(p, 'shoebox-390');
  await p.click('#box .polaroids li:has-text("Moebius") [data-bgo]'); await p.waitForTimeout(500);
  ok((await p.evaluate(() => location.hash)) === '#read-moebius' && await p.isVisible('#reader'), 'Go back to it returns to the piece');
  await p.keyboard.press('Escape');
  await p.click('#box-open'); await p.click('#box [data-bdrop] >> nth=0'); await p.waitForTimeout(200);
  ok((await p.$$('#box .polaroids li')).length === 2, 'Take out removes it');
  ok(!(await p.$('.tabs a[href="#shoebox"]')) && (await p.$$('.tabs a')).length === 3, 'the Shoebox is not a fourth tab');
  ok(!p.errors.length, 'shoebox errors: ' + p.errors.join(' | '));
  await p.context().close();
}

// ── Pulse: a dated board that tidies itself ──
{
  const p = await page(390, 844);
  await go(p, '#pulse', '2026-12-14');
  const n = await p.$$eval('#v-pulse .flyer', (els) => els.length);
  ok(n >= 12 && n <= 18, `12–18 listings on 14 December (${n})`);
  ok(await p.isVisible('#h-tonight') && await p.isVisible('#h-weekend'), 'tonight and this weekend sections');
  ok((await p.$$('#v-pulse .plan')).length >= 2, 'strung-together evenings are offered');
  await shot(p, 'pulse-390');
  await p.click('#p-tune summary'); await p.click('[data-g="budget"][data-v="free"]'); await p.waitForTimeout(200);
  const free = await p.$$eval('#v-pulse .flyer', (els) => els.length);
  ok(free < n && free > 0, 'Free narrows the board');
  await shot(p, 'pulse-free-390');
  await p.click('#tune-reset');
  await go(p, '#i-riverwalk', '2026-12-14');
  ok(/google\.com\/maps\/dir/.test(await p.getAttribute('#sheet .s-links a >> nth=1', 'href')), 'directions link');
  await shot(p, 'pulse-sheet-390');
  await p.keyboard.press('Escape');
  await setDate(p, '2026-12-26'); await p.waitForTimeout(300);
  ok(!(await p.$('[data-open="krampus"]')), 'Krampus has left the board by 26 December');
  ok(/already ha/.test(await p.textContent('#v-pulse .close-band')), 'the board says some listings have ended');
  await setDate(p, '2026-12-19'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => !!document.querySelector('#h-tonight') && /Krampus/.test(document.querySelector('#h-tonight').closest('section').textContent)), 'on 19 December Krampus is tonight');
  ok(!p.errors.length, 'pulse errors: ' + p.errors.join(' | '));
  await p.context().close();
}

// ── Explore: Study 08's rooms plus the new one ──
{
  const p = await page(1280, 860);
  await go(p, '#room-glow', '2026-12-14'); await p.waitForTimeout(800);
  ok((await p.$$('#v-explore [data-room]')).length === 6, 'six rooms, including Stir the water');
  ok(!!(await p.$('#room-glow canvas')), 'the water tank is live');
  await p.mouse.move(300, 400); const box = await p.$eval('#glow-tank', (e) => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; });
  await p.mouse.move(box[0] + 40, box[1] + box[3] / 2); await p.mouse.move(box[0] + box[2] - 40, box[1] + box[3] / 2, { steps: 20 }); await p.waitForTimeout(120);
  await shot(p, 'explore-glow-1280');
  ok(!!(await p.$('#room-glow .hint')), 'the room has a thread into the sky');
  await go(p, '#explore', '2026-12-14'); await shot(p, 'explore-1280');
  ok(!p.errors.length, 'explore errors: ' + p.errors.join(' | '));
  await p.context().close();
}

// ── Remaining evidence: each place at phone and desktop widths ──
for (const [w, h] of [[390, 844], [1280, 860]]) {
  const p = await page(w, h);
  await go(p, '#explore', '2026-12-14'); await shot(p, `explore-${w}`);
  await go(p, '#pulse', '2026-12-14'); await shot(p, `pulse-${w}`);
  await go(p, '#sky', '2026-12-14');
  await p.click('#tools-open'); await p.click('[data-sim="established"]'); await p.click('#tools-open'); await p.waitForTimeout(900);
  await shot(p, `sky-established-${w}`);
  await p.click('#box-open'); await p.waitForTimeout(400); await shot(p, `shoebox-${w}`);
  ok(!p.errors.length, `evidence errors at ${w}: ` + p.errors.join(' | '));
  await p.context().close();
}

// ── No internal labels in the visitor experience ──
{
  const p = await page(1280, 860);
  for (const h of ['#home', '#explore', '#pulse', '#sky']) {
    await go(p, h, '2026-12-14');
    const txt = await p.evaluate(() => [...document.querySelectorAll('main, .rail, .tabs')].map((e) => e.innerText).join(' '));
    ok(!/\bstudy\b|Study \d|Creative Study|Workshop|11J|11G/i.test(txt), `${h} shows no internal study labels`);
  }
  await p.context().close();
}

await browser.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
