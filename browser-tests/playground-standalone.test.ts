/**
 * Assignment 04, PR A, in a real browser: standalone discoveries from the public
 * discoveries.json in the Playground preview's world, with a fixture file (no editorial record is
 * published by this PR).
 *  - A standalone record renders in the established template: its designed object (record label,
 *    film ticket, arcade marquee) or photograph, credits, destination and sources in Look closer.
 *  - Its relations appear both ways; the sky over a busy discovery follows the curated order.
 *  - Unpublished, malformed and future records can't be opened; a missing or broken file leaves
 *    the Weekly Drop world as it was.
 *  - Back, Forward, Where you started and the Look closer reset behave as before.
 *  - At 360 and 390 px: no overflow, the objects fit, stars don't overlap.
 * Editorial images are stubbed so the tests don't depend on the build's photo fetch.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import type { Page } from 'playwright-core';
import { browserSuite, MOBILE, scenario } from './helpers/harness.ts';

browserSuite();

const PIXEL = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
const FIXTURE = readFileSync(new URL('../tests/fixtures/playground/discoveries.json', import.meta.url), 'utf8');
const AFTER = '2026-12-08T20:00:00-05:00';
const stub = async (page: Page, body: string | null = FIXTURE, status = 200) => {
  await page.route(/\/images\/editorial\/.+\.webp$/, (r) => r.fulfill({ status: 200, contentType: 'image/png', body: PIXEL }));
  await page.route(/\/data\/discoveries\.json/, (r) => (body === null ? r.fulfill({ status }) : r.fulfill({ status, contentType: 'application/json', body })));
};
const at = (page: Page, id: string) => page.waitForFunction((x) => document.querySelector('[data-discovery]')?.getAttribute('data-discovery') === x, id);
const view = (page: Page, v: string) => page.waitForFunction((x) => document.querySelector('main')?.getAttribute('data-playground-view') === x, v);
const stars = (page: Page) => page.evaluate(() => [...document.querySelectorAll('a.pg-star')].map((a) => a.getAttribute('data-star')));
const overflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
async function choose(page: Page, id: string) {
  const star = page.locator(`a.pg-star[data-star="${id}"]`);
  await star.evaluate((e) => e.scrollIntoView({ block: 'center' }));
  await star.click();
  await at(page, id);
}

test('a standalone record in the template: designed object, kicker, Look closer with credits, destination and sources; no Save', scenario({ time: AFTER }, async ({ page, open, pageErrors }) => {
  await stub(page);
  await open('preview/playground?d=fixture-record-label');
  await at(page, 'fixture-record-label');
  assert.equal(await page.locator('[data-discovery]').getAttribute('data-kind'), 'standalone');
  assert.equal(await page.locator('.pg-disc-head').getAttribute('data-object'), 'record');
  assert.equal(await page.locator('[data-template="record"]').getAttribute('aria-hidden'), 'true');
  assert.equal(await page.locator('.pg-kicker').first().innerText(), 'Music · 1999');
  assert.equal(await page.locator('h1').innerText(), 'Fixture: A Record Label');
  assert.equal(await page.locator('[data-keep]').count(), 0);
  await page.locator('.pg-closer').click();
  assert.equal(await page.locator('[data-credits-list]').innerText(), 'Fixture Artist, Fixture credit');
  const go = page.locator('[data-destination]');
  assert.equal(await go.getAttribute('href'), 'https://example.org/fixture');
  assert.equal(await go.getAttribute('rel'), 'noopener noreferrer');
  assert.match(await go.innerText(), /Go to Example fixture destination/);
  assert.deepEqual(await page.locator('.pg-more-sources a').allInnerTexts(), ['Example fixture source']);
  // Its relation, then the same relation seen from the other side.
  assert.deepEqual(await stars(page), ['madlib']);
  await choose(page, 'madlib');
  assert.ok((await stars(page)).includes('fixture-record-label'), 'both ways');
  assert.match(await page.locator('[data-thread="fixture-record-label"]').innerText(), /Fixture: a documented link to Madlib\.\s*Documented/);
  assert.deepEqual(pageErrors, []);
}));

test('the three designed objects and a photographed record, at 360 and 390 px and on desktop: they fit, nothing overflows', scenario({ time: AFTER }, async ({ page, open }) => {
  await stub(page);
  for (const width of [360, 390, 1280]) {
    await page.setViewportSize({ width, height: width < 900 ? 800 : 900 });
    for (const [id, template] of [
      ['fixture-record-label', 'record'],
      ['fixture-film-ticket', 'ticket'],
      ['fixture-arcade-marquee', 'marquee'],
    ]) {
      await open(`preview/playground?d=${id}`);
      await at(page, id);
      const box = (await page.locator(`[data-template="${template}"]`).boundingBox())!;
      assert.ok(box.width > 120 && box.x >= 0 && box.x + box.width <= width, `${id} at ${width}: fits (${box.x}–${box.x + box.width})`);
      assert.equal(await overflow(page), 0, `${id} at ${width}`);
    }
    await open('preview/playground?d=nakagin-capsule-tower');
    await at(page, 'nakagin-capsule-tower');
    assert.equal(await page.locator('.pg-disc-head').getAttribute('data-visual'), 'photo');
    assert.match(await page.locator('.pg-disc-head figcaption').innerText(), /Kakidai/);
    assert.equal(await page.locator('[data-discovery]').getAttribute('data-place'), 'alone');
    assert.equal(await overflow(page), 0);
  }
}));

test('a busy discovery follows the curated order; what it leaves out is still reachable through visible stars', scenario({ time: AFTER }, async ({ page, open }) => {
  await stub(page);
  await open('preview/playground?d=dreamcast');
  await at(page, 'dreamcast');
  assert.deepEqual(await stars(page), ['jet-set-radio', 'yu-suzuki', 'evo-moment-37', 'dreamcast-today', 'phantasy-star-online']);
  await choose(page, 'evo-moment-37');
  await choose(page, 'capcom');
  await choose(page, 'rival-schools');
  await choose(page, 'project-justice');
  await choose(page, 'sega-naomi');
}));

test('without the standalone file, or with a broken one, the Weekly Drop world is exactly as before', scenario({ time: AFTER }, async ({ page, open }) => {
  for (const [body, status] of [
    [null, 404],
    ['{not json', 200],
    ['{"discoveries": "nope"}', 200],
    ['[]', 200],
  ] as const) {
    await page.unrouteAll();
    await stub(page, body, status);
    await open('preview/playground?d=nujabes-champloo');
    await at(page, 'nujabes-champloo');
    assert.deepEqual(await stars(page), ['samurai-champloo', 'shing02', 'shinichiro-watanabe', 'madlib-shades-of-blue', 'shing02-luvsic'], String(body));
    await open('preview/playground?d=dreamcast');
    await at(page, 'dreamcast');
    assert.deepEqual(await stars(page), ['jet-set-radio', 'sega-naomi', 'dreamcast-today', 'phantasy-star-online', 'project-justice'], 'the graph’s order, as before');
    await open('preview/playground?d=fixture-record-label');
    await view(page, 'missing');
  }
}));

test('unpublished, future, malformed and colliding records can’t be opened by address', scenario({ time: AFTER }, async ({ page, open }) => {
  await stub(page);
  for (const id of ['fixture-draft', 'fixture-ready', 'fixture-future', 'fixture-malformed', 'fixture-bad-image']) {
    await open(`preview/playground?d=${id}`);
    await view(page, 'missing');
    assert.equal(await page.locator('h1').innerText(), 'Nothing by that name here.', id);
  }
  await open('preview/playground?d=nujabes-champloo');
  await at(page, 'nujabes-champloo');
  assert.equal(await page.locator('[data-discovery]').getAttribute('data-kind'), 'drop-item', 'the Weekly Drop item wins its id');
  await open('preview/playground?d=fixture-record-label');
  await at(page, 'fixture-record-label');
  assert.equal(await page.locator('h1').innerText(), 'Fixture: A Record Label', 'the first of a duplicate id');
}));

test('Back, Forward, Where you started and the Look closer reset, through standalone discoveries', scenario({ time: AFTER }, async ({ page, open }) => {
  await stub(page);
  await open('preview/playground?d=fixture-film-ticket');
  await at(page, 'fixture-film-ticket');
  await page.locator('.pg-closer').click();
  assert.equal(await page.locator('.pg-closer').getAttribute('aria-expanded'), 'true');
  await choose(page, 'samurai-champloo');
  await choose(page, 'nujabes-champloo');
  assert.equal(await page.locator('.pg-closer').getAttribute('aria-expanded'), 'false');
  await page.locator('.pg-back a[data-back="origin"]').click();
  await at(page, 'fixture-film-ticket');
  assert.equal(await page.locator('.pg-closer').getAttribute('aria-expanded'), 'false', 'collapsed on return');
  await page.goBack();
  await at(page, 'nujabes-champloo');
  await page.goBack();
  await at(page, 'samurai-champloo');
  await page.goForward();
  await at(page, 'nujabes-champloo');
  await page.goForward();
  await at(page, 'fixture-film-ticket');
  assert.equal(await page.locator('.pg-closer').getAttribute('aria-expanded'), 'false');
}));

test('phone: stars around a standalone record don’t overlap; Look closer and the destination are reachable by keyboard', scenario({ viewport: MOBILE, time: AFTER }, async ({ page, open }) => {
  await stub(page);
  await open('preview/playground?d=madlib');
  await at(page, 'madlib');
  const boxes = await page.locator('a.pg-star').evaluateAll((as) => as.map((a) => a.getBoundingClientRect().toJSON() as DOMRect));
  for (let i = 0; i < boxes.length; i++)
    for (let j = i + 1; j < boxes.length; j++) {
      const [a, b] = [boxes[i], boxes[j]];
      assert.ok(!(a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom), `stars ${i} and ${j} overlap`);
    }
  await open('preview/playground?d=fixture-arcade-marquee');
  await at(page, 'fixture-arcade-marquee');
  await page.locator('.pg-closer').focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement?.hasAttribute('data-destination')), true, 'the destination is next');
  assert.equal(await overflow(page), 0);
}));
