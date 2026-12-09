// Creative Study 08: interaction checks and screenshots, using the Playwright already installed for
// the repo's browser tests (no new dependency).
//
//   node studies/creative-study-08/build.mjs <dir> && node studies/creative-study-08/verify.mjs <dir>
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const dir = resolve(process.argv[2] ?? 'dist');
const ev = join(dir, 'evidence');
mkdirSync(ev, { recursive: true });
const url = `file://${join(dir, 'explore-exhibition.html')}`;
let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? '✓' : '✗'} ${msg}`); if (!ok) failed++; };
const STORIES = ['numbers', 'ghana', 'nhk', 'detroit', 'superstudio', 'chess'];

const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
for (const [w, h] of [[360, 760], [390, 844], [768, 1024], [1280, 820]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, hasTouch: w < 900 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  // Count audio contexts, to prove nothing makes sound before a tap.
  await page.addInitScript(() => { const C = window.AudioContext; window.__ctx = 0; window.AudioContext = class extends C { constructor(...a) { super(...a); window.__ctx++; } }; });
  await page.goto(url);
  await page.waitForSelector('#hall');
  const over = () => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  const px = `${w}px:`;
  check((await over()) === 0, `${px} no sideways scroll`);
  await page.waitForTimeout(400);
  check((await page.evaluate(() => window.__ctx)) === 0, `${px} no sound before a tap (no audio context created on load)`);
  if (w === 390 || w === 1280) { await page.screenshot({ path: join(ev, `exhibition-${w}.png`) }); await page.screenshot({ path: join(ev, `exhibition-${w}-full.png`), fullPage: true }); }

  // Touch targets: every control in the exhibition is at least 44px tall (sequencer steps at least 30px on desktop, 36px on phones)
  const small = await page.$$eval('#hall button, #hall a.story-link, #hall input', (els) => els.filter((e) => { const r = e.getBoundingClientRect(); const min = e.classList.contains('step') ? (innerWidth < 760 ? 36 : 30) : 44; return r.height && r.height < min; }).map((e) => e.className || e.id || e.tagName));
  check(small.length === 0, `${px} comfortable touch targets${small.length ? ' (small: ' + small.join(', ') + ')' : ''}`);

  // Rooms plan
  await page.click('#plan-open');
  check((await page.locator('#plan [data-go]').count()) === 5, `${px} the rooms list names five rooms`);
  await page.locator('#plan [data-go="chess"]').click();
  await page.waitForTimeout(900);
  check(await page.evaluate(() => { const r = document.getElementById('room-chess').getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0 && !document.getElementById('plan'); }), `${px} a room in the list brings you to it and closes the list`);
  await page.click('#plan-open'); await page.keyboard.press('Escape');
  check(!(await page.$('#plan')), `${px} Escape closes the rooms list`);

  // Numbers: radio and pad
  await page.locator('#radio-power').scrollIntoViewIfNeeded();
  await page.click('#radio-power');
  check((await page.getAttribute('#radio-power', 'aria-pressed')) === 'true', `${px} numbers: the radio turns on with a tap`);
  await page.waitForTimeout(1200);
  check(/·/.test(await page.textContent('#readout')), `${px} numbers: off the station, only static`);
  await page.$eval('#tune', (el) => { el.value = '6.84'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForTimeout(3200);
  check(/\d{3,}/.test((await page.textContent('#readout')).replace(/\s/g, '')), `${px} numbers: tuned to the station, digits arrive`);
  check(await page.evaluate(() => document.getElementById('radio').classList.contains('live')), `${px} numbers: the dial lights when tuned`);
  await page.click('#radio-power');
  check((await page.getAttribute('#radio-power', 'aria-pressed')) === 'false', `${px} numbers: the radio turns off`);
  check(await page.isDisabled('#pad-read'), `${px} numbers: reading waits for the subtraction`);
  await page.click('#pad-sub'); await page.click('#pad-read');
  check((await page.textContent('#pad-msg')) === 'TUNE IN TOMORROW', `${px} numbers: subtracting the pad reveals the message`);
  const decoded = await page.evaluate(() => [...document.querySelectorAll('#pad-res span')].map((s) => s.textContent).join(''));
  check(/^(\d\d)+$/.test(decoded) && decoded.slice(0, 28).match(/../g).map((d) => String.fromCharCode(64 + +d)).join('') === 'TUNEINTOMORROW', `${px} numbers: the subtraction is arithmetically right`);

  // Poster: details
  check(await page.isHidden('.spot.back'), `${px} poster: "Step back" appears only after zooming`);
  for (const id of ['letters', 'creature', 'sack']) {
    await page.locator(`[data-spot="${id}"]`).click();
    const t = await page.$eval('#zoom', (el) => el.style.transform);
    check(/scale\(/.test(t) && (await page.textContent('#detail')).length > 40, `${px} poster: "${id}" zooms in with a caption`);
  }
  await page.locator('.spot.back').click();
  check((await page.$eval('#zoom', (el) => el.style.transform)) === '' && await page.isHidden('.spot.back'), `${px} poster: step back returns to the whole poster`);

  // Oscillators
  const d0 = await page.getAttribute('#scope-path', 'd');
  await page.locator('#osc-play').scrollIntoViewIfNeeded();
  await page.click('#osc-play');
  check((await page.getAttribute('#osc-play', 'aria-pressed')) === 'true', `${px} oscillators: play`);
  await page.click('#ring');
  check((await page.getAttribute('#scope-path', 'd')) !== d0, `${px} oscillators: the ring modulator changes the waveform`);
  await page.$eval('#osc-a', (el) => { el.value = '440'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  check((await page.textContent('#osc-a-out')) === '440 Hz', `${px} oscillators: the first oscillator retunes`);
  // Sequencer: starting it stops the oscillators (one sound at a time)
  const step = page.locator('.step[data-row="clap"][data-i="7"]');
  const before = await step.getAttribute('aria-pressed');
  await step.click();
  check((await step.getAttribute('aria-pressed')) !== before, `${px} sequencer: a step toggles`);
  await page.click('#seq-play');
  await page.waitForTimeout(900);
  check((await page.locator('.step.now').count()) === 3, `${px} sequencer: the playhead moves through the steps`);
  check((await page.getAttribute('#osc-play', 'aria-pressed')) === 'false', `${px} sequencer: starting it stops the oscillators`);
  await page.click('#seq-play');
  check((await page.locator('.step.now').count()) === 0, `${px} sequencer: stops`);

  // Monolith
  const m0 = await page.$eval('#mono', (el) => el.innerHTML.length);
  await page.$eval('#extend', (el) => { el.value = '100'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  check((await page.$eval('#mono', (el) => el.innerHTML.length)) > m0 && (await page.textContent('#extend-out')) === 'past the horizon', `${px} monolith: it reaches further`);
  await page.locator('[data-scene="city"]').click();
  check((await page.getAttribute('[data-scene="city"]', 'aria-pressed')) === 'true', `${px} monolith: the landscape changes`);

  // Chess moments
  const titles = [];
  for (let i = 0; i < 5; i++) { await page.locator(`[data-m="${i}"]`).click(); titles.push(await page.textContent('#m-title')); }
  check(new Set(titles).size === 5 && (await page.textContent('.score')).includes('12½'), `${px} chess: five moments, ending at 12½ to 8½`);

  // Stories and return
  for (const id of STORIES) {
    const link = page.locator(`[data-story="${id}"]`);
    await link.scrollIntoViewIfNeeded();
    const y = await page.evaluate(() => window.scrollY);
    await link.click();
    await page.waitForSelector('#s-title');
    const s = await page.evaluate(() => ({ hash: location.hash, focus: document.activeElement?.id, links: [...document.querySelectorAll('.s-end a')].map((a) => [a.getAttribute('href'), a.target, a.rel]) }));
    check(s.hash === `#story-${id}` && s.focus === 's-title' && s.links.length >= 3 && s.links.every(([h, t, r]) => h.startsWith('https://') && t === '_blank' && r.includes('noopener')), `${px} story ${id}: opens with sources and further reading`);
    check((await over()) === 0, `${px} story ${id}: no sideways scroll`);
    if (id === 'numbers' && (w === 390 || w === 1280)) await page.screenshot({ path: join(ev, `story-${w}-full.png`), fullPage: true });
    if (id === 'ghana') await page.goBack(); else await page.locator('[data-back]').first().click();
    await page.waitForSelector('#hall:not([hidden])', { state: 'attached' });
    await page.waitForFunction(() => !document.getElementById('hall-wrap').hidden);
    const back = await page.evaluate(() => ({ y: window.scrollY, focus: document.activeElement?.dataset?.story }));
    check(Math.abs(back.y - y) <= 2 && back.focus === id, `${px} story ${id}: ${id === 'ghana' ? 'the browser back button' : 'back'} returns to the same place (${back.y}/${y}) and focus`);
  }
  // Opening a story stops sound
  await page.locator('#radio-power').scrollIntoViewIfNeeded(); await page.click('#radio-power');
  await page.locator('[data-story="numbers"]').click(); await page.waitForSelector('#s-title'); await page.locator('[data-back]').first().click();
  await page.waitForFunction(() => !document.getElementById('hall-wrap').hidden);
  check((await page.getAttribute('#radio-power', 'aria-pressed')) === 'false', `${px} sound stops when a story opens`);
  // Leaving a room stops its sound
  await page.locator('#radio-power').scrollIntoViewIfNeeded(); await page.click('#radio-power');
  await page.locator('#h-exit').scrollIntoViewIfNeeded(); await page.waitForTimeout(500);
  check((await page.getAttribute('#radio-power', 'aria-pressed')) === 'false', `${px} sound stops when you leave its room`);
  // External links
  const ext = await page.$$eval('#hall a[href^="http"]', (as) => as.map((a) => [a.href, a.target, a.rel]));
  check(ext.length === 11 && ext.every(([h, t, r]) => h.startsWith('https://') && t === '_blank' && r.includes('noopener')), `${px} ${ext.length} external links, all https, new tab`);
  check(errors.length === 0, `${px} no script or console errors${errors.length ? ' ' + errors.join(' | ') : ''}`);
  await page.close();
}
await browser.close();
console.log(failed ? `\n${failed} check(s) failed` : '\nall checks passed');
process.exit(failed ? 1 : 0);
