// Creative Study 07: interaction checks and screenshots for both prototypes.
// Uses the Playwright already installed for the repo's browser tests; no new dependency.
//
//   node studies/creative-study-07/build.mjs <dir> && node studies/creative-study-07/verify.mjs <dir>
//   → checks printed as ✓/✗ (exit 1 on any failure); screenshots in <dir>/evidence
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const dir = resolve(process.argv[2] ?? 'dist');
const ev = join(dir, 'evidence');
mkdirSync(ev, { recursive: true });
const IDS = ['ghana', 'numbers', 'superstudio', 'detroit', 'nhk', 'chess'];
let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? '✓' : '✗'} ${msg}`); if (!ok) failed++; };

const browser = await chromium.launch();
for (const [w, h] of [[360, 760], [390, 844], [768, 1024], [1280, 820]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  for (const v of ['a', 'b']) {
    const url = `file://${join(dir, `explore-study-${v}.html`)}`;
    await page.goto(url);
    await page.waitForSelector(`#${v}-home`);
    const over = () => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    check((await over()) === 0, `${w}px ${v}: no sideways scroll on the browsing view`);
    const ids = await page.$$eval(`#${v}-home [data-open]:not([tabindex="-1"])`, (els) => [...new Set(els.map((e) => e.dataset.open))]);
    check(IDS.every((id) => ids.includes(id)) && ids.length === 6, `${w}px ${v}: all six subjects reachable (${ids.join(', ')})`);
    if (w === 390 || w === 1280) {
      await page.screenshot({ path: join(ev, `${v}-${w}.png`) });
      await page.screenshot({ path: join(ev, `${v}-${w}-full.png`), fullPage: true });
    }
    for (const id of IDS) {
      const entry = page.locator(`#${v}-home [data-open="${id}"]:not([tabindex="-1"])`).first();
      await entry.scrollIntoViewIfNeeded();
      const y = await page.evaluate(() => window.scrollY);
      await entry.click();
      await page.waitForSelector('#s-title');
      const s = await page.evaluate(() => ({
        hash: location.hash, title: document.getElementById('s-title').textContent, focused: document.activeElement?.id,
        sections: document.querySelectorAll('.s-body h2, .s-body blockquote').length,
        links: [...document.querySelectorAll('.s-end a')].map((a) => ({ href: a.getAttribute('href'), target: a.target, rel: a.rel })),
      }));
      check(s.hash === `#${v}-${id}` && s.title.length > 10 && s.focused === 's-title', `${w}px ${v}: ${id} opens its story and moves focus to the title`);
      check(s.sections >= 3 && s.links.length >= 3 && s.links.every((l) => l.href.startsWith('https://') && l.target === '_blank' && l.rel.includes('noopener')), `${w}px ${v}: ${id} has sections, sources and further reading (https, new tab)`);
      check((await over()) === 0, `${w}px ${v}: ${id} story has no sideways scroll`);
      if (id === 'nhk' && (w === 390 || w === 1280)) await page.screenshot({ path: join(ev, `story-${v}-${w}-full.png`), fullPage: true });
      await page.locator('[data-back]').first().click();
      await page.waitForSelector(`#${v}-home`);
      const back = await page.evaluate(() => ({ y: window.scrollY, focus: document.activeElement?.dataset?.open, hash: location.hash }));
      check(back.hash === `#${v}` && Math.abs(back.y - y) <= 2 && back.focus === id, `${w}px ${v}: back from ${id} restores the view, scroll (${back.y}/${y}) and focus`);
    }
    // Browser back button also returns to browsing with context
    await page.locator(`#${v}-home [data-open="chess"]:not([tabindex="-1"])`).first().click();
    await page.waitForSelector('#s-title');
    await page.goBack();
    await page.waitForSelector(`#${v}-home`);
    check(await page.evaluate(() => document.activeElement?.dataset?.open === 'chess'), `${w}px ${v}: the browser's back button also returns to the entry`);
    // Study switch
    const other = v === 'a' ? 'b' : 'a';
    await page.locator(`.switch button[data-v="${other}"]`).click();
    await page.waitForSelector(`#${other}-home`);
    check(await page.locator(`.switch button[data-v="${other}"]`).getAttribute('aria-pressed') === 'true', `${w}px ${v}: the study switch changes to ${other.toUpperCase()}`);
  }
  check(errors.length === 0, `${w}px: no script or console errors${errors.length ? ' ' + errors.join(' | ') : ''}`);
  await page.close();
}
await browser.close();
console.log(failed ? `\n${failed} check(s) failed` : '\nall checks passed');
process.exit(failed ? 1 : 0);
