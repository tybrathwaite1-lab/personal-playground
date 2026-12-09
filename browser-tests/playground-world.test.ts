/**
 * The Connected World (Creative Integration Assignment 03), in a real browser: a discovery in the
 * unlisted Playground preview (#/preview/playground?d=<id>) and its Living Constellation.
 *  - Home's Nujabes, Madvillain and Dreamcast objects enter the connected world.
 *  - Stars are links: chosen by pointer, keyboard and touch; the sky recentres on arrival.
 *  - Browser Back and Forward stay the browser's, through a journey that loops; the visual
 *    trail is separate and only ever shortens on a revisit.
 *  - Direct links and reloads start without a trail; quiet corners (one or no connection) read
 *    as places to rest; scheduled and unknown discoveries are simply not there.
 *  - Look closer opens in place; Save writes the Weekly Drop's own saved record.
 *  - At 360 px, star targets never overlap and labels stay readable.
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
const NARROW = { width: 360, height: 740 };

const at = (page: Page, id: string) => page.waitForFunction((x) => document.querySelector('[data-discovery]')?.getAttribute('data-discovery') === x, id);
const view = (page: Page, v: string) => page.waitForFunction((x) => document.querySelector('main')?.getAttribute('data-playground-view') === x, v);
const stars = (page: Page) => page.evaluate(() => [...document.querySelectorAll('a.pg-star')].map((a) => a.getAttribute('data-star')));
const trail = (page: Page) => page.evaluate(() => [...document.querySelectorAll('.pg-trail li')].map((l) => (l.textContent ?? '').trim()));
const back = (page: Page) => page.evaluate(() => [...document.querySelectorAll('.pg-back a')].map((a) => a.getAttribute('data-back')));
const focused = (page: Page) => page.evaluate(() => document.activeElement?.id ?? '');
const histLen = (page: Page) => page.evaluate(() => history.length);
async function choose(page: Page, id: string) {
  const star = page.locator(`a.pg-star[data-star="${id}"]`);
  await star.evaluate((e) => e.scrollIntoView({ block: 'center' }));
  await star.click();
  await at(page, id);
}

for (const [label, viewport] of [['desktop', undefined], ['phone', MOBILE]] as const) {
  test(`Home’s Nujabes object opens the connected world; a star leads on and the sky recentres (${label})`, scenario({ viewport, time: AFTER_ISSUE_THREE }, async ({ page, open, pageErrors }) => {
    await stubImages(page);
    await open('preview/playground');
    await view(page, 'home');
    // The three Drop-backed objects on Home now enter this preview.
    for (const [entry, d] of [
      ['madvillain', 'madlib-shades-of-blue'],
      ['dreamcast', 'dreamcast-today'],
      ['nujabes', 'nujabes-champloo'],
    ])
      assert.equal(await page.locator(`[data-entry="${entry}"] a.pg-obj-link`).getAttribute('href'), `#/preview/playground?d=${d}`);
    assert.equal(await page.locator('[data-entry="nujabes"] .pg-go-note').count(), 0, 'no "current app" note: it stays in the preview');
    await page.locator('[data-entry="nujabes"] a.pg-obj-link').evaluate((e) => e.scrollIntoView({ block: 'center' }));
    await page.locator('[data-entry="nujabes"] a.pg-obj-link').click();
    await at(page, 'nujabes-champloo');
    assert.match(page.url(), /#\/preview\/playground\?d=nujabes-champloo$/);
    assert.equal(await page.title(), 'Nujabes and the Samurai Champloo Thread (preview) — Personal Playground');
    assert.equal(await page.locator('meta[name="robots"][content="noindex, nofollow"]').count(), 1);
    assert.equal(await focused(page), 'pg-h-disc', 'focus moves to the discovery');
    assert.equal(await page.evaluate(() => window.scrollY), 0);
    // A crossroads: five authored connections, one of them an editorial association.
    assert.equal(await page.locator('[data-discovery]').getAttribute('data-place'), 'crossroads');
    assert.deepEqual(await stars(page), ['samurai-champloo', 'shing02', 'shinichiro-watanabe', 'madlib-shades-of-blue', 'shing02-luvsic']);
    assert.equal(await page.locator('a.pg-star[data-basis="editorial"]').getAttribute('data-star'), 'madlib-shades-of-blue');
    assert.match(await page.locator('[data-thread="madlib-shades-of-blue"]').innerText(), /Our pairing: two producers who turned jazz records into hip-hop\.\s*Editorial association/);
    assert.match(await page.locator('[data-thread="samurai-champloo"]').innerText(), /Nujabes co-wrote the Samurai Champloo soundtrack \(2004\)\.\s*Documented/);
    // Each star is described by its own note; the same links are offered in words.
    assert.equal(await page.locator('a.pg-star[data-star="shing02"]').getAttribute('aria-describedby'), 'pg-t-shing02');
    assert.equal(await page.locator('#pg-t-shing02').count(), 1);
    assert.deepEqual(await page.locator('.pg-threads a').evaluateAll((as) => as.map((a) => a.getAttribute('href'))), [
      '#/preview/playground?d=samurai-champloo',
      '#/preview/playground?d=shing02',
      '#/preview/playground?d=shinichiro-watanabe',
      '#/preview/playground?d=madlib-shades-of-blue',
      '#/preview/playground?d=shing02-luvsic',
    ]);
    // No tab is "current" inside a discovery; the way home is always there.
    assert.equal(await page.locator('nav.pg-nav a[aria-current]').count(), 0);
    assert.deepEqual(await back(page), ['home']);
    // Into anime: a thread object, presented in type (no photograph of it is cleared).
    await choose(page, 'samurai-champloo');
    assert.equal(await page.locator('.pg-disc-head').getAttribute('data-visual'), 'type');
    assert.equal(await page.locator('.pg-disc-head img').count(), 0, 'no empty image or stand-in');
    assert.equal(await page.locator('.pg-kicker').first().innerText(), 'Anime series · 2004');
    assert.equal(await page.locator('[data-keep]').count(), 0, 'nothing to save on a thread object');
    assert.equal(await page.locator('.pg-closer').count(), 0, 'and no empty Look closer');
    assert.equal(await page.locator('a[data-reference]').getAttribute('href'), 'https://en.wikipedia.org/wiki/Samurai_Champloo');
    // Recentred: Samurai Champloo at the centre, Nujabes now one of its stars (already seen).
    assert.equal(await page.locator('.pg-star-centre').innerText(), 'Samurai Champloo');
    // Since Assignment 04 Ghost Dog leads on from here too (an editorial association).
    assert.deepEqual(await stars(page), ['shinichiro-watanabe', 'nujabes-champloo', 'ghost-dog']);
    assert.equal(await page.locator('a.pg-star[data-star="ghost-dog"]').getAttribute('data-basis'), 'editorial');
    assert.equal(await page.locator('a.pg-star[data-star="nujabes-champloo"]').getAttribute('data-seen'), '');
    assert.equal(await page.locator('a.pg-star[data-star="shinichiro-watanabe"]').getAttribute('data-seen'), null);
    assert.deepEqual(await trail(page), ['Home', 'Nujabes and the Samurai Champloo Thread']);
    assert.deepEqual(await back(page), ['previous', 'home']);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), 0);
    assert.deepEqual(pageErrors, []);
  }));
}

test('Back and Forward through a journey that loops: the browser’s history is untouched; the trail only shortens', scenario({ time: AFTER_ISSUE_THREE }, async ({ page, open }) => {
  await stubImages(page);
  await open('preview/playground?d=nujabes-champloo');
  await at(page, 'nujabes-champloo');
  const start = await histLen(page);
  await choose(page, 'shing02');
  await choose(page, 'shing02-luvsic');
  assert.deepEqual(await trail(page), ['Home', 'Nujabes and the Samurai Champloo Thread', 'Shing02']);
  assert.deepEqual(await back(page), ['previous', 'origin', 'home']);
  // Back where it started, by another path: the trail shortens; Back still has every step.
  await choose(page, 'nujabes-champloo');
  assert.deepEqual(await trail(page), ['Home']);
  assert.deepEqual(await page.locator('a.pg-star[data-seen]').evaluateAll((as) => as.map((a) => a.getAttribute('data-star')).sort()), ['shing02', 'shing02-luvsic'], 'familiar, quietly');
  assert.equal(await histLen(page), start + 3, 'one history entry per move, none rewritten');
  for (const id of ['shing02-luvsic', 'shing02', 'nujabes-champloo']) {
    await page.goBack();
    await at(page, id);
    assert.equal(await focused(page), 'pg-h-disc');
  }
  for (const id of ['shing02', 'shing02-luvsic', 'nujabes-champloo']) {
    await page.goForward();
    await at(page, id);
  }
  assert.equal(await histLen(page), start + 3, 'Back and Forward add nothing');
  // The trail's links are ordinary moves (new entries); the browser's Back still retraces.
  await choose(page, 'madlib-shades-of-blue');
  await page.locator('.pg-trail a', { hasText: 'Nujabes and the Samurai Champloo Thread' }).click();
  await at(page, 'nujabes-champloo');
  await page.goBack();
  await at(page, 'madlib-shades-of-blue');
  // Home, then Back into the world again.
  await page.locator('.pg-back a[data-back="home"]').click();
  await view(page, 'home');
  assert.equal(await focused(page), 'pg-hello');
  await page.goBack();
  await at(page, 'madlib-shades-of-blue');
  assert.deepEqual(await trail(page), ['Home'], 'from Home, a new trail');
}));

test('a natural endpoint with one connection: Phantasy Star Online stands on its own, with the way back and Home', scenario({ time: AFTER_ISSUE_THREE }, async ({ page, open }) => {
  await stubImages(page);
  await open('preview/playground?d=dreamcast');
  await at(page, 'dreamcast');
  await choose(page, 'phantasy-star-online');
  assert.equal(await page.locator('[data-discovery]').getAttribute('data-place'), 'quiet');
  assert.equal(await page.locator('#pg-h-sky').innerText(), 'A quiet corner');
  assert.equal(await page.locator('.pg-sky-note').innerText(), 'The only thread here is the one you followed in.');
  assert.deepEqual(await stars(page), ['dreamcast']);
  assert.deepEqual(await back(page), ['previous', 'home']);
  assert.match(await page.locator('.pg-back a[data-back="previous"]').innerText(), /Back to Sega Dreamcast$/);
  // Nothing recommends more: no counts, no progress, no "next".
  assert.doesNotMatch(await page.locator('main').innerText(), /\d+%|complete|streak|achievement|recommended|up next/i);
  // Arrived directly (a shared link, or a reload): just this place, and Home.
  await page.reload();
  await at(page, 'phantasy-star-online');
  assert.deepEqual(await trail(page), ['Home']);
  assert.deepEqual(await back(page), ['home']);
  assert.equal(await page.locator('.pg-sky-note').innerText(), 'One thread leads on from here.');
}));

test('MF DOOM: since Assignment 04 a path, not an endpoint; Rammellzee leads on, and his photograph keeps its credit', scenario({ time: AFTER_ISSUE_THREE }, async ({ page, open }) => {
  await stubImages(page);
  await open('preview/playground?d=madlib');
  await at(page, 'madlib');
  await choose(page, 'mf-doom');
  assert.equal(await page.locator('[data-discovery]').getAttribute('data-place'), 'paths');
  assert.deepEqual((await stars(page)).sort(), ['madlib', 'rammellzee']);
  assert.equal(await page.locator('a.pg-star[data-star="rammellzee"]').getAttribute('data-basis'), 'editorial', 'an association, labelled as ours');
  const caption = page.locator('.pg-disc-head figcaption');
  assert.match(await caption.innerText(), /MF DOOM performing in his mask.*possan.*CC BY 2\.0/s);
  assert.equal(await page.locator('.pg-disc-head [data-image="img-mf-doom-2011"]').count(), 1);
  // A standalone record from the public file, with no new image.
  await choose(page, 'rammellzee');
  assert.equal(await page.locator('.pg-disc-head img').count(), 0);
}));

test('a discovery with no connections reads as a quiet corner, not an error (fixture)', scenario({ time: AFTER_ISSUE_THREE }, async ({ page, open }) => {
  // No live discovery is fully alone today, so a fixture stands in: one published item, no relations.
  const fixture = {
    generatedAt: '2026-12-01T00:00:00Z',
    editions: [
      {
        schemaVersion: 1,
        issue: 1,
        slug: 'fixture',
        title: 'Fixture',
        theme: 'Fixture',
        status: 'published',
        publishDate: '2026-12-01',
        intro: 'Intro.',
        featured: 'lonely',
        items: [{ id: 'lonely', column: 'listen', format: 'brief', title: 'A Lonely Record', dek: 'A record with nothing around it.', body: ['Body.'], why: 'Why.', freshness: 'archive', depth: 'accessible', tags: [], sources: [] }],
      },
    ],
    nodes: [],
  };
  await page.route(/\/data\/drop\.json/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(fixture) }));
  await open('preview/playground?d=lonely');
  await at(page, 'lonely');
  assert.equal(await page.locator('[data-discovery]').getAttribute('data-place'), 'alone');
  assert.equal(await page.locator('#pg-h-sky').innerText(), 'A quiet corner');
  assert.equal(await page.locator('.pg-sky-note').innerText(), 'Nothing else connects here. It stands on its own.');
  assert.equal(await page.locator('a.pg-star').count(), 0);
  assert.equal(await page.locator('.pg-threads').count(), 0);
  assert.equal(await page.locator('.pg-star-centre').innerText(), 'A Lonely Record');
  assert.deepEqual(await back(page), ['home']);
  assert.doesNotMatch(await page.locator('main').innerText(), /error|not found|missing|unavailable/i);
}));

test('scheduled and unknown discoveries are simply not here; a star never leads to them', scenario({}, async ({ page, open }) => {
  // The harness clock: 21 November, before Issue 3 (27 November).
  await stubImages(page);
  for (const d of ['nujabes-champloo', 'no-such-discovery', 'BAD%20id']) {
    await open(`preview/playground?d=${d}`);
    await view(page, 'missing');
    assert.equal(await page.locator('h1').innerText(), 'Nothing by that name here.');
    assert.equal(await page.title(), 'Not here (preview) — Personal Playground');
    assert.doesNotMatch(await page.locator('main').innerText(), /Nujabes|scheduled|coming|27 November/i);
  }
  await open('preview/playground?d=samurai-champloo');
  await at(page, 'samurai-champloo');
  assert.deepEqual(await stars(page), ['shinichiro-watanabe'], 'its star to the scheduled feature waits too');
  // Home's Nujabes object is hidden until then as well.
  await open('preview/playground');
  await view(page, 'home');
  assert.equal(await page.locator('[data-entry="nujabes"]').count(), 0);
}));

test('Look closer opens in place, keeps focus and the address; Save keeps the Weekly Drop record and survives a reload', scenario({ time: AFTER_ISSUE_THREE }, async ({ page, open, stored }) => {
  await stubImages(page);
  await open('preview/playground?d=nujabes-champloo');
  await at(page, 'nujabes-champloo');
  const url = page.url();
  const len = await histLen(page);
  const closer = page.locator('.pg-closer');
  assert.equal(await closer.getAttribute('aria-expanded'), 'false');
  assert.equal(await page.locator('[data-more]').isVisible(), false);
  await closer.focus();
  await page.keyboard.press('Enter');
  assert.equal(await closer.getAttribute('aria-expanded'), 'true');
  assert.equal(await page.locator('[data-more]').isVisible(), true);
  assert.match(await page.locator('[data-more]').innerText(), /Jun Seba ran a record shop/);
  assert.deepEqual(await page.locator('[data-more] .pg-more-sources a').evaluateAll((as) => as.map((a) => a.textContent)), ['Wikipedia: Nujabes', 'Wikipedia: Samurai Champloo']);
  assert.equal(await page.evaluate(() => document.activeElement?.className), 'pg-closer', 'focus stays on the control');
  assert.equal(page.url(), url);
  assert.equal(await histLen(page), len);
  assert.equal(await page.locator('a.pg-star').count(), 5, 'the sky is still there to carry on');
  // Save: off by default, then the same record the Weekly Drop page keeps.
  assert.equal(await stored().then((d) => (d?.saved as unknown[] | undefined)?.length ?? 0), 0);
  const save = page.locator('[data-keep] button');
  assert.equal(await save.getAttribute('aria-pressed'), 'false');
  await save.click();
  assert.equal(await save.getAttribute('aria-pressed'), 'true');
  const saved = (await stored())!.saved as Record<string, unknown>[];
  assert.equal(saved.length, 1);
  assert.deepEqual(
    { kind: saved[0].kind, refId: saved[0].refId, title: saved[0].title, subtitle: saved[0].subtitle, url: saved[0].url },
    {
      kind: 'drop',
      refId: 'nujabes-champloo',
      title: 'Nujabes and the Samurai Champloo Thread',
      subtitle: 'The Listen · How a Shibuya record-shop owner made jazz-rap the sound of an anime — and of a generation of late nights.',
      url: 'https://en.wikipedia.org/wiki/Nujabes',
    },
  );
  await page.reload();
  await at(page, 'nujabes-champloo');
  assert.equal(await page.locator('[data-keep] button').getAttribute('aria-pressed'), 'true');
  // It is the same item in the current app's collection.
  await open('collection');
  await page.getByText('Nujabes and the Samurai Champloo Thread').first().waitFor();
}));

test('keyboard: Tab reaches each star, Enter moves there; the focus ring is visible on the star', scenario({ time: AFTER_ISSUE_THREE }, async ({ page, open }) => {
  await stubImages(page);
  await open('preview/playground?d=madlib-shades-of-blue');
  await at(page, 'madlib-shades-of-blue');
  const first = page.locator('a.pg-star').first();
  await first.focus();
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('data-star')), 'madlib');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('data-star')), 'blue-note', 'stars in order');
  await page.keyboard.press('Shift+Tab');
  const ring = await first.evaluate((a) => getComputedStyle(a).outlineStyle);
  assert.equal(ring, 'solid');
  await page.keyboard.press('Enter');
  await at(page, 'madlib');
  assert.equal(await focused(page), 'pg-h-disc');
}));

test('touch at 360 px: stars are tappable, never overlap, and their labels stay readable', scenario({ viewport: NARROW, time: AFTER_ISSUE_THREE, touch: true }, async ({ page, open }) => {
  await stubImages(page);
  for (const id of ['nujabes-champloo', 'dreamcast', 'madlib-shades-of-blue', 'shing02', 'mf-doom', 'jet-set-radio']) {
    await open(`preview/playground?d=${id}`);
    await at(page, id);
    const boxes = await page.locator('a.pg-star').evaluateAll((as) =>
      as.map((a) => {
        const r = a.getBoundingClientRect();
        const label = a.querySelector('.pg-star-label')!;
        return { id: a.getAttribute('data-star'), l: r.left, r: r.right, t: r.top, b: r.bottom, w: r.width, h: r.height, font: parseFloat(getComputedStyle(label).fontSize), sky: a.closest('.pg-sky')!.getBoundingClientRect().width };
      }),
    );
    for (const x of boxes) {
      assert.ok(x.w >= 44 && x.h >= 44, `${id} → ${x.id}: a 44 px target (${x.w}×${x.h})`);
      assert.ok(x.font >= 13, `${id} → ${x.id}: readable label (${x.font}px)`);
      assert.ok(x.l >= 0 && x.r <= 360, `${id} → ${x.id}: on screen (${x.l}–${x.r})`);
    }
    for (let i = 0; i < boxes.length; i++)
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i];
        const b = boxes[j];
        assert.ok(!(a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b), `${id}: ${a.id} and ${b.id} overlap`);
      }
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), 0, `${id}: no overflow`);
  }
  // A tap on a star moves there.
  await open('preview/playground?d=madlib');
  await at(page, 'madlib');
  const star = page.locator('a.pg-star[data-star="mf-doom"]');
  await star.evaluate((e) => e.scrollIntoView({ block: 'center' }));
  await star.tap();
  await at(page, 'mf-doom');
  // Reduced motion: the stars appear without animation.
  assert.equal(await page.locator('a.pg-star').first().evaluate((a) => getComputedStyle(a).animationName), 'none');
}));

test('Look closer starts collapsed on every discovery: open on one, move to another, come back (review of PR #66)', scenario({ time: AFTER_ISSUE_THREE }, async ({ page, open }) => {
  await stubImages(page);
  await open('preview/playground?d=nujabes-champloo');
  await at(page, 'nujabes-champloo');
  await page.locator('.pg-closer').click();
  assert.equal(await page.locator('.pg-closer').getAttribute('aria-expanded'), 'true');
  assert.equal(await page.locator('[data-more]').isVisible(), true);
  // Another Drop discovery begins collapsed.
  await choose(page, 'madlib-shades-of-blue');
  assert.equal(await page.locator('.pg-closer').getAttribute('aria-expanded'), 'false');
  assert.equal(await page.locator('[data-more]').isVisible(), false);
  assert.equal(await page.locator('.pg-closer').innerText(), 'Look closer');
  // Back to the first: also collapsed (the open state is not remembered between discoveries).
  await page.goBack();
  await at(page, 'nujabes-champloo');
  assert.equal(await page.locator('.pg-closer').getAttribute('aria-expanded'), 'false');
  assert.equal(await page.locator('[data-more]').isVisible(), false);
  // Forward again: still collapsed.
  await page.goForward();
  await at(page, 'madlib-shades-of-blue');
  assert.equal(await page.locator('.pg-closer').getAttribute('aria-expanded'), 'false');
}));

test('a pair with a documented and an editorial claim: each side’s note, label, star and line agree (fixture, review of PR #66)', scenario({ time: AFTER_ISSUE_THREE }, async ({ page, open }) => {
  const fixture = {
    generatedAt: '2026-12-01T00:00:00Z',
    editions: [],
    nodes: [
      { id: 'pair-a', title: 'Pair A', type: 'artist', summary: 'A.', related: [{ to: 'pair-b', relation: 'kindred spirit', note: 'Our pairing: an editorial hunch.', basis: 'editorial' }] },
      { id: 'pair-b', title: 'Pair B', type: 'artist', summary: 'B.', related: [{ to: 'pair-a', relation: 'sampled', note: 'B sampled A on record.', basis: 'fact' }] },
    ],
  };
  await page.route(/\/data\/drop\.json/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(fixture) }));
  const seen = async () =>
    page.evaluate(() => ({
      star: document.querySelector('a.pg-star')?.getAttribute('data-basis'),
      line: document.querySelector('.pg-sky-lines line')?.getAttribute('data-basis'),
      thread: document.querySelector('.pg-threads li')?.getAttribute('data-basis'),
      note: document.querySelector('.pg-thread-note')?.textContent?.trim(),
    }));
  await open('preview/playground?d=pair-a');
  await at(page, 'pair-a');
  assert.deepEqual(await seen(), { star: 'editorial', line: 'editorial', thread: 'editorial', note: 'Our pairing: an editorial hunch. Editorial association' });
  await choose(page, 'pair-b');
  assert.deepEqual(await seen(), { star: 'fact', line: 'fact', thread: 'fact', note: 'B sampled A on record. Documented' });
}));
