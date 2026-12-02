/**
 * Visual Discovery I (authentic imagery), in a real browser:
 *  - Madlib, a non-lead Drop item, shows its explicitly named subject photo with an accurate
 *    caption, photographer and licence links; the other non-lead items stay type-only.
 *  - An explicit image that fails to load leaves nothing behind: no placeholder, no substitute.
 *  - The game centers and Nakagin discoveries show their photos near the headline with "Example"
 *    and "Photo" captions; jazz kissa (omitted after rights review) and Onyeabor stay type-only;
 *    a failed photo falls back to the type-only composition.
 *  - A photo arriving late (its response held, then released) moves nothing around it and records
 *    no layout shift, in the Drop and on a discovery, on desktop and phone.
 * Image files are stubbed (a 1×1 PNG, or a 600×800 portrait for the late-photo tests) so the tests
 * don't depend on the build's photo fetch.
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Page } from 'playwright-core';
import { browserSuite, MOBILE, scenario } from './helpers/harness.ts';

browserSuite();

/** Saturday 28 November 2026: issue 3, "Anatomy of a Beat" (with Madlib), is current. */
const ISSUE_3 = '2026-11-28T15:00:00-05:00';
const PIXEL = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
async function stubImages(page: Page, fail: RegExp | null = null) {
  await page.route(/\/images\/editorial\/.+\.webp$/, (r) => (fail && fail.test(r.request().url()) ? r.fulfill({ status: 404, body: '' }) : r.fulfill({ status: 200, contentType: 'image/png', body: PIXEL })));
}
const madlib = (page: Page) => page.locator('section[aria-labelledby="drop-madlib-shades-of-blue"]');
const text = (s: string) => s.replace(/\s+/g, ' ').trim();

for (const [label, viewport] of [['desktop', undefined], ['phone', MOBILE]] as const) {
  test(`Madlib, a non-lead Drop item, shows its subject photo with an accurate caption (${label})`, scenario({ viewport, time: ISSUE_3 }, async ({ page, open }) => {
    await stubImages(page);
    await open('drop');
    await madlib(page).waitFor();
    const fig = madlib(page).locator('figure');
    assert.equal(await fig.count(), 1);
    const img = fig.locator('img');
    assert.match((await img.getAttribute('src'))!, /\/images\/editorial\/img-madlib-echoplex-2014-1200\.webp$/);
    assert.equal(await img.getAttribute('alt'), 'Madlib on stage in headphones, looking down at the equipment in front of him');
    assert.equal(await img.getAttribute('loading'), 'lazy', 'below the fold: lazy');
    // The figure sits in a fixed-ratio box, so it can't shift the layout when it loads.
    assert.equal(await fig.locator('div').first().evaluate((d) => (d as HTMLElement).style.aspectRatio), '16 / 9');
    const caption = text(await fig.locator('figcaption').innerText());
    assert.equal(caption.toLowerCase(), 'photo: madlib performing at the echoplex, los angeles, 28 march 2014 · carl pocket / cc by-sa 2.0 / wikimedia commons');
    assert.doesNotMatch(caption, /2003|blue note|session/i, 'a 2014 concert photo, not the album sessions');
    // Photographer → the Commons file page; licence → its deed.
    const links = fig.locator('figcaption a');
    assert.deepEqual(await links.evaluateAll((as) => as.map((a) => [a.textContent, a.getAttribute('href')])), [
      ['Carl Pocket', 'https://commons.wikimedia.org/wiki/File:MadlibMarch2014Echo_(cropped).jpg'],
      ['CC BY-SA 2.0', 'https://creativecommons.org/licenses/by-sa/2.0/'],
    ]);
    // Creator credit for the work itself is unchanged and separate from the photo credit.
    assert.match(await madlib(page).innerText(), /Shades of Blue/);
    // The issue's lead keeps its photo; the other four non-lead items stay type-only.
    const figures = await page.locator('main section[aria-labelledby^="drop-"] figure').evaluateAll((fs) => fs.map((f) => f.closest('section')!.getAttribute('aria-labelledby')));
    assert.deepEqual(figures, ['drop-nujabes-champloo', 'drop-madlib-shades-of-blue']);
    const ov = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    assert.ok(ov <= 0, 'no horizontal overflow');
  }));
}

test('an explicit image that fails to load leaves no placeholder and no substitute', scenario({ time: ISSUE_3 }, async ({ page, open }) => {
  await stubImages(page, /img-madlib-echoplex-2014/);
  await open('drop');
  await madlib(page).waitFor();
  await page.locator('section[aria-labelledby="drop-madlib-shades-of-blue"]').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => !document.querySelector('section[aria-labelledby="drop-madlib-shades-of-blue"] figure'), undefined, { timeout: 5000 });
  assert.equal(await madlib(page).locator('figure, img, [role="presentation"]').count(), 0);
  assert.equal(await madlib(page).locator('h2, h3').first().innerText().then((t) => /Shades of Blue/i.test(t)), true, 'the item itself is intact');
  // The lead (an illustrative photo) is unaffected.
  assert.equal(await page.locator('section[aria-labelledby="drop-nujabes-champloo"] figure img').count(), 1);
}));

