/**
 * Creative Build 02, The Art of Wandering, in a real browser:
 *  - Resting cues: the Home cover lines and direction cards carry an arrow, the vibe entries
 *    carry the dice, and every other discovery in the Living preview index carries an arrow.
 *    They are visible without hovering, decorative (hidden from assistive technology), and the
 *    links' and buttons' accessible names are unchanged.
 *  - Metadata vs controls: tags are drawn without a box; Save, Follow the thread and the
 *    reaction buttons keep a visible boundary. A place's status keeps its icon and words.
 *  - Phone orientation: on a section without its own tab, the top bar names it; "More" is still
 *    a menu button (its name, expanded state and menu are unchanged) and is described by it.
 *  - Behaviour is preserved: cover lines navigate, a vibe still rolls a pick, a reaction still
 *    toggles.
 * Focused, semantic checks rather than a universal computed-style rule.
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Locator, Page } from 'playwright-core';
import { browserSuite, MOBILE, scenario } from './helpers/harness.ts';

browserSuite();

/** A visible, decorative cue inside `scope`: rendered with a size, and hidden from assistive technology. */
async function cueOf(scope: Locator, selector: string) {
  const cue = scope.locator(selector);
  assert.equal(await cue.count(), 1, `one cue in ${await scope.evaluate((e) => e.outerHTML.slice(0, 80))}`);
  const box = await cue.boundingBox();
  assert.ok(box && box.width > 0 && box.height > 0, 'the cue is drawn');
  assert.equal(await cue.getAttribute('aria-hidden'), 'true', 'the cue is decorative');
  return cue;
}
const visible = (l: Locator) => l.evaluate((e) => getComputedStyle(e).visibility !== 'hidden' && (e as HTMLElement).offsetParent !== null);

for (const [label, viewport] of [['desktop', undefined], ['phone', MOBILE]] as const) {
  test(`Home: cover lines, direction cards and vibes carry a resting cue; names unchanged (${label})`, scenario({ viewport }, async ({ page, open }) => {
    await open('');
    // The Drop line appears once its data has loaded (the Pulse line only when something is on today).
    await page.locator('[data-home-area="cover"] a.cover-line[href="#/drop"]').waitFor();
    const lines = page.locator('[data-home-area="cover"] a.cover-line');
    assert.ok((await lines.count()) >= 2);
    for (const line of await lines.all()) {
      await cueOf(line, '.wander-cue');
      // The accessible name is the line's words: no arrow, no extra text.
      const name = await line.evaluate((a) => (a as HTMLElement).innerText.replace(/\s+/g, ' ').trim());
      assert.doesNotMatch(name, /→|arrow/i);
    }
    const paths = page.locator('nav[aria-label="Discovery paths"] a');
    assert.equal(await paths.count(), 4);
    for (const p of await paths.all()) await cueOf(p, '.wander-cue');
    // Vibes are buttons that roll a pick, so their cue is the dice, and they stay buttons.
    const vibes = page.locator('[data-home-area="go-wander"] ol > li button[aria-pressed]');
    assert.ok((await vibes.count()) >= 6);
    for (const v of await vibes.all()) await cueOf(v, '.wander-cue');
    // Behaviour unchanged: a vibe still rolls a pick.
    await vibes.first().click();
    assert.equal(await vibes.first().getAttribute('aria-pressed'), 'true');
    await page.getByRole('button', { name: /^Another / }).waitFor();
    // A cover line still navigates.
    await page.locator('[data-home-area="cover"] a.cover-line[href="#/collection"]').click();
    await page.waitForFunction(() => location.hash === '#/collection');
  }));

  test(`Living preview: every other discovery in the index carries an arrow; the current one doesn't (${label})`, scenario({ viewport }, async ({ page, open }) => {
    await open('preview/living?d=jazz-kissa');
    await page.waitForFunction(() => document.querySelector('main')?.getAttribute('data-living-view') === 'found');
    const links = page.locator('.living-index a.living-index-entry');
    // Every record in the preview file except the current one (the count follows the build day).
    const file = JSON.parse(await page.evaluate(() => fetch('/personal-playground/data/preview/living.json').then((r) => r.text()))) as { discoveries: unknown[] };
    assert.ok(file.discoveries.length >= 8);
    assert.equal(await links.count(), file.discoveries.length - 1);
    for (const a of await links.all()) {
      await cueOf(a, '.living-index-go');
      assert.doesNotMatch((await a.getAttribute('aria-label')) ?? '', /→/);
    }
    assert.equal(await page.locator('.living-index [aria-current="page"] .living-index-go').count(), 0);
    // Keyboard: the entries are still links you can reach and follow.
    await links.first().focus();
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => /d=arboreal-serenade/.test(location.hash));
  }));
}

