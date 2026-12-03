/**
 * Curiosity to Experience ("Beyond the screen"), in a real browser, on the unlisted preview:
 *  - Japanese game centers shows one invitation to Lowry Parcade (Tampa), after its own credits,
 *    destination and connections, with the place, its neighbourhood and city, and why the two
 *    belong together.
 *  - Following it lands on Local Playground with that place's card highlighted (the Local
 *    page's existing `place` behaviour, unchanged); Back returns to the discovery. Desktop and
 *    phone; mouse and keyboard.
 *  - An invitation whose place is unknown, unverified or malformed, whose note is over the
 *    shared limit, or whose verification date is after the file's asOf, is left out entirely
 *    (with boundary controls); the discovery is otherwise unchanged.
 *  - Discoveries without one keep their composition, with no invitation.
 * Editorial images are stubbed so the tests don't depend on the build's photo fetch.
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Page } from 'playwright-core';
import { MAX_LOCAL_NOTE } from '../src/discovery/validate.ts';
import { browserSuite, MOBILE, scenario } from './helpers/harness.ts';

browserSuite();

const PREVIEW_DATA = /\/data\/preview\/living\.json(\?.*)?$/;
const PIXEL = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
const stubImages = (page: Page) => page.route(/\/images\/editorial\/.+\.webp$/, (r) => r.fulfill({ status: 200, contentType: 'image/png', body: PIXEL }));
async function found(page: Page, id: string) {
  await page.waitForFunction((d) => document.querySelector('main')?.getAttribute('data-living-view') === 'found' && document.querySelector('article')?.getAttribute('data-discovery') === d, id);
}
const overflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
const text = (s: string) => s.replace(/\s+/g, ' ').trim();
const beyond = (page: Page) => page.locator('section.living-beyond');
const LINK = '#/local?place=pl-lowry-parcade';
const card = (page: Page) => page.locator('article[aria-labelledby="pl-lowry-parcade-name"]');

for (const [label, viewport] of [['desktop', undefined], ['phone', MOBILE]] as const) {
  test(`game centers invites you to Lowry Parcade; the link highlights it in Local Playground and Back returns (${label})`, scenario({ viewport }, async ({ page, open }) => {
    await stubImages(page);
    await open('preview/living?d=japanese-game-centers');
    await found(page, 'japanese-game-centers');
    const s = beyond(page);
    assert.equal(await s.count(), 1);
    assert.equal(await s.getAttribute('data-local'), 'pl-lowry-parcade');
    assert.equal(await s.locator('h2').innerText(), 'Beyond the screen');
    const body = text(await s.innerText());
    // Why the two belong together, said as an editorial association, with where it is.
    assert.match(body, /^Beyond the screen Not a Japanese game center, but a room with some of the same pull\./);
    assert.match(body, /Tampa Gaming Dojo .* Sunday tournament at Lowry Parcade, an arcade bar in Tampa\./);
    assert.match(body, /Editorial connection: a shared spirit, not a shared history\. Checked 3 December 2026: Lowry Parcade: upcoming events/);
    // The link: meaningful text that names the place and where it is, to the existing Local route.
    const link = s.locator('a.living-beyond-link');
    assert.equal(await link.getAttribute('href'), LINK);
    assert.equal(await link.getAttribute('target'), null, 'stays in the app');
    assert.equal(text(await link.innerText()), 'Find it in Local Playground Lowry Parcade & Tavern — Tampa Gaming Dojo Lowry Park / Waters Ave, Tampa');
    // The evidence link opens the venue's own page safely, in a new tab.
    const src = s.locator('p.living-basis a');
    assert.equal(await src.getAttribute('href'), 'https://lowryparcade.com/events/list/');
    assert.equal(await src.getAttribute('rel'), 'noopener noreferrer');
    // It comes after the discovery's own credits, destination and connections; none is displaced.
    const order = await page.evaluate(() => [...document.querySelectorAll('.living-credits, .living-connections, .living-beyond, .living-onward')].map((e) => e.className.split(' ')[0]));
    assert.deepEqual(order, ['living-credits', 'living-connections', 'living-beyond', 'living-onward']);
    assert.equal(await page.locator('a[data-destination]').count(), 1, 'Visit the original is still there');
    assert.ok(await overflow(page) <= 0, 'no horizontal overflow');

    // Follow it: Local Playground, the list, with Lowry Parcade's card highlighted, open and in view.
    await link.click();
    await page.waitForFunction((h) => location.hash === h, LINK);
    await card(page).waitFor();
    assert.match((await card(page).getAttribute('class'))!, /outline-rust/, 'highlighted');
    await page.waitForFunction(() => {
      const r = document.querySelector('article[aria-labelledby="pl-lowry-parcade-name"]')!.getBoundingClientRect();
      return r.top >= 0 && r.top < innerHeight;
    }, undefined, { timeout: 5000 });
    assert.equal(await page.locator('article.outline-rust').count(), 1, 'only that place is highlighted');
    assert.ok(await overflow(page) <= 0, 'Local: no horizontal overflow');

    // Back: the same discovery, with its invitation.
    await page.goBack();
    await found(page, 'japanese-game-centers');
    assert.equal(await beyond(page).count(), 1);
    assert.match(page.url(), /#\/preview\/living\?d=japanese-game-centers$/);
  }));
}

test('the invitation works from the keyboard, with a visible focus indicator', scenario({}, async ({ page, open }) => {
  await stubImages(page);
  await open('preview/living?d=japanese-game-centers');
  await found(page, 'japanese-game-centers');
  let reached = false;
  for (let i = 0; i < 80 && !reached; i++) {
    await page.keyboard.press('Tab');
    reached = await page.evaluate(() => document.activeElement?.classList.contains('living-beyond-link') ?? false);
  }
  assert.ok(reached, 'reachable with Tab');
  const outline = await page.evaluate(() => {
    const s = getComputedStyle(document.activeElement!);
    return { style: s.outlineStyle, width: parseFloat(s.outlineWidth) };
  });
  assert.ok(outline.style !== 'none' && outline.width > 0, `visible focus: ${JSON.stringify(outline)}`);
  await page.keyboard.press('Enter');
  await page.waitForFunction((h) => location.hash === h, LINK);
  await card(page).waitFor();
  assert.match((await card(page).getAttribute('class'))!, /outline-rust/);
}));

test('an invitation whose place is unknown or unverified, or whose note, date or source breaks the rules, is left out; the discovery is unchanged', scenario({}, async ({ page, open }) => {
  await stubImages(page);
  const base = {
    schemaVersion: 1,
    title: 'A synthetic sample',
    subject: 'Sample',
    context: 'Synthetic context.',
    nature: 'subject',
    credits: [],
    tags: ['sample'],
    destination: { url: 'https://example.org/original', label: 'The original', verifiedAt: '2026-12-03' },
    sources: [{ label: 'A source', url: 'https://example.org/source', kind: 'reference', verifiedAt: '2026-12-03' }],
  };
  const local = { place: 'pl-lowry-parcade', note: 'A synthetic note.', source: { label: 'Events', url: 'https://example.org/events' }, verifiedAt: '2026-12-03' };
  const discoveries = [
    { ...base, id: 'sample-valid', local },
    { ...base, id: 'sample-unknown', local: { ...local, place: 'pl-nowhere' } },
    { ...base, id: 'sample-unverified', local: { ...local, place: 'pl-chucks-arcade' } }, // a curated place still marked "check"
    { ...base, id: 'sample-unsafe', local: { ...local, source: { label: 'x', url: 'javascript:alert(1)' } } },
    { ...base, id: 'sample-no-note', local: { ...local, note: '' } },
    { ...base, id: 'sample-not-object', local: 'pl-lowry-parcade' },
    // The validator's limits, applied by the page too: one character over the shared note limit,
    // and a verification date one day after the file's asOf (2026-12-03).
    { ...base, id: 'sample-long-note', local: { ...local, note: 'x'.repeat(MAX_LOCAL_NOTE + 1) } },
    { ...base, id: 'sample-future-date', local: { ...local, verifiedAt: '2026-12-04' } },
    // Boundary controls: exactly at the note limit, and verified on the asOf date itself.
    { ...base, id: 'sample-note-at-limit', local: { ...local, note: 'x'.repeat(MAX_LOCAL_NOTE) } },
    { ...base, id: 'sample-dated-asof', local: { ...local, verifiedAt: '2026-12-03' } },
  ];
  await page.route(PREVIEW_DATA, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ preview: true, asOf: '2026-12-03', discoveries }) }));
  await open('preview/living?d=sample-valid');
  await found(page, 'sample-valid');
  assert.equal(await beyond(page).count(), 1, 'the control case shows');
  for (const d of ['sample-note-at-limit', 'sample-dated-asof']) {
    await open(`preview/living?d=${d}`);
    await found(page, d);
    assert.equal(await beyond(page).count(), 1, `${d}: at the boundary, shown`);
  }
  for (const d of ['sample-unknown', 'sample-unverified', 'sample-unsafe', 'sample-no-note', 'sample-not-object', 'sample-long-note', 'sample-future-date']) {
    await open(`preview/living?d=${d}`);
    await found(page, d);
    assert.equal(await beyond(page).count(), 0, d);
    assert.equal(await page.locator('a[href^="#/local"]').count(), 0, `${d}: no link to Local`);
    assert.equal(await page.locator('main h1').innerText(), 'A synthetic sample', `${d}: the discovery itself is shown`);
    assert.equal(await page.locator('a[data-destination]').count(), 1, `${d}: Visit the original`);
  }
}));

test('discoveries without an invitation keep their composition, with no invitation', scenario({}, async ({ page, open }) => {
  await stubImages(page);
  for (const [d, composition] of [['nakagin-capsule-tower', 'image'], ['jazz-kissa', 'type'], ['william-onyeabor', 'type'], ['strandbeest', 'type']] as const) {
    await open(`preview/living?d=${d}`);
    await found(page, d);
    assert.equal(await page.locator('article').getAttribute('data-composition'), composition, d);
    assert.equal(await beyond(page).count(), 0, d);
    assert.equal(await page.locator('main a[href^="#/local"]').count(), 0, `${d}: no link to Local`);
  }
}));