test('discoveries: game centers (example) and Nakagin (historical photo) beside their headlines; others stay type-only', scenario({}, async ({ page, open }) => {
  await stubImages(page);
  const view = (d: string) => page.waitForFunction((id) => document.querySelector('main')?.getAttribute('data-living-view') === 'found' && document.querySelector('article')?.getAttribute('data-discovery') === id, d);
  await open('preview/living?d=japanese-game-centers');
  await view('japanese-game-centers');
  assert.equal(await page.locator('article').getAttribute('data-composition'), 'image');
  assert.match((await page.locator('.living-figure img').getAttribute('src'))!, /img-mikado-takadanobaba-2024-1200\.webp$/);
  assert.equal(text(await page.locator('.living-figure figcaption').innerText()).toLowerCase(), 'example: game center mikado, a retro arcade in takadanobaba, tokyo, september 2024 · asanagi / cc0 / wikimedia commons');
  // Image credit (the photographer) is separate from the discovery's own credits and destination.
  assert.equal(await page.locator('#living-credits-h').innerText(), 'Where to find it');
  // Desktop: the photo sits beside the headline, in the same row.
  const [h, f] = await Promise.all([page.locator('.living-head').boundingBox(), page.locator('.living-figure').boundingBox()]);
  assert.ok(h && f && f.x > h.x + h.width - 1 && f.y < h.y + h.height, `photo beside the title: ${JSON.stringify({ h, f })}`);

  await open('preview/living?d=nakagin-capsule-tower');
  await view('nakagin-capsule-tower');
  const cap = text(await page.locator('.living-figure figcaption').innerText());
  assert.equal(cap.toLowerCase(), 'photo: nakagin capsule tower, tokyo, in november 2018, before it was dismantled in 2022 · kakidai / cc by-sa 4.0 / wikimedia commons');
  assert.match(await page.locator('.living-figure img').getAttribute('alt').then(String), /Nakagin Capsule Tower/);

  for (const d of ['jazz-kissa', 'william-onyeabor']) {
    await open(`preview/living?d=${d}`);
    await view(d);
    assert.equal(await page.locator('article').getAttribute('data-composition'), 'type', d);
    assert.equal(await page.locator('main figure, main img').count(), 0, `${d}: intentionally type-only`);
  }
}));

/**
 * Layout stability, deterministically: the photo's response is held until the surrounding content
 * has been measured, then released. The photo is a 600×800 portrait (deliberately not the box's
 * ratio), so any layout that sized itself from the image would move. The headings, text and next
 * sections around it must be exactly where they were, and the page must record no layout shift
 * while the photo arrives.
 * The held response is always released when a test ends (in `finally`), so a failed assertion or
 * navigation can't leave a request hanging into the context's teardown.
 */
const PORTRAIT = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800"><rect width="600" height="800" fill="#7a5c3c"/></svg>');
async function holdImage(page: Page, id: string) {
  let release!: () => void;
  const released = new Promise<void>((r) => (release = r));
  let requested!: () => void;
  const wasRequested = new Promise<void>((r) => (requested = r));
  await page.route(/\/images\/editorial\/.+\.webp$/, async (r) => {
    if (r.request().url().includes(id)) {
      requested();
      await released;
    }
    await r.fulfill({ status: 200, contentType: 'image/svg+xml', body: PORTRAIT });
  });
  // `release` is idempotent: calling it again (as cleanup does) is harmless.
  return { release, wasRequested };
}
async function boxes(page: Page, selectors: string[]) {
  return page.evaluate((sels) => sels.map((s) => {
    const el = document.querySelector(s);
    if (!el) return `${s}: missing`;
    const r = el.getBoundingClientRect();
    return `${s}: ${Math.round(r.left)},${Math.round(r.top + scrollY)} ${Math.round(r.width)}×${Math.round(r.height)}`;
  }), selectors);
}
const SHIFT_LOG = () => {
  const w = window as unknown as { __shifts: number[] };
  w.__shifts = [];
  new PerformanceObserver((l) => { for (const e of l.getEntries() as unknown as { value: number; hadRecentInput: boolean }[]) if (!e.hadRecentInput) w.__shifts.push(e.value); }).observe({ type: 'layout-shift' });
};
const shiftsSince = (page: Page) => page.evaluate(() => (window as unknown as { __shifts: number[] }).__shifts.slice());