test('Drop: tags are unboxed metadata; Save, Follow the thread and reactions stay bordered controls; a reaction still toggles', scenario({ time: '2026-11-28T15:00:00-05:00' }, async ({ page, open }) => {
  await open('drop');
  const item = page.locator('section[aria-labelledby="drop-madlib-shades-of-blue"]');
  await item.waitFor();
  const border = (l: Locator) => l.evaluate((e) => parseFloat(getComputedStyle(e).borderTopWidth) + parseFloat(getComputedStyle(e).borderLeftWidth));
  const tags = item.locator('.tag');
  assert.ok((await tags.count()) >= 3);
  for (const t of await tags.all()) assert.equal(await border(t), 0, 'a tag has no box');
  const actions = item.locator('[data-drop-actions]');
  assert.ok(await visible(actions));
  const controls = item.locator('[data-drop-actions] button, [role="group"] button');
  assert.ok((await controls.count()) >= 4, 'Save, Follow the thread and the reactions');
  for (const c of await controls.all()) assert.ok((await border(c)) > 0, `${await c.innerText()}: a control keeps its boundary`);
  // The reaction buttons' boundary is the tested control colour, not the decorative rule.
  const reaction = item.getByRole('group', { name: /Your reaction/ }).getByRole('button').first();
  const [boundary, rule] = await reaction.evaluate((b) => [getComputedStyle(b).borderTopColor, getComputedStyle(document.documentElement).getPropertyValue('--pp-line').trim()]);
  assert.notEqual(boundary, `rgb(${rule.replace(/ /g, ', ')})`);
  await reaction.click();
  assert.equal(await reaction.getAttribute('aria-pressed'), 'true', 'still toggles');
}));

test('Local: a place status is unboxed but keeps its icon and words', scenario({}, async ({ page, open }) => {
  await open('local');
  const verified = page.locator('[data-status="verified"]').first();
  await verified.waitFor();
  assert.match(await verified.innerText(), /Verified/i);
  assert.equal(await verified.locator('svg').count(), 1, 'an icon, not colour alone');
  const check = page.locator('[data-status="check"]').first();
  assert.match(await check.innerText(), /Confirm before visiting/i);
  assert.equal(await check.locator('svg').count(), 1);
  assert.equal(await check.evaluate((e) => parseFloat(getComputedStyle(e).borderTopWidth)), 0);
}));

async function moreButton(page: Page) {
  return page.locator('nav[data-shell="tabbar"] button[aria-controls="more-menu"]');
}

test('phone: a section without a tab is named in the top bar; More stays a menu button and is described by it', scenario({ viewport: MOBILE }, async ({ page, open }) => {
  for (const [route, name] of [['local', 'Local'], ['drop', 'Drop'], ['digital', 'Digital'], ['plan', 'Plan'], ['notes', 'Notes'], ['backup', 'Settings']] as const) {
    await open(route);
    const here = page.locator('[data-shell="here"]');
    await here.waitFor();
    assert.ok(await visible(here), `${route}: shown`);
    // Visible text is the section's name; the full phrase is for assistive technology.
    const shown = await here.evaluate((e) => [...e.childNodes].filter((n) => !(n instanceof HTMLElement && n.classList.contains('sr-only'))).map((n) => n.textContent).join('').trim());
    assert.equal(shown, name, route);
    assert.equal(await here.evaluate((e) => e.closest('a')), null, `${route}: plain text, not a link`);
    const more = await moreButton(page);
    assert.equal(await more.getAttribute('aria-describedby'), 'shell-here');
    assert.equal(await page.locator('#shell-here').textContent(), `You are in ${name}`);
    // Still the menu: same name, same expanded state, opens the same menu with the place marked.
    assert.equal((await more.innerText()).trim().toLowerCase(), 'more');
    assert.equal(await more.getAttribute('aria-expanded'), 'false');
  }
  await open('local');
  await (await moreButton(page)).click();
  const menu = page.locator('#more-menu');
  await menu.waitFor();
  assert.equal(await menu.locator('a[aria-current="page"]').getAttribute('href'), '#/local');
  await page.keyboard.press('Escape');
  await menu.waitFor({ state: 'detached' });
  // Sections with their own tab need no label.
  for (const route of ['', 'pulse', 'discover', 'collection']) {
    await open(route);
    assert.equal(await page.locator('[data-shell="here"]').count(), 0, `#/${route}`);
    assert.equal(await (await moreButton(page)).getAttribute('aria-describedby'), null);
  }
}));

