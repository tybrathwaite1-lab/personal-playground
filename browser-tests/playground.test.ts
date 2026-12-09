/**
 * The Cultural Entrance (Creative Integration Assignment 02), the unlisted Creative Study 06
 * preview, in a real browser at desktop and phone widths:
 *  - Issue One opens with Daigo; supporting entries follow in order and the issue ends.
 *  - Four destinations: a light top navigation on desktop, a persistent bottom bar on phones;
 *    the current one is marked; moving between them focuses the new heading; Back returns.
 *  - Links say where they go; those into today's app are labelled "Opens the current app".
 *  - The Shing02 photo uses the 600 px file in a slot no wider than 300 px (never enlarged).
 *  - Scheduled Drop entries stay hidden before their edition's date (the harness clock).
 *  - Isolation: no storage written, a robots tag while open, no horizontal overflow.
 * Editorial images are stubbed so the tests don't depend on the build's photo fetch.
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Page } from 'playwright-core';
import { browserSuite, MOBILE, scenario } from './helpers/harness.ts';

browserSuite();

const PIXEL = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
const stubImages = (page: Page) => page.route(/\/images\/editorial\/.+\.webp$/, (r) => r.fulfill({ status: 200, contentType: 'image/png', body: PIXEL }));
const AFTER_ISSUE_THREE = '2026-12-08T20:00:00-05:00';
const view = (page: Page, v: string) => page.waitForFunction((x) => document.querySelector('main')?.getAttribute('data-playground-view') === x, v);
const overflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
const entries = (page: Page) => page.evaluate(() => [...document.querySelectorAll('[data-entry]')].map((e) => e.getAttribute('data-entry')));

for (const [label, viewport] of [['desktop', undefined], ['phone', MOBILE]] as const) {
  test(`Issue One opens with Daigo, runs in order and ends; the navigation suits the width (${label})`, scenario({ viewport, time: AFTER_ISSUE_THREE }, async ({ page, open, raw, pageErrors }) => {
    await stubImages(page);
    await open('preview/playground');
    await view(page, 'home');
    const before = await page.evaluate(() => Object.keys(localStorage).sort());
    assert.equal(await page.locator('h1').innerText(), 'Stay curious.');
    assert.equal(await page.locator('h1').count(), 1);
    assert.deepEqual(await entries(page), ['daigo', 'madvillain', 'dreamcast', 'nujabes', 'lion', 'dojo', 'vmu']);
    assert.equal(await page.locator('[data-slot="ending"] h2').innerText(), 'That’s all for now.');
    assert.equal(await page.title(), 'Home (preview) — Personal Playground');
    assert.equal(await page.locator('meta[name="robots"][content="noindex, nofollow"]').count(), 1);
    // Desktop: the light top navigation; phones: the bottom bar. Only one is shown.
    const top = page.locator('nav.pg-nav-top');
    const bottom = page.locator('nav.pg-nav-bottom');
    assert.equal(await top.isVisible(), label === 'desktop');
    assert.equal(await bottom.isVisible(), label === 'phone');
    const nav = label === 'desktop' ? top : bottom;
    assert.deepEqual((await nav.locator('a').allInnerTexts()).map((s) => s.trim()), ['Home', 'Explore', 'Go out', 'My finds']);
    assert.equal(await nav.locator('a[aria-current="page"]').innerText(), 'Home');
    if (label === 'phone') {
      const box = await bottom.boundingBox();
      assert.ok(box && Math.round(box.y + box.height) === MOBILE.height, 'the bar sits at the bottom of the screen');
      for (const a of await bottom.locator('a').all()) assert.ok(((await a.boundingBox())?.height ?? 0) >= 44, 'a 44px target');
    }
    // The first view: the greeting, the featured Daigo and at least one recognisable neighbour,
    // above the bottom bar on phones.
    const fold = label === 'phone' ? MOBILE.height - 74 : 800;
    for (const sel of ['h1', '[data-entry="daigo"] .pg-print-1', '[data-entry="madvillain"] .pg-print-1']) {
      const box = await page.locator(sel).boundingBox();
      assert.ok(box && box.y + box.height * 0.5 < fold, `${sel} is in the first view (${box?.y})`);
    }
    // Each object is one link, named by its title; no destination is offered twice in an entry.
    for (const e of await page.locator('[data-entry]').all()) {
      const id = await e.getAttribute('data-entry');
      const links = e.locator('a.pg-obj-link');
      assert.equal(await links.count(), id === 'vmu' ? 0 : 1, `${id}: one object link`);
      const hrefs = await e.locator('a').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
      assert.equal(new Set(hrefs).size, hrefs.length, `${id}: no redundant targets`);
    }
    const lead = page.locator('[data-entry="daigo"] a.pg-obj-link');
    assert.equal(await lead.getAttribute('href'), '#/preview/playground?d=evo-moment-37');
    assert.equal(await lead.evaluate((a) => (a.textContent ?? '').replace(/\s*→\s*$/, '')), 'Daigo at Evo 2011');
    assert.equal(await lead.getAttribute('aria-describedby'), 'pg-d-daigo');
    const dojo = page.locator('[data-entry="dojo"]');
    assert.equal(await dojo.locator('a.pg-obj-link').getAttribute('href'), '#/local?place=pl-lowry-parcade');
    assert.equal(await dojo.locator('.pg-go-note').innerText(), 'Opens the current app.');
    // The ticket's verified route to upcoming Dojo dates opens the venue's own events page.
    const src = dojo.locator('a[data-ticket-source]');
    assert.equal(await src.getAttribute('href'), 'https://lowryparcade.com/events/list/');
    assert.equal(await src.getAttribute('rel'), 'noopener noreferrer');
    // Every photo is credited where it appears.
    for (const id of ['img-daigo-evo-2011', 'img-mf-doom-2011', 'img-shing02-bpm-2011', 'img-mikado-takadanobaba-2024']) assert.equal(await page.locator(`[data-credits~="${id}"]`).count(), 1, id);
    // Shing02: the 600 px file only, never wider than 300 CSS px.
    const shing = page.locator('img[data-small-only]');
    assert.equal(await shing.count(), 1);
    assert.match((await shing.getAttribute('src'))!, /img-shing02-bpm-2011-600\.webp$/);
    assert.equal(await shing.getAttribute('srcset'), null);
    await shing.scrollIntoViewIfNeeded();
    assert.ok(((await shing.boundingBox())?.width ?? 999) <= 300, 'small slot');
    assert.equal(await overflow(page), 0);
    // Nothing saved by the preview, even after wandering between destinations.
    await page.locator(`nav.pg-nav-${label === 'desktop' ? 'top' : 'bottom'} a[data-tab-link="finds"]`).click();
    await view(page, 'finds');
    assert.deepEqual(await page.evaluate(() => Object.keys(localStorage).sort()), before);
    assert.equal(await raw('personal-playground:appearance'), null);
    assert.deepEqual(pageErrors, []);
  }));

  test(`moving between destinations marks the current one, focuses its heading, and Back returns (${label})`, scenario({ viewport, time: AFTER_ISSUE_THREE }, async ({ page, open }) => {
    await stubImages(page);
    await open('preview/playground');
    await view(page, 'home');
    const nav = page.locator(label === 'desktop' ? 'nav.pg-nav-top' : 'nav.pg-nav-bottom');
    await nav.locator('a[data-tab-link="go-out"]').click();
    await view(page, 'go-out');
    assert.equal(await nav.locator('a[aria-current="page"]').innerText(), 'Go out');
    assert.equal(await page.evaluate(() => document.activeElement?.textContent), 'The day is yours.');
    assert.equal(await page.evaluate(() => window.scrollY), 0);
    assert.match(page.url(), /#\/preview\/playground\?tab=go-out$/);
    // Existing functionality, reached in today's app and labelled as such.
    const links = page.locator('[data-interim="go-out"] a');
    assert.deepEqual(await links.evaluateAll((as) => as.map((a) => a.getAttribute('href'))), ['#/local', '#/pulse', '#/plan', '#/discover']);
    assert.deepEqual(await page.locator('[data-interim="go-out"] .pg-go-note').allInnerTexts(), ['Current app', 'Current app', 'Current app', 'Current app']);
    // Keyboard: the next destination by Enter.
    await nav.locator('a[data-tab-link="finds"]').focus();
    await page.keyboard.press('Enter');
    await view(page, 'finds');
    assert.equal(await page.evaluate(() => document.activeElement?.textContent), 'Things worth keeping.');
    await page.goBack();
    await view(page, 'go-out');
    await page.goBack();
    await view(page, 'home');
    assert.equal(await nav.locator('a[aria-current="page"]').innerText(), 'Home');
    assert.equal(await overflow(page), 0);
  }));
}

test('scheduled Drop content waits for its date: on 21 November, issue 3 entries are not shown', scenario({}, async ({ page, open }) => {
  await stubImages(page);
  await open('preview/playground');
  await view(page, 'home');
  assert.deepEqual(await entries(page), ['daigo', 'dreamcast', 'lion', 'dojo', 'vmu']);
  assert.equal(await page.locator('img[src*="img-mf-doom-2011"], img[src*="img-shing02-bpm-2011"]').count(), 0);
}));

test('the skip link moves focus to the issue; an unknown tab shows Home', scenario({ viewport: MOBILE, time: AFTER_ISSUE_THREE }, async ({ page, open }) => {
  await stubImages(page);
  await open('preview/playground?tab=nope');
  await view(page, 'home');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement?.textContent), 'Skip to the issue');
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => document.activeElement?.id), 'main');
}));

test('the picture is part of the link: clicking Daigo’s photograph opens Evo Moment #37; credits stay separately clickable', scenario({ time: AFTER_ISSUE_THREE }, async ({ page, open }) => {
  await stubImages(page);
  await open('preview/playground');
  await view(page, 'home');
  // A credit link is above the object's target area (not swallowed by it).
  const credit = page.locator('[data-credits~="img-daigo-evo-2011"] a').first();
  await credit.scrollIntoViewIfNeeded();
  assert.equal(await credit.evaluate((a) => document.elementFromPoint(a.getBoundingClientRect().x + 3, a.getBoundingClientRect().y + 3) === a), true);
  // A visitor clicks the photograph itself; the object's link covers it, by design.
  const photo = page.locator('[data-entry="daigo"] .pg-print-1');
  await photo.scrollIntoViewIfNeeded();
  const box = (await photo.boundingBox())!;
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForFunction(() => location.hash === '#/preview/playground?d=evo-moment-37');
  await page.waitForFunction(() => document.querySelector('[data-discovery]') !== null);
  await page.goBack();
  await view(page, 'home');
  // Keyboard: the object link takes focus, and the whole object shows the focus ring.
  await page.locator('h1').focus();
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement?.closest('[data-entry]')?.getAttribute('data-entry')), 'daigo', 'the next stop after the greeting is the featured object');
  const ring = await page.locator('[data-entry="daigo"]').evaluate((e) => getComputedStyle(e).outlineStyle);
  assert.equal(ring, 'solid');
}));