for (const [label, viewport] of [['desktop', undefined], ['phone', MOBILE]] as const) {
  test(`Madlib's photo arriving late does not move the Drop around it (${label})`, scenario({ viewport, time: ISSUE_3 }, async ({ page, open }) => {
    const held = await holdImage(page, 'img-madlib-echoplex-2014');
    // Navigation is not awaited until the photo is released (see the discovery test below): the
    // photo is lazy, but if it were near the viewport at load, the load event could wait on it.
    const opening = open('drop');
    opening.catch(() => undefined); // awaited below; this only stops an early rejection going unhandled
    try {
      await madlib(page).waitFor();
      await madlib(page).scrollIntoViewIfNeeded(); // lazy: the request starts once it's near the viewport
      await Promise.race([held.wasRequested, opening.then(() => held.wasRequested)]);
      const img = madlib(page).locator('figure img');
      assert.equal(await img.evaluate((i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth > 0), false, 'still held');
      const watch = [
        'section[aria-labelledby="drop-madlib-shades-of-blue"] figure',
        '#drop-madlib-shades-of-blue',
        'section[aria-labelledby="drop-madlib-shades-of-blue"] p',
        'section[aria-labelledby="drop-madlib-shades-of-blue"] + section',
        'main section[aria-labelledby^="drop-"]:last-of-type',
      ];
      await page.evaluate(() => document.fonts.ready); // isolate the photo from late web fonts
      await page.waitForTimeout(250);
      await page.evaluate(SHIFT_LOG);
      const before = await boxes(page, watch);
      held.release();
      await img.evaluate((i) => (i as HTMLImageElement).decode());
      await page.waitForTimeout(250);
      // Loaded, as the 3:4 portrait (srcset scales the reported natural size by density, so check the ratio).
      const [nw, nh] = await img.evaluate((i) => [(i as HTMLImageElement).naturalWidth, (i as HTMLImageElement).naturalHeight]);
      assert.ok(nw > 0 && Math.abs(nh / nw - 4 / 3) < 0.01, `the held photo did load as a portrait: ${nw}×${nh}`);
      await opening;
      assert.deepEqual(await boxes(page, watch), before, 'nothing around the photo moved when it loaded');
      assert.deepEqual(await shiftsSince(page), [], 'no layout shift while the photo arrived');
    } finally {
      held.release();
    }
  }));

  test(`a discovery photo arriving late does not move the headline or text (${label})`, scenario({ viewport }, async ({ page, open }) => {
    const held = await holdImage(page, 'img-nakagin-tower-2018');
    // The discovery photo loads eagerly, so the page's load event can wait on the held response:
    // navigation is started but not awaited until after the photo is released. Either order of
    // "photo requested" and "navigation done" is handled; a navigation failure still fails the test.
    const opening = open('preview/living?d=nakagin-capsule-tower');
    opening.catch(() => undefined); // awaited below; this only stops an early rejection going unhandled
    try {
      await Promise.race([held.wasRequested, opening.then(() => held.wasRequested)]);
      await page.locator('article[data-composition="image"] .living-figure img').waitFor();
      assert.equal(await page.locator('.living-figure img').evaluate((i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth > 0), false, 'still held');
      const watch = ['.living-figure', '.living-head', '#living-title', '.living-context', '.living-credits', '.living-connections'];
      await page.evaluate(() => document.fonts.ready); // isolate the photo from late web fonts
      await page.waitForTimeout(250);
      await page.evaluate(SHIFT_LOG);
      const before = await boxes(page, watch);
      held.release();
      await page.locator('.living-figure img').evaluate((i) => (i as HTMLImageElement).decode());
      await page.waitForTimeout(250);
      assert.equal(await page.locator('article').getAttribute('data-composition'), 'image');
      const [nw, nh] = await page.locator('.living-figure img').evaluate((i) => [(i as HTMLImageElement).naturalWidth, (i as HTMLImageElement).naturalHeight]);
      assert.ok(nw > 0 && Math.abs(nh / nw - 4 / 3) < 0.01, `the held photo did load as a portrait: ${nw}×${nh}`);
      await opening;
      assert.deepEqual(await boxes(page, watch), before, 'nothing moved when the photo loaded');
      assert.deepEqual(await shiftsSince(page), [], 'no layout shift while the photo arrived');
    } finally {
      held.release();
    }
  }));
}

test('a discovery photo that fails to load falls back to the type-only composition', scenario({ viewport: MOBILE }, async ({ page, open }) => {
  await stubImages(page, /img-nakagin-tower-2018/);
  await open('preview/living?d=nakagin-capsule-tower');
  await page.waitForFunction(() => document.querySelector('article')?.getAttribute('data-composition') === 'type', undefined, { timeout: 5000 });
  assert.equal(await page.locator('main figure, main img').count(), 0);
  assert.equal(await page.locator('main h1').innerText(), 'Tomorrow, imagined yesterday');
}));
