// Creative Study 09: interaction, accessibility and layout checks with screenshots, using the
// Playwright already installed for the repo's browser tests (no new dependency).
//
//   node studies/creative-study-09/build.mjs <dir> && node studies/creative-study-09/verify.mjs <dir>
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const dir = resolve(process.argv[2] ?? 'dist');
const ev = join(dir, 'evidence');
mkdirSync(ev, { recursive: true });
const url = `file://${join(dir, 'pulse-study.html')}`;
let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? '✓' : '✗'} ${msg}`); if (!ok) failed++; };
const IDS = ['lights', 'awards', 'shuffle', 'market', 'artwalk', 'boats', 'geminids', 'gasparilla', 'evo', 'gardens', 'records'];

// WCAG contrast of every visible text element against its nearest opaque background.
const CONTRAST = () => {
  const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const rgb = (s) => (s.match(/[\d.]+/g) || []).map(Number);
  const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const s = getComputedStyle(e); const c = rgb(s.backgroundColor); if (c.length >= 3 && (c[3] === undefined || c[3] > 0.9)) return c.slice(0, 3); } return [19, 15, 31]; };
  const bad = [];
  document.querySelectorAll('body *').forEach((el) => {
    if (!el.childNodes.length || ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return;
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) return;
    const s = getComputedStyle(el); if (s.visibility === 'hidden' || +s.opacity < 0.5 || el.closest('.dim')) return;
    const fg = rgb(s.color).slice(0, 3), bg = bgOf(el);
    const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x); const ratio = (a + 0.05) / (b + 0.05);
    const large = parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.66 && +s.fontWeight >= 700);
    if (ratio < (large ? 3 : 4.5)) bad.push(`${el.tagName.toLowerCase()}.${el.className} ${ratio.toFixed(2)}`);
  });
  return bad;
};

const browser = await chromium.launch();
for (const [w, h] of [[360, 760], [390, 844], [768, 1024], [1280, 820]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, hasTouch: w < 900 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(url);
  await page.waitForSelector('#board');
  const px = `${w}px:`;
  const over = () => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  check((await over()) === 0, `${px} no sideways scroll`);
  // Immediate encounter: something worth doing is visible in the first screen, with no questions asked
  check(await page.evaluate(() => { const r = document.querySelector('.radar').getBoundingClientRect(); return r.top < innerHeight; }), `${px} possibilities are visible on the first screen`);
  check(await page.evaluate(() => document.querySelector('#tune').open === false), `${px} the optional refinement starts closed`);
  if (w === 390 || w === 1280) { await page.screenshot({ path: join(ev, `pulse-${w}.png`) }); await page.screenshot({ path: join(ev, `pulse-${w}-full.png`), fullPage: true }); }

  const small = await page.$$eval('button, a, summary', (els) => els.filter((e) => { const r = e.getBoundingClientRect(); return r.height && (r.height < 44 || (r.width < 44 && !e.closest('.s-src'))) && !e.closest('.s-src') && !e.closest('.close-band'); }).map((e) => e.className || e.tagName));
  check(small.length === 0, `${px} touch targets at least 44 px${small.length ? ' (' + small.join(', ') + ')' : ''}`);
  const lowContrast = await page.evaluate(CONTRAST);
  check(lowContrast.length === 0, `${px} text contrast meets WCAG AA on the board${lowContrast.length ? ' (' + lowContrast.slice(0, 6).join('; ') + ')' : ''}`);
  check((await page.$$eval('.blip', (b) => b.length)) === 11, `${px} the radar shows all eleven possibilities`);

  // Every invitation opens, shows details and sources, and returns to the same place
  for (const id of IDS) {
    const f = page.locator(`.flyer[data-open="${id}"]`).first();
    await f.scrollIntoViewIfNeeded();
    const y = await page.evaluate(() => window.scrollY);
    await f.click();
    await page.waitForSelector('#sheet');
    const s = await page.evaluate(() => ({ hash: location.hash, focus: document.activeElement?.id, rows: document.querySelectorAll('#sheet dt').length, src: [...document.querySelectorAll('#sheet a')].map((a) => [a.getAttribute('href'), a.target, a.rel]) }));
    check(s.hash === `#i-${id}` && s.focus === 's-title' && s.rows >= 3 && s.src.length >= 1 && s.src.every(([u, t, r]) => u.startsWith('https://') && t === '_blank' && r.includes('noopener')), `${px} ${id}: opens with details, sources and https links`);
    if (id === 'boats') { check((await page.evaluate(CONTRAST)).length === 0, `${px} details: text contrast meets WCAG AA`); if (w === 390 || w === 1280) await page.screenshot({ path: join(ev, `details-${w}.png`) }); }
    if (id === 'lights') await page.keyboard.press('Escape');
    else if (id === 'evo') await page.goBack();
    else await page.locator('[data-close]').click();
    await page.waitForFunction(() => !document.getElementById('sheet'));
    const back = await page.evaluate(() => ({ y: window.scrollY, focus: document.activeElement?.dataset?.open }));
    check(Math.abs(back.y - y) <= 2 && back.focus === id, `${px} ${id}: ${id === 'lights' ? 'Escape' : id === 'evo' ? 'the browser back button' : 'Close'} returns to the same place (${back.y}/${y}) with focus`);
  }
  // Radar dots open their invitations
  await page.locator('.blip[data-open="evo"]').scrollIntoViewIfNeeded();
  await page.locator('.blip[data-open="evo"]').click();
  await page.waitForSelector('#sheet');
  check(await page.evaluate(() => location.hash === '#i-evo'), `${px} a radar dot opens its invitation`);
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => !document.getElementById('sheet'));

  // Keyboard: the radar reads the focused dot aloud in its caption; Enter opens it
  await page.locator('.blip[data-open="gardens"]').focus();
  check((await page.textContent('#radar-pick')) === 'An hour in Sunken Gardens', `${px} keyboard focus on a radar dot updates the caption`);
  await page.keyboard.press('Enter');
  await page.waitForSelector('#sheet');
  check(await page.evaluate(() => document.activeElement?.id === 's-title'), `${px} keyboard: Enter opens it with focus in the details`);
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => !document.getElementById('sheet'));

  // Optional refinement never hides the board
  await page.locator('#tune summary').click();
  await page.locator('.chip[data-tag="free"]').click();
  const dimFree = await page.$$eval('.flyer', (fs) => [fs.length, fs.filter((f) => f.classList.contains('dim')).length]);
  check(dimFree[0] === 11 && dimFree[1] > 0 && dimFree[1] < 11 && /fit/.test(await page.textContent('#tune-note')), `${px} "Free" quiets what isn't free without removing anything (${dimFree[1]} of ${dimFree[0]} dimmed)`);
  await page.locator('#tune-reset').click();
  check((await page.$$eval('.flyer.dim', (f) => f.length)) === 0 && await page.isHidden('#tune-note'), `${px} "Show everything" restores the board`);
  check(errors.length === 0, `${px} no script or console errors${errors.length ? ' ' + errors.join(' | ') : ''}`);
  await page.close();
}
// Reduced motion: the radar stands still
const rm = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
await rm.goto(url);
check(await rm.evaluate(() => getComputedStyle(document.getElementById('sweep')).animationName === 'none'), 'reduced motion: the radar sweep stops');
await browser.close();
console.log(failed ? `\n${failed} check(s) failed` : '\nall checks passed');
process.exit(failed ? 1 : 0);