test('desktop: the top-bar section label is not shown (the main navigation marks the page)', scenario({}, async ({ page, open }) => {
  await open('local');
  const here = page.locator('[data-shell="here"]');
  assert.equal(await here.count(), 1);
  assert.equal(await visible(here), false);
  assert.equal(await page.locator('nav[data-shell="nav"] a[aria-current="page"]').getAttribute('href'), '#/local');
}));

/** Where a cue is drawn and how it is transformed, read together. */
const where = (cue: Locator) => cue.evaluate((e) => ({ x: Math.round(e.getBoundingClientRect().left * 10) / 10, y: Math.round(e.getBoundingClientRect().top * 10) / 10, transform: getComputedStyle(e).transform }));

test('reduced motion: resting cues stay visible and stationary on hover and keyboard focus; normal motion still nudges them', scenario({}, async ({ page, open }) => {
  // Every scenario runs with prefers-reduced-motion: reduce (the harness default).
  assert.equal(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches), true);
  await open('');
  const line = page.locator('[data-home-area="cover"] a.cover-line[href="#/drop"]');
  await line.waitFor();
  const path = page.locator('nav[aria-label="Discovery paths"] a').first();
  const vibe = page.locator('[data-home-area="go-wander"] ol > li button[aria-pressed]').first();
  for (const [name, host] of [['cover line', line], ['direction card', path], ['vibe', vibe]] as const) {
    const cue = host.locator('.wander-cue');
    await host.scrollIntoViewIfNeeded();
    await page.mouse.move(0, 0);
    const rest = await where(cue);
    assert.ok(await visible(cue), `${name}: visible at rest`);
    await host.hover();
    assert.deepEqual(await where(cue), rest, `${name}: stationary on hover`);
    await page.mouse.move(0, 0);
    await host.focus();
    assert.equal(await host.evaluate((e) => e.matches(':focus-visible')), true, `${name}: keyboard-style focus`);
    assert.deepEqual(await where(cue), rest, `${name}: stationary on focus`);
    await host.blur();
  }

  await open('preview/living?d=jazz-kissa');
  await page.waitForFunction(() => document.querySelector('main')?.getAttribute('data-living-view') === 'found');
  const entry = page.locator('.living-index a.living-index-entry').first();
  const arrow = entry.locator('.living-index-go');
  await entry.scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  const rest = await where(arrow);
  assert.ok(await visible(arrow));
  // Still vertically centred in its entry.
  const [eb, ab] = await Promise.all([entry.boundingBox(), arrow.boundingBox()]);
  assert.ok(eb && ab && Math.abs(ab.y + ab.height / 2 - (eb.y + eb.height / 2)) <= 2, `centred: ${JSON.stringify({ eb, ab })}`);
  await entry.hover();
  assert.deepEqual(await where(arrow), rest, 'Living arrow: stationary on hover');
  await page.mouse.move(0, 0);
  await entry.focus();
  assert.equal(await entry.evaluate((e) => e.matches(':focus-visible')), true);
  assert.deepEqual(await where(arrow), rest, 'Living arrow: stationary on focus');

  // Normal motion keeps the nudge (and the Living arrow keeps its vertical centring while it moves).
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await entry.blur();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(250);
  const restNormal = await where(arrow);
  await entry.hover();
  await page.waitForTimeout(250);
  const moved = await where(arrow);
  assert.ok(moved.x > restNormal.x + 2 && Math.abs(moved.y - restNormal.y) < 0.5, `normal motion nudges right only: ${JSON.stringify({ restNormal, moved })}`);
  await open('');
  await line.waitFor();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(250);
  const lineRest = await where(line.locator('.wander-cue'));
  await line.hover();
  await page.waitForTimeout(250);
  assert.ok((await where(line.locator('.wander-cue'))).x > lineRest.x + 2, 'normal motion: the cover-line arrow nudges');
}));
