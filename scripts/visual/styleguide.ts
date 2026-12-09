/**
 * Style-guide evidence (Sprint 02 PR 2): screenshots and checks for the hidden #/styleguide
 * route at mobile and desktop widths. Separate from the standard screenshot harness and its
 * publisher (whose matrix and security policy are unchanged); it reuses the harness's static
 * server, overflow measurement and keyboard verifier read-only.
 *
 * Output (--out, default styleguide-out):
 *   <w>/full.jpg, <w>/fold.jpg, <w>/<section-or-composition>.jpg, <w>/focus-*.jpg,
 *   reduced-motion/<w>.jpg, report.json, REPORT.md
 * Checks: axe (WCAG A/AA, all impacts), horizontal overflow, page errors, keyboard, focus
 * visibility, reduced motion, decorative layers hidden, and the Caveat font's loading and
 * transfer size (loaded by the style guide, never by the app shell).
 * Creative Slice 01: the homepage in each atmosphere (atmosphere/<state>-<w>.jpg and -fold.jpg),
 * with the same axe, overflow and page-error checks, counted as findings in strict mode.
 * Creative Slice 02: the Make It Yours prototype (#/preview/make-it-yours) in each state a
 * reviewer needs to see (prototype/<state>-<w>.jpg and -fold.jpg), with axe, overflow, broken
 * words in headings and page errors, counted as findings; and a bundle check that the prototype
 * is its own chunk.
 * PR 3: the discovery experience preview (#/preview/living?d=<id>) for the five discoveries a
 * reviewer asked to see, the index and not-found states, at 360/390/768/1280 px and in three
 * atmospheres (living/<state>-<w>.jpg and -fold.jpg), with axe, overflow, broken words in
 * headings, page errors, image-free composition and the lazy chunk, all findings in strict mode.
 * Creative Slice 03 Phase 3.3: the shell in the default and every atmosphere colour set
 * (shell/<state>-<view>-<w>.jpg) with axe, overflow, page errors, the applied colours and the
 * Quiet Room serif's requests, counted as findings.
 *
 * Usage: npm run build && npx tsx scripts/visual/styleguide.ts [--out dir] [--strict]
 */
import { readFileSync } from 'node:fs';
import { mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, type Browser, type BrowserContext, type Page } from 'playwright-core';
import { AxeBuilder } from '@axe-core/playwright';
import { FROZEN_TIME, measureOverflow, serveDist, verifyKeyboard, type KeyCheck } from './run.ts';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const BASE = '/personal-playground/';
const WIDTHS: Record<number, number> = { 390: 844, 1280: 800 };
const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const FONT_BUDGET = 64 * 1024; // the one handwritten face, Latin bold
const opt = (n: string) => {
  const i = process.argv.indexOf(`--${n}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
};
const OUT = join(ROOT, opt('out') ?? 'styleguide-out');
const DIST = join(ROOT, opt('dist') ?? 'dist');

interface Check {
  name: string;
  pass: boolean;
  detail: string;
}

interface WidthResult {
  width: number;
  files: string[];
  overflowPx: number;
  offenders: string[];
  pageErrors: string[];
  axe: { id: string; impact: string | null; nodes: number; targets: string[] }[];
  keyboard: KeyCheck[];
  focus: { name: string; pass: boolean; detail: string }[];
  /** Activated in the browser: skip link, internal links, stray fragments, artwork recovery. */
  navigation: Check[];
  /** Measured in the browser: rendered colors of control states (hover, pressed, focus). */
  states: Check[];
  decor: { total: number; exposed: number };
  fonts: { caveatLoaded: boolean; caveatRequests: { url: string; bytes: number }[] };
}

/**
 * tsx (esbuild keepNames) wraps named functions in `__name(...)`; functions sent to the page via
 * evaluate() then need that helper in the browser too. It only labels functions.
 */
const NAME_SHIM = 'window.__name = window.__name || function (f) { return f; };';

async function newContext(browser: Browser, origin: string, width: number, reducedMotion: 'reduce' | 'no-preference', blocked: Set<string>) {
  const ctx = await browser.newContext({
    viewport: { width, height: WIDTHS[width] },
    deviceScaleFactor: 1,
    locale: 'en-US',
    timezoneId: 'America/New_York',
    reducedMotion,
    serviceWorkers: 'block',
  });
  await ctx.addInitScript(NAME_SHIM);
  await ctx.route('**/*', (route) => {
    const url = new URL(route.request().url());
    if (url.origin === origin) return route.continue();
    blocked.add(url.host);
    return route.abort('blockedbyclient');
  });
  return ctx;
}

async function open(ctx: BrowserContext, origin: string, hash: string, time: string = FROZEN_TIME) {
  const page = await ctx.newPage();
  const errors: string[] = [];
  const fontRequests: { url: string; bytes: number }[] = [];
  const serifRequests: string[] = [];
  page.on('request', (r) => /newsreader/i.test(r.url()) && serifRequests.push(r.url().replace(/^.*\//, '')));
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    const t = m.text();
    if (m.type() === 'error' && !/^Failed to load resource/.test(t) && /(^|\s)(Uncaught|[A-Za-z]*Error)\b/.test(t)) errors.push(t.split('\n')[0]);
  });
  page.on('response', async (r) => {
    if (/caveat/i.test(r.url())) fontRequests.push({ url: r.url().replace(/^.*\/assets\//, 'assets/'), bytes: (await r.body().catch(() => Buffer.alloc(0))).length });
  });
  await page.clock.setFixedTime(new Date(time));
  await page.goto(`${origin}${BASE}${hash}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await page.waitForTimeout(700); // let entrance and stamp animations finish
  return { page, errors, fontRequests, serifRequests };
}

/** Hide the app's fixed full-page grain so full-page screenshots aren't streaked. */
async function hideBodyGrain(page: Page) {
  await page.addStyleTag({ content: 'body::before{display:none!important}' });
}

async function capture(browser: Browser, origin: string, width: number, blocked: Set<string>): Promise<WidthResult> {
  const dir = join(OUT, String(width));
  await mkdir(dir, { recursive: true });
  const ctx = await newContext(browser, origin, width, 'no-preference', blocked);
  const { page, errors, fontRequests } = await open(ctx, origin, '#/styleguide');
  const files: string[] = [];
  const shot = async (name: string, take: (path: string) => Promise<unknown>) => {
    const path = join(dir, `${name}.jpg`);
    await take(path);
    files.push(`${width}/${name}.jpg`);
  };

  await shot('fold', (path) => page.screenshot({ path, type: 'jpeg', quality: 75 }));
  const axe = (await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze()).violations.map((v) => ({
    id: v.id,
    impact: v.impact ?? null,
    nodes: v.nodes.length,
    targets: v.nodes.slice(0, 5).map((n) => n.target.join(' ')),
  }));
  const { overflowPx, offenders } = await measureOverflow(page);
  const decor = await page.evaluate(() => {
    const all = Array.from(document.querySelectorAll('[data-decor]'));
    return { total: all.length, exposed: all.filter((el) => el.getAttribute('aria-hidden') !== 'true' || getComputedStyle(el).pointerEvents !== 'none').length };
  });
  const caveatLoaded = await page.evaluate(() => document.fonts.check('700 26px Caveat'));

  await hideBodyGrain(page);
  await shot('full', (path) => page.screenshot({ path, type: 'jpeg', quality: 62, fullPage: true }));
  // Each section and each composition on its own, for review at readable size.
  const parts = await page.$$eval('section[aria-labelledby], article[aria-labelledby], [role="group"][aria-labelledby]', (els) =>
    els.map((e) => e.getAttribute('aria-labelledby')).filter((x): x is string => Boolean(x)),
  );
  for (const id of parts) {
    const el = await page.$(`[aria-labelledby="${id}"]`);
    if (el) await shot(id.replace(/^sg-/, ''), (path) => el.screenshot({ path, type: 'jpeg', quality: 72 }));
  }

  // Focus: the keyboard verifier from the harness (skip link, order, indicator, Shift+Tab) …
  await page.evaluate(() => window.scrollTo(0, 0));
  const keyboard = (await verifyKeyboard(page)).checks;
  // … and a focused control of each kind on a light and a dark surface.
  const focus: WidthResult['focus'] = [];
  for (const [label, selector] of [
    ['cream-input', '[data-surface="cream"] .ui-input'],
    ['cobalt-chip', '[data-surface="cobalt"] .ui-chip'],
    ['mustard-primary', '[data-surface="mustard"] .ui-button-primary'],
  ] as const) {
    const el = page.locator(selector).first();
    await el.scrollIntoViewIfNeeded();
    await page.keyboard.press('Shift+Tab').catch(() => undefined);
    await el.focus();
    // Focus via keyboard semantics so :focus-visible applies to buttons as well.
    await page.keyboard.press('Shift');
    const ring = await el.evaluate((n) => {
      const s = getComputedStyle(n);
      return { outline: `${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor}`, visible: s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2, focused: document.activeElement === n };
    });
    focus.push({ name: `Focus ring on ${label}`, pass: ring.focused && ring.visible, detail: ring.outline });
    const form = el.locator('xpath=ancestor::*[@data-surface][1]');
    await shot(`focus-${label}`, (path) => form.screenshot({ path, type: 'jpeg', quality: 80 }));
  }
  const states = await controlStates(page);
  await ctx.close();
  const navigation = await navigationChecks(browser, origin, width, blocked);
  return {
    width,
    files,
    overflowPx,
    offenders,
    pageErrors: errors,
    axe,
    keyboard,
    focus,
    navigation,
    states,
    decor,
    fonts: { caveatLoaded, caveatRequests: fontRequests },
  };
}

/** Where the page is: route hash, whether the style guide is rendered, and what has focus. */
async function where(page: Page) {
  return page.evaluate(() => ({
    hash: location.hash,
    guide: document.querySelector('h1')?.textContent === 'Style guide',
    focused: document.activeElement?.id ?? '',
    title: document.title,
  }));
}

/**
 * Activate (not just focus) the skip link and every internal link, by keyboard and pointer, and
 * check the route, the page, focus and scroll; then a stray fragment, the app's own skip link,
 * and the failed-image recovery.
 */
async function navigationChecks(browser: Browser, origin: string, width: number, blocked: Set<string>): Promise<Check[]> {
  const checks: Check[] = [];
  const ctx = await newContext(browser, origin, width, 'reduce', blocked);
  const { page } = await open(ctx, origin, '#/styleguide');

  // Skip link: Tab to it, press Enter.
  await page.keyboard.press('Tab');
  const first = await page.evaluate(() => (document.activeElement as HTMLAnchorElement | null)?.dataset.inPageLink ?? '');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(200);
  let w = await where(page);
  checks.push({
    name: 'Skip link (keyboard Enter) moves focus to the content and keeps the route',
    pass: first === 'sg-main' && w.hash === '#/styleguide' && w.guide && w.focused === 'sg-main',
    detail: `first stop ${first || 'none'} → hash ${w.hash}, style guide ${w.guide ? 'shown' : 'GONE'}, focus #${w.focused}`,
  });

  // Every internal link: clicked, and the first one also by keyboard.
  const links = [...new Set(await page.$$eval('a[data-in-page-link]:not([data-in-page-link="sg-main"])', (as) => as.map((a) => (a as HTMLElement).dataset.inPageLink!)))];
  for (const [i, to] of links.entries()) {
    for (const how of i === 0 ? (['click', 'Enter'] as const) : (['click'] as const)) {
      await page.evaluate(() => window.scrollTo(0, 0));
      const link = page.locator(`a[data-in-page-link="${to}"]`).first();
      if (how === 'click') await link.click();
      else {
        await link.focus();
        await page.keyboard.press('Enter');
      }
      await page.waitForTimeout(200);
      w = await where(page);
      const top = await page.evaluate((id) => document.getElementById(id)?.getBoundingClientRect().top ?? NaN, to);
      checks.push({
        name: `Internal link to #${to} (${how})`,
        pass: w.hash === '#/styleguide' && w.guide && w.focused === to && top >= -2 && top < (WIDTHS[width] ?? 800),
        detail: `hash ${w.hash}, style guide ${w.guide ? 'shown' : 'GONE'}, focus #${w.focused}, target top ${Math.round(top)}px`,
      });
    }
  }
  if (links.length < 3) checks.push({ name: 'Internal links found', pass: false, detail: `${links.length}` });

  // A stray bare fragment (e.g. a link's default navigation) must not replace the route.
  await page.evaluate(() => {
    location.hash = '#sg-controls';
  });
  await page.waitForTimeout(200);
  w = await where(page);
  checks.push({ name: 'A bare #fragment keeps the style guide', pass: w.guide, detail: `hash ${w.hash}, style guide ${w.guide ? 'shown' : 'GONE'}` });

  // Failed image → replacement recovers.
  await page.evaluate(() => {
    location.hash = '#/styleguide';
  });
  await page.waitForTimeout(200);
  const demo = page.locator('[data-demo="artwork-recovery"]');
  await demo.scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  const before = await demo.evaluate((d) => ({ missing: Boolean(d.querySelector('[data-artwork="missing"]')), img: Boolean(d.querySelector('img')) }));
  await demo.getByRole('button', { name: 'Load a replacement' }).click();
  await page.waitForFunction(() => {
    const img = document.querySelector('[data-demo="artwork-recovery"] img') as HTMLImageElement | null;
    return Boolean(img && img.complete && img.naturalWidth > 0);
  }, undefined, { timeout: 5000 }).catch(() => undefined);
  const after = await demo.evaluate((d) => {
    const img = d.querySelector('img') as HTMLImageElement | null;
    return { missing: Boolean(d.querySelector('[data-artwork="missing"]')), loaded: Boolean(img && img.complete && img.naturalWidth > 0), credit: d.querySelector('figcaption')?.textContent ?? '' };
  });
  checks.push({
    name: 'A failed image shows the fallback, then recovers when the source is replaced',
    pass: before.missing && !before.img && !after.missing && after.loaded && /Illustration · /.test(after.credit),
    detail: `before: ${before.missing ? 'fallback' : 'no fallback'}; after: ${after.loaded ? 'image loaded' : 'NOT loaded'}, ${after.missing ? 'fallback still shown' : 'fallback gone'}, caption "${after.credit}"`,
  });
  await ctx.close();

  // The app's in-page links (skip link, Pulse "Sources"): activated by keyboard from a scrolled
  // position; the exact original hash (route + parameters) must survive, focus and scroll must
  // reach the target, and a reload must reopen the same route.
  const cases = [
    { start: '#/discover?exp=exp-analog-evening', link: 'main', label: 'App skip link on Discover (with route parameters)' },
    { start: '#/pulse', link: 'main', label: 'App skip link on Pulse' },
    { start: '#/pulse', link: 'pulse-sources', label: 'Pulse "Sources" link' },
  ];
  for (const c of cases) {
    const app = await newContext(browser, origin, width, 'reduce', blocked);
    const { page: p2 } = await open(app, origin, c.start);
    const before = await p2.evaluate(() => ({ hash: location.hash, title: document.title, h1: document.querySelector('main h1')?.textContent ?? '' }));
    const link = p2.locator(`a[data-in-page-link="${c.link}"]`).first();
    if (c.link === 'main') {
      await p2.keyboard.press('Tab'); // the skip link is the first stop
      await p2.evaluate(() => window.scrollTo(0, 600)); // focus stays on the link
    } else {
      await link.scrollIntoViewIfNeeded();
      await link.focus();
    }
    const onLink = await p2.evaluate((to) => (document.activeElement as HTMLElement | null)?.dataset.inPageLink === to, c.link);
    await p2.keyboard.press('Enter');
    await p2.waitForTimeout(250);
    const after = await p2.evaluate((id) => {
      const t = document.getElementById(id);
      return { hash: location.hash, title: document.title, h1: document.querySelector('main h1')?.textContent ?? '', focused: document.activeElement?.id ?? '', top: t ? t.getBoundingClientRect().top : NaN };
    }, c.link);
    await p2.reload({ waitUntil: 'networkidle' });
    await p2.waitForTimeout(250);
    const reloaded = await p2.evaluate(() => ({ hash: location.hash, title: document.title, h1: document.querySelector('main h1')?.textContent ?? '' }));
    const vh = WIDTHS[width] ?? 800;
    checks.push({
      name: `${c.label}: Enter keeps ${c.start}, focuses and scrolls to #${c.link}, survives reload`,
      pass:
        onLink &&
        after.hash === before.hash &&
        before.hash === c.start &&
        after.focused === c.link &&
        after.top >= -2 &&
        after.top < vh &&
        after.title === before.title &&
        after.h1 === before.h1 &&
        reloaded.hash === c.start &&
        reloaded.title === before.title &&
        reloaded.h1 === before.h1,
      detail: `activated from the link: ${onLink}; hash ${before.hash} → ${after.hash} → after reload ${reloaded.hash}; focus #${after.focused}; target top ${Math.round(after.top)}px; page "${before.title}" → "${after.title}" → after reload "${reloaded.title}"`,
    });
    await app.close();
  }
  return checks;
}

/**
 * Rendered colors of control states, measured in the browser: hovered and pressed chips,
 * primary buttons, and focus rings, composited over their surface.
 */
async function controlStates(page: Page): Promise<Check[]> {
  const checks: Check[] = [];
  const forms = await page.$$eval('form[data-surface]', (fs) => fs.map((f) => f.getAttribute('data-surface')!));
  const measure = (selector: string) =>
    page.locator(selector).evaluate((el) => {
      const parse = (c: string) => (c.match(/[\d.]+/g) ?? ['0', '0', '0', '1']).map(Number) as number[];
      const surfaceEl = el.closest('[data-surface]')!;
      const bgS = parse(getComputedStyle(surfaceEl).backgroundColor);
      const s = getComputedStyle(el);
      const bg = parse(s.backgroundColor);
      const a = bg.length > 3 ? bg[3] : 1;
      const fill = [0, 1, 2].map((i) => bg[i] * a + bgS[i] * (1 - a));
      const lum = (c: number[]) => {
        const [r, g, b] = c.slice(0, 3).map((x) => {
          const v = x / 255;
          return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      const cr = (x: number[], y: number[]) => {
        const [h, l] = [lum(x), lum(y)].sort((p, q) => q - p);
        return (h + 0.05) / (l + 0.05);
      };
      const text = parse(s.color);
      const ring = parse(s.outlineColor);
      return {
        text: cr(text, fill),
        fillVsSurface: cr(fill, bgS),
        ring: s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2 ? cr(ring, bgS) : 0,
      };
    });
  for (const t of forms) {
    const scope = `form[data-surface="${t}"]`;
    const pressed = `${scope} .ui-chip[aria-pressed="true"]`;
    const plain = `${scope} .ui-chip[aria-pressed="false"]`;
    const primary = `${scope} .ui-button-primary`;
    await page.mouse.move(0, 0);
    const pressedRest = await measure(pressed);
    await page.locator(pressed).hover();
    await page.waitForTimeout(250);
    const pressedHover = await measure(pressed);
    await page.locator(plain).first().hover();
    await page.waitForTimeout(250);
    const plainHover = await measure(`${plain} >> nth=0`);
    await page.locator(primary).hover();
    await page.waitForTimeout(250);
    const primaryHover = await measure(primary);
    await page.mouse.move(0, 0);
    await page.keyboard.press('Shift');
    await page.locator(pressed).focus();
    await page.waitForTimeout(250);
    const pressedFocus = await measure(pressed);
    const f = (n: number) => n.toFixed(2);
    checks.push(
      { name: `${t}: pressed chip text (rest / hover)`, pass: pressedRest.text >= 4.5 && pressedHover.text >= 4.5, detail: `${f(pressedRest.text)} / ${f(pressedHover.text)}:1` },
      { name: `${t}: pressed chip fill vs surface (rest / hover)`, pass: pressedRest.fillVsSurface >= 3 && pressedHover.fillVsSurface >= 3, detail: `${f(pressedRest.fillVsSurface)} / ${f(pressedHover.fillVsSurface)}:1` },
      { name: `${t}: pressed chip focus ring vs surface`, pass: pressedFocus.ring >= 3 && pressedFocus.text >= 4.5, detail: `ring ${f(pressedFocus.ring)}:1, text ${f(pressedFocus.text)}:1` },
      { name: `${t}: chip hover text`, pass: plainHover.text >= 4.5, detail: `${f(plainHover.text)}:1` },
      { name: `${t}: primary button hover text`, pass: primaryHover.text >= 4.5, detail: `${f(primaryHover.text)}:1` },
    );
  }
  if (forms.length < 4) checks.push({ name: 'Control surfaces found', pass: false, detail: `${forms.length}` });
  return checks;
}

/** The cover headline at narrow, intermediate and wide widths: words never break, ≤ 2 lines. */
async function coverChecks(browser: Browser, origin: string, blocked: Set<string>) {
  const out: { width: number; file: string; fontSize: string; lines: number; brokenWords: string[]; overflow: boolean; pass: boolean }[] = [];
  await mkdir(join(OUT, 'cover'), { recursive: true });
  for (const width of [320, 390, 768, 1024, 1280, 1440]) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce', serviceWorkers: 'block' });
    await ctx.addInitScript(NAME_SHIM);
    await ctx.route('**/*', (route) => {
      const url = new URL(route.request().url());
      if (url.origin === origin) return route.continue();
      blocked.add(url.host);
      return route.abort('blockedbyclient');
    });
    const page = await ctx.newPage();
    await page.goto(`${origin}${BASE}#/styleguide`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    await hideBodyGrain(page);
    const r = await page.evaluate(() => {
      const h = document.getElementById('sg-cover-title')!;
      const node = h.firstChild as Text;
      const words: string[] = [];
      const tops = new Set<number>();
      const text = node.textContent ?? '';
      for (const m of text.matchAll(/\S+/g)) {
        const range = document.createRange();
        range.setStart(node, m.index!);
        range.setEnd(node, m.index! + m[0].length);
        const rects = [...range.getClientRects()].filter((x) => x.width > 0);
        if (new Set(rects.map((x) => Math.round(x.top))).size > 1) words.push(m[0]);
        rects.forEach((x) => tops.add(Math.round(x.top)));
      }
      return { fontSize: getComputedStyle(h).fontSize, lines: tops.size, brokenWords: words, overflow: h.scrollWidth > h.clientWidth + 1 };
    });
    const file = `cover/${width}.jpg`;
    await page.locator('[aria-labelledby="sg-cover-title"]').screenshot({ path: join(OUT, file), type: 'jpeg', quality: 75 });
    out.push({ width, file, ...r, pass: r.brokenWords.length === 0 && !r.overflow && r.lines <= 2 });
    await ctx.close();
  }
  return out;
}

async function reducedMotion(browser: Browser, origin: string, width: number, blocked: Set<string>) {
  const ctx = await newContext(browser, origin, width, 'reduce', blocked);
  const page = await ctx.newPage();
  await page.goto(`${origin}${BASE}#/styleguide`, { waitUntil: 'networkidle' });
  const motion = page.locator('[aria-labelledby="sg-motion"]');
  await motion.scrollIntoViewIfNeeded();
  // Immediately, with no settling time: under reduced motion the stamp is already at rest.
  const state = await motion.evaluate((s) => {
    const stamp = s.querySelector('.animate-stamp-in');
    const cs = stamp ? getComputedStyle(stamp) : null;
    return { status: s.querySelector('[role="status"]')?.textContent ?? '', duration: cs?.animationDuration ?? '', opacity: cs?.opacity ?? '' };
  });
  await mkdir(join(OUT, 'reduced-motion'), { recursive: true });
  await motion.screenshot({ path: join(OUT, 'reduced-motion', `${width}.jpg`), type: 'jpeg', quality: 80 });
  await ctx.close();
  const seconds = parseFloat(state.duration);
  return {
    width,
    file: `reduced-motion/${width}.jpg`,
    status: state.status,
    animationDuration: state.duration,
    pass: /Reduced motion is on/.test(state.status) && seconds <= 0.001 && state.opacity === '1',
  };
}

/** The Editorial Cover homepage in each atmosphere: screenshots plus axe, overflow and errors. */
async function atmosphereChecks(browser: Browser, origin: string, blocked: Set<string>) {
  const surfaces: Record<string, string> = { morning: 'cream', afternoon: 'teal', 'after-hours': 'forest' };
  const out: { atmosphere: string; width: number; applied: boolean; nameplate: { lines: number; broken: string[]; pass: boolean }; overflowPx: number; offenders: string[]; pageErrors: string[]; axe: WidthResult['axe']; files: string[] }[] = [];
  await mkdir(join(OUT, 'atmosphere'), { recursive: true });
  for (const width of Object.keys(WIDTHS).map(Number))
    for (const atmosphere of Object.keys(surfaces)) {
      const ctx = await newContext(browser, origin, width, 'reduce', blocked);
      await ctx.addInitScript((a) => localStorage.setItem('personal-playground:atmosphere', a), atmosphere);
      const { page, errors } = await open(ctx, origin, '#/');
      await hideBodyGrain(page);
      const applied = await page.evaluate(
        ([a, tone]) => document.documentElement.dataset.atmosphere === a && document.querySelector('[data-home-area="cover"]')?.getAttribute('data-surface') === tone,
        [atmosphere, surfaces[atmosphere]],
      );
      // The nameplate never breaks a word: two lines on phones, one on wider screens.
      const np = await page.evaluate(() => {
        const h = document.getElementById('cover-title')!;
        const tops = new Set<number>();
        const broken: string[] = [];
        const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
          const text = n.textContent ?? '';
          for (const m of text.matchAll(/\S+/g)) {
            const r = document.createRange();
            r.setStart(n, m.index!);
            r.setEnd(n, m.index! + m[0].length);
            const rows = new Set([...r.getClientRects()].map((x) => Math.round(x.top)));
            rows.forEach((t) => tops.add(t));
            if (rows.size > 1) broken.push(m[0]);
          }
        }
        return { lines: tops.size, broken };
      });
      const nameplate = { ...np, pass: !np.broken.length && np.lines === (width < 768 ? 2 : 1) };
      const axe = (await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze()).violations.map((v) => ({
        id: v.id,
        impact: v.impact ?? null,
        nodes: v.nodes.length,
        targets: v.nodes.slice(0, 4).map((n) => n.target.join(' ')),
      }));
      const { overflowPx, offenders } = await measureOverflow(page);
      const files = [`atmosphere/${atmosphere}-${width}-fold.jpg`, `atmosphere/${atmosphere}-${width}.jpg`];
      await page.screenshot({ path: join(OUT, files[0]), type: 'jpeg', quality: 78 });
      await page.screenshot({ path: join(OUT, files[1]), type: 'jpeg', quality: 70, fullPage: true });
      out.push({ atmosphere, width, applied, nameplate, overflowPx, offenders, pageErrors: errors, axe, files });
      await ctx.close();
    }
  return out;
}

/**
 * Creative Slice 02 prototype states. Each is reached the way a person would (clicks from the
 * first look), since choices live only in memory and a link can't carry them.
 */
const LOOK_NAMES = { studio: 'Studio', 'quiet-room': 'The Quiet Room', underground: 'The Underground' } as const;
type LookKey = keyof typeof LOOK_NAMES;
const lookUrl = (look: LookKey, extra = '') => `#/preview/make-it-yours?step=look&look=${look}${extra}`;
/** Choose a look (optionally changing colour and type first), pick interests, enter. */
const arrive =
  (opts: { palette?: string; type?: string; interests?: RegExp[]; save?: boolean } = {}) =>
  async (page: Page) => {
    if (opts.palette || opts.type) {
      await page.getByText('Adjust colour and type').click();
      if (opts.palette) await page.getByRole('radio', { name: opts.palette }).check();
      if (opts.type) await page.getByRole('radio', { name: opts.type }).check();
    }
    await page.getByRole('button', { name: /^Choose/ }).click();
    for (const i of opts.interests ?? []) await page.getByRole('checkbox', { name: i }).check();
    await page.getByRole('button', { name: 'Enter the Playground' }).click();
    await page.locator('[data-miy-arrival]').waitFor();
    if (opts.save) await page.locator('[data-miy-save]').click();
    await page.evaluate(() => window.scrollTo(0, 0));
  };
/**
 * Creative Slice 02 prototype states: every look, its sample idea, interests and arrival, an
 * alternative colour and type for each, and the arrival after Skip. Choices live only in memory,
 * so each state is reached by clicking through, as a person would.
 */
const PROTOTYPE_STATES: { name: string; label: string; url: string; steps: (page: Page) => Promise<void> }[] = [
  ...(Object.keys(LOOK_NAMES) as LookKey[]).flatMap((look) => [
    { name: `look-${look}`, label: `Look: ${LOOK_NAMES[look]}`, url: lookUrl(look), steps: async () => undefined },
    {
      name: `sample-${look}`,
      label: `${LOOK_NAMES[look]}: a sample idea`,
      url: lookUrl(look),
      steps: async (page: Page) => {
        await page.getByRole('link', { name: 'Open a sample idea' }).click();
        await page.locator('[data-miy-sample]').waitFor();
      },
    },
    {
      name: `interests-${look}`,
      label: `${LOOK_NAMES[look]}: interests, Walks and Film picked (one with matches, one without)`,
      url: lookUrl(look),
      steps: async (page: Page) => {
        await page.getByRole('button', { name: /^Choose/ }).click();
        await page.getByRole('checkbox', { name: /^Walks/ }).check();
        await page.getByRole('checkbox', { name: /^Film/ }).check();
      },
    },
    { name: `arrival-${look}`, label: `${LOOK_NAMES[look]}: arrival, Walks picked`, url: lookUrl(look), steps: arrive({ interests: [/^Walks/] }) },
  ]),
  {
    name: 'look-customise',
    label: 'Studio with colour and type open (Sherbet)',
    url: lookUrl('studio'),
    steps: async (page) => {
      await page.getByText('Adjust colour and type').click();
      await page.getByRole('radio', { name: 'Sherbet' }).check();
    },
  },
  { name: 'arrival-studio-night', label: 'Studio arrival: Night studio, Typewriter, saved in the preview', url: lookUrl('studio'), steps: arrive({ palette: 'Night studio', type: 'Typewriter', save: true }) },
  { name: 'arrival-quiet-room-lamplight', label: 'Quiet Room arrival: Lamplight, Serif and sans, saved in the preview', url: lookUrl('quiet-room'), steps: arrive({ palette: 'Lamplight', type: 'Serif and sans', save: true }) },
  { name: 'arrival-quiet-room-sage', label: 'Quiet Room arrival: Sage', url: lookUrl('quiet-room'), steps: arrive({ palette: 'Sage', interests: [/^Music/] }) },
  { name: 'arrival-underground-daylight', label: 'Underground arrival: Daylight, saved in the preview', url: lookUrl('underground'), steps: arrive({ palette: 'Daylight', save: true }) },
  { name: 'arrival-underground-forest', label: 'Underground arrival: Forest, Zine mono', url: lookUrl('underground'), steps: arrive({ palette: 'Forest', type: 'Zine mono', interests: [/^Games/] }) },
  {
    name: 'arrival-skipped',
    label: 'Arrival after Skip: no look chosen (fallback style)',
    url: lookUrl('studio'),
    steps: async (page) => {
      await page.getByRole('button', { name: 'Skip for now' }).click();
      await page.locator('[data-miy-arrival]').waitFor();
    },
  },
];

async function prototypeChecks(browser: Browser, origin: string, blocked: Set<string>) {
  const out: { state: string; label: string; width: number; broken: string[]; overflowPx: number; offenders: string[]; pageErrors: string[]; axe: WidthResult['axe']; files: string[] }[] = [];
  await mkdir(join(OUT, 'prototype'), { recursive: true });
  for (const width of Object.keys(WIDTHS).map(Number))
    for (const st of PROTOTYPE_STATES) {
      const ctx = await newContext(browser, origin, width, 'reduce', blocked);
      const { page, errors } = await open(ctx, origin, st.url);
      await page.locator('[data-miy]').waitFor();
      await st.steps(page);
      // Under reduced motion every property has a 0.01 ms transition: let frames pass.
      await page.waitForTimeout(150);
      // No word in a heading or a cover title breaks across lines.
      const broken = await page.evaluate(() => {
        const bad: string[] = [];
        for (const el of document.querySelectorAll('main h1, main h2, .studio-title, .studio-star-title, .studio-idea-name')) {
          const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
          for (let n = walker.nextNode(); n; n = walker.nextNode()) {
            const text = n.textContent ?? '';
            for (const m of text.matchAll(/\S+/g)) {
              const r = document.createRange();
              r.setStart(n, m.index!);
              r.setEnd(n, m.index! + m[0].length);
              if (new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size > 1) bad.push(m[0]);
            }
          }
        }
        return bad;
      });
      const axe = (await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze()).violations.map((v) => ({
        id: v.id,
        impact: v.impact ?? null,
        nodes: v.nodes.length,
        targets: v.nodes.slice(0, 4).map((n) => n.target.join(' ')),
      }));
      const { overflowPx, offenders } = await measureOverflow(page);
      const files = [`prototype/${st.name}-${width}-fold.jpg`, `prototype/${st.name}-${width}.jpg`];
      await page.screenshot({ path: join(OUT, files[0]), type: 'jpeg', quality: 80 });
      await page.screenshot({ path: join(OUT, files[1]), type: 'jpeg', quality: 72, fullPage: true });
      out.push({ state: st.name, label: st.label, width, broken, overflowPx, offenders, pageErrors: errors, axe, files });
      await ctx.close();
    }
  return out;
}

/**
 * PR 3: the discovery experience preview. The five discoveries the review asked for (Jazz kissa
 * leads), the sources disclosure open, the index and a not-found id, in the default appearance at
 * every width, and Jazz kissa and Strandbeest in one colour set of each atmosphere.
 */
const LIVING_LOOKS: Record<string, { look: string; palette: string; type: string }> = {
  studio: { look: 'studio', palette: 'poster', type: 'sans' },
  'quiet-room': { look: 'quiet-room', palette: 'lamplight', type: 'book' },
  underground: { look: 'underground', palette: 'newsstand', type: 'poster' },
};
const LIVING_STATES: { name: string; d: string | null; widths: number[]; look?: string; open?: boolean; view: string }[] = [
  { name: 'jazz-kissa', d: 'jazz-kissa', widths: [360, 390, 768, 1280], view: 'found' },
  { name: 'jazz-kissa-sources', d: 'jazz-kissa', widths: [390, 1280], open: true, view: 'found' },
  { name: 'edgerton', d: 'edgerton-high-speed-photography', widths: [390, 1280], view: 'found' },
  { name: 'obra-dinn', d: 'return-of-the-obra-dinn', widths: [390, 1280], view: 'found' },
  { name: 'strandbeest', d: 'strandbeest', widths: [390, 1280], view: 'found' },
  // A discovery with more than one connection, one made by it and one made about it.
  { name: 'sixty-0625', d: 'mauricio-lopez-60625', widths: [390, 1280], view: 'found' },
  { name: 'onyeabor', d: 'william-onyeabor', widths: [360, 390, 768, 1280], view: 'found' },
  { name: 'index', d: null, widths: [390, 1280], view: 'index' },
  { name: 'not-found', d: 'seed-erosion-blocks', widths: [390], view: 'missing' },
  ...Object.keys(LIVING_LOOKS).flatMap((look) => [
    { name: `jazz-kissa-${look}`, d: 'jazz-kissa', widths: [390, 1280], look, view: 'found' },
    { name: `strandbeest-${look}`, d: 'strandbeest', widths: [390, 1280], look, view: 'found' },
  ]),
];
interface LivingResult {
  state: string;
  width: number;
  view: string;
  composition: string | null;
  connections: number | null;
  broken: string[];
  overflowPx: number;
  offenders: string[];
  pageErrors: string[];
  axe: WidthResult['axe'];
  files: string[];
}
async function livingChecks(browser: Browser, origin: string, blocked: Set<string>) {
  const out: LivingResult[] = [];
  await mkdir(join(OUT, 'living'), { recursive: true });
  for (const st of LIVING_STATES)
    for (const width of st.widths) {
      const ctx = await browser.newContext({ viewport: { width, height: WIDTHS[width] ?? 900 }, deviceScaleFactor: 1, locale: 'en-US', timezoneId: 'America/New_York', reducedMotion: 'reduce', serviceWorkers: 'block' });
      await ctx.addInitScript(NAME_SHIM);
      await ctx.route('**/*', (route) => {
        const url = new URL(route.request().url());
        if (url.origin === origin) return route.continue();
        blocked.add(url.host);
        return route.abort('blockedbyclient');
      });
      if (st.look) {
        const l = LIVING_LOOKS[st.look];
        await ctx.addInitScript((v) => localStorage.setItem('personal-playground:appearance', v), JSON.stringify({ v: 1, look: l.look, custom: { [l.look]: { palette: l.palette, type: l.type } } }));
      }
      const { page, errors } = await open(ctx, origin, `#/preview/living${st.d ? `?d=${st.d}` : ''}`);
      await page.waitForFunction((v) => document.querySelector('main')?.getAttribute('data-living-view') === v, st.view);
      await hideBodyGrain(page);
      if (st.open) await page.locator('details.living-sources summary').click();
      await page.waitForTimeout(150);
      const broken = await page.evaluate(() => {
        const bad: string[] = [];
        for (const el of document.querySelectorAll('main h1, main h2, .living-name, .living-visit-cta')) {
          const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
          for (let n = walker.nextNode(); n; n = walker.nextNode()) {
            const text = n.textContent ?? '';
            for (const m of text.matchAll(/\S+/g)) {
              const r = document.createRange();
              r.setStart(n, m.index!);
              r.setEnd(n, m.index! + m[0].length);
              if (new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size > 1) bad.push(m[0]);
            }
          }
        }
        return bad;
      });
      const facts = await page.evaluate(() => ({
        composition: document.querySelector('article[data-composition]')?.getAttribute('data-composition') ?? null,
        connections: document.querySelector('[data-connections]') ? Number(document.querySelector('[data-connections]')!.getAttribute('data-connections')) : null,
      }));
      const axe = (await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze()).violations.map((v) => ({
        id: v.id,
        impact: v.impact ?? null,
        nodes: v.nodes.length,
        targets: v.nodes.slice(0, 4).map((n) => n.target.join(' ')),
      }));
      const { overflowPx, offenders } = await measureOverflow(page);
      const files = [`living/${st.name}-${width}-fold.jpg`, `living/${st.name}-${width}.jpg`];
      await page.screenshot({ path: join(OUT, files[0]), type: 'jpeg', quality: 80 });
      await page.screenshot({ path: join(OUT, files[1]), type: 'jpeg', quality: 72, fullPage: true });
      out.push({ state: st.name, width, view: st.view, ...facts, broken, overflowPx, offenders, pageErrors: errors, axe, files });
      await ctx.close();
    }
  return out;
}

/**
 * Visual Discovery I: authentic imagery. Madlib inside the full Drop issue (the clock is set to
 * a day when issue 3, "Anatomy of a Beat", is current), the discoveries that receive an image,
 * an unchanged type-only discovery, and the same in each atmosphere. Each state is checked
 * against an explicit expectation (VD_EXPECT: the photo, loaded, with its exact caption, or no
 * image at all), and records loading and sizes, total layout shift and figure shift (see
 * CLS_SHIM), axe, overflow and errors. Expectation mismatches, axe violations, overflow, page
 * errors and figure shift above 0.01 are findings.
 * Curiosity to Experience: the discovery states also check the "Beyond the screen" invitation
 * (VD_BEYOND: game centers → Lowry Parcade, the others none) and screenshot it in context.
 * The processed WebP weights of the integrated images are read from dist.
 */
const VD_TIME = '2026-11-28T15:00:00-05:00';
const VD_IMAGE_IDS = ['img-madlib-echoplex-2014', 'img-mikado-takadanobaba-2024', 'img-nakagin-tower-2018'];
const VD_LOOKS = LIVING_LOOKS;
const VD_BASE: { name: string; hash: string; target?: string; look?: string }[] = [
  { name: 'drop-madlib', hash: '#/drop', target: 'drop-madlib-shades-of-blue' },
  { name: 'jazz-kissa', hash: '#/preview/living?d=jazz-kissa' },
  { name: 'game-centers', hash: '#/preview/living?d=japanese-game-centers' },
  { name: 'nakagin', hash: '#/preview/living?d=nakagin-capsule-tower' },
  { name: 'onyeabor-type-only', hash: '#/preview/living?d=william-onyeabor' },
];
const VD_STATES = [
  ...VD_BASE.map((b) => ({ ...b, base: b.name })),
  ...Object.keys(VD_LOOKS).flatMap((look) => VD_BASE.filter((b) => ['drop-madlib', 'game-centers', 'nakagin'].includes(b.name)).map((b) => ({ ...b, base: b.name, name: `${b.name}-${look}`, look }))),
];
// Two layout-shift measures, both reported:
//  - cls: the page's total cumulative layout shift during load (fonts, data, images; anything).
//  - figureShift: the part of that total from shift entries in which an affected (moved) element
//    is an <img>, a <figure> or something inside a figure. This identifies WHICH elements moved,
//    not WHY: a figure pushed down by a late web font counts here too, and an image that pushes
//    text below it would only count if the figure itself also moved. It is an "a photo or its
//    caption moved" signal, not proof of the cause. That an image loading does not move the
//    content around it is tested deterministically, with a held image response, in
//    browser-tests/visual-discovery.test.ts.
const CLS_SHIM = `window.__cls = 0; window.__clsFigure = 0; try { new PerformanceObserver((l) => { for (const e of l.getEntries()) { if (e.hadRecentInput) continue; window.__cls += e.value; if ((e.sources || []).some((s) => s.node && s.node.nodeType === 1 && (s.node.nodeName === 'IMG' || s.node.nodeName === 'FIGURE' || s.node.closest('figure')))) window.__clsFigure += e.value; } }).observe({ type: 'layout-shift', buffered: true }); } catch {}`;
/**
 * What each state must show. `image` states must show exactly this photo (either processed width),
 * loaded, with exactly this caption; `null` states are intentionally type-only and must show no
 * image at all. Any mismatch is a finding. Captions are written out here, independently of the
 * registry, so a registry or caption regression is caught rather than echoed.
 */
const VD_EXPECT: Record<string, { image: string; caption: string } | null> = {
  'drop-madlib': { image: 'img-madlib-echoplex-2014', caption: 'Photo: Madlib performing at the Echoplex, Los Angeles, 28 March 2014 · Carl Pocket / CC BY-SA 2.0 / Wikimedia Commons' },
  'game-centers': { image: 'img-mikado-takadanobaba-2024', caption: 'Example: Game Center Mikado, a retro arcade in Takadanobaba, Tokyo, September 2024 · Asanagi / CC0 / Wikimedia Commons' },
  nakagin: { image: 'img-nakagin-tower-2018', caption: 'Photo: Nakagin Capsule Tower, Tokyo, in November 2018, before it was dismantled in 2022 · Kakidai / CC BY-SA 4.0 / Wikimedia Commons' },
  'jazz-kissa': null,
  'onyeabor-type-only': null,
};
/**
 * Curiosity to Experience: which discovery shows a "Beyond the screen" invitation, and to which
 * curated place. Only game centers has one; the other discovery states must show none. (The
 * Drop state is not a discovery page and isn't checked.) A missing, misdirected or unexpected
 * invitation is a finding.
 */
const VD_BEYOND: Record<string, string | null> = { 'game-centers': 'pl-lowry-parcade', nakagin: null, 'jazz-kissa': null, 'onyeabor-type-only': null };
interface VdBeyond {
  place: string | null;
  href: string | null;
}
function vdBeyondProblems(base: string, beyond: VdBeyond | null): string[] {
  if (!(base in VD_BEYOND)) return [];
  const want = VD_BEYOND[base];
  if (want === null) return beyond ? [`expected no "Beyond the screen" invitation, but shows one to ${beyond.place}`] : [];
  if (!beyond) return [`expected a "Beyond the screen" invitation to ${want}, found none`];
  const p: string[] = [];
  if (beyond.place !== want) p.push(`invitation to ${beyond.place}, expected ${want}`);
  if (beyond.href !== `#/local?place=${want}`) p.push(`invitation link ${beyond.href}, expected #/local?place=${want}`);
  return p;
}
function vdExpectationProblems(base: string, images: VdImage[]): string[] {
  if (!(base in VD_EXPECT)) return [`no expectation recorded for state "${base}"`];
  const want = VD_EXPECT[base];
  if (want === null) return images.length ? [`expected type-only, but shows ${images.map((i) => i.file).join(', ')}`] : [];
  if (images.length !== 1) return [`expected exactly one image (${want.image}), found ${images.length}${images.length ? `: ${images.map((i) => i.file).join(', ')}` : ''}`];
  const [i] = images;
  const p: string[] = [];
  if (!new RegExp(`^${want.image}-(600|1200)\\.webp$`).test(i.file)) p.push(`expected ${want.image}, shows ${i.file}`);
  if (!i.complete) p.push(`${i.file} did not load`);
  const caption = i.caption.replace(/\s*·\s*/g, ' · ');
  if (caption !== want.caption) p.push(`caption "${caption}", expected "${want.caption}"`);
  return p;
}
interface VdImage {
  file: string;
  loading: string | null;
  complete: boolean;
  natural: string;
  rendered: string;
  caption: string;
}
interface VdResult {
  state: string;
  width: number;
  images: VdImage[];
  cls: number;
  figureShift: number;
  problems: string[];
  /** The "Beyond the screen" invitation on a discovery state (undefined for the Drop state). */
  beyond?: VdBeyond | null;
  overflowPx: number;
  offenders: string[];
  pageErrors: string[];
  axe: WidthResult['axe'];
  files: string[];
}
async function visualDiscoveryChecks(browser: Browser, origin: string, blocked: Set<string>) {
  const out: VdResult[] = [];
  await mkdir(join(OUT, 'visual-discovery'), { recursive: true });
  for (const st of VD_STATES)
    for (const width of [390, 1280]) {
      const ctx = await browser.newContext({ viewport: { width, height: WIDTHS[width] ?? 900 }, deviceScaleFactor: 1, locale: 'en-US', timezoneId: 'America/New_York', reducedMotion: 'reduce', serviceWorkers: 'block' });
      await ctx.addInitScript(NAME_SHIM);
      await ctx.addInitScript(CLS_SHIM);
      await ctx.route('**/*', (route) => {
        const url = new URL(route.request().url());
        if (url.origin === origin) return route.continue();
        blocked.add(url.host);
        return route.abort('blockedbyclient');
      });
      if (st.look) {
        const l = VD_LOOKS[st.look];
        await ctx.addInitScript((v) => localStorage.setItem('personal-playground:appearance', v), JSON.stringify({ v: 1, look: l.look, custom: { [l.look]: { palette: l.palette, type: l.type } } }));
      }
      const { page, errors } = await open(ctx, origin, st.hash, VD_TIME);
      await hideBodyGrain(page);
      if (st.target) {
        await page.locator(`#${st.target}`).waitFor({ timeout: 10_000 });
        await page.evaluate((id) => {
          const el = document.getElementById(id)?.closest('section');
          if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 70);
        }, st.target);
      } else await page.waitForFunction(() => document.querySelector('main')?.getAttribute('data-living-view') === 'found');
      await page.waitForFunction(() => [...document.images].filter((i) => i.getBoundingClientRect().top < innerHeight).every((i) => i.complete), undefined, { timeout: 8000 }).catch(() => undefined);
      await page.waitForTimeout(300);
      const images = await page.evaluate((target) => {
        const scope = (target ? document.getElementById(target)?.closest('section') : document.querySelector('main')) ?? document.body;
        return [...scope.querySelectorAll('img')].map((i) => ({
          file: (i.currentSrc || i.src).replace(/^.*\//, ''),
          loading: i.getAttribute('loading'),
          complete: i.complete && i.naturalWidth > 0,
          natural: `${i.naturalWidth}×${i.naturalHeight}`,
          rendered: `${Math.round(i.getBoundingClientRect().width)}×${Math.round(i.getBoundingClientRect().height)}`,
          caption: (i.closest('figure')?.querySelector('figcaption')?.textContent ?? '').replace(/\s+/g, ' ').trim(),
        }));
      }, st.target ?? null);
      const { cls, figureShift } = await page.evaluate(() => {
        const w = window as unknown as { __cls?: number; __clsFigure?: number };
        return { cls: Math.round((w.__cls ?? 0) * 1000) / 1000, figureShift: Math.round((w.__clsFigure ?? 0) * 1000) / 1000 };
      });
      const beyond: VdBeyond | null | undefined = st.target
        ? undefined
        : await page.evaluate(() => {
            const s = document.querySelector('section.living-beyond');
            return s ? { place: s.getAttribute('data-local'), href: s.querySelector('a.living-beyond-link')?.getAttribute('href') ?? null } : null;
          });
      const problems = [...vdExpectationProblems(st.base, images), ...(beyond === undefined ? [] : vdBeyondProblems(st.base, beyond))];
      const axe = (await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze()).violations.map((v) => ({
        id: v.id,
        impact: v.impact ?? null,
        nodes: v.nodes.length,
        targets: v.nodes.slice(0, 4).map((n) => n.target.join(' ')),
      }));
      const { overflowPx, offenders } = await measureOverflow(page);
      const files = [`visual-discovery/${st.name}-${width}-fold.jpg`];
      await page.screenshot({ path: join(OUT, files[0]), type: 'jpeg', quality: 80 });
      if (!st.target) {
        files.push(`visual-discovery/${st.name}-${width}.jpg`);
        await page.screenshot({ path: join(OUT, files[1]), type: 'jpeg', quality: 72, fullPage: true });
      }
      if (beyond) {
        // The invitation in context: scrolled so it sits near the top of the viewport.
        await page.evaluate(() => {
          const s = document.querySelector('section.living-beyond');
          if (s) window.scrollTo(0, s.getBoundingClientRect().top + window.scrollY - 120);
        });
        await page.waitForTimeout(150);
        files.push(`visual-discovery/${st.name}-${width}-beyond.jpg`);
        await page.screenshot({ path: join(OUT, files[files.length - 1]), type: 'jpeg', quality: 80 });
      }
      out.push({ state: st.name, width, images, cls, figureShift, problems, beyond, overflowPx, offenders, pageErrors: errors, axe, files });
      await ctx.close();
    }
  return out;
}

/** Processed WebP weights of the Visual Discovery I images, as built (missing before they're registered). */
async function visualDiscoveryWeights() {
  const rows: { file: string; bytes: number | null }[] = [];
  for (const id of VD_IMAGE_IDS)
    for (const w of [600, 1200]) {
      const file = `${id}-${w}.webp`;
      const st = await stat(join(DIST, 'images', 'editorial', file)).catch(() => null);
      rows.push({ file, bytes: st ? st.size : null });
    }
  return rows;
}

/** The default app shell must not load the handwritten face, nor The Quiet Room's serif. */
async function homeLoadsNoCaveat(browser: Browser, origin: string, blocked: Set<string>) {
  const ctx = await newContext(browser, origin, 390, 'reduce', blocked);
  const { page, fontRequests, serifRequests } = await open(ctx, origin, '#/');
  const caveat = await page.evaluate(() => Array.from(document.fonts).some((f) => /caveat/i.test(f.family) && f.status === 'loaded'));
  await ctx.close();
  return { requests: fontRequests.length, loaded: caveat, serifRequests: serifRequests.length, pass: fontRequests.length === 0 && !caveat && serifRequests.length === 0 };
}

/**
 * Creative Slice 03, Phase 3.3: the shell in the default Playground and in every colour set
 * (each atmosphere's other type pairing once), on an ordinary page (#/plan), on the homepage,
 * and with the menu open on phones. A saved appearance is seeded as a future build would store
 * it. Checks: applied before and after the app runs (attributes, page and browser colour), the
 * Quiet Room's serif requested only there, plus axe, overflow and page errors, all findings.
 */
const SHELL_STATES: { name: string; look: string | null; palette?: string; type?: string; page?: string; scheme?: string }[] = [
  { name: 'default', look: null },
  { name: 'studio-poster-sans', look: 'studio', palette: 'poster', type: 'sans' },
  { name: 'studio-sherbet-mono', look: 'studio', palette: 'sherbet', type: 'mono' },
  { name: 'studio-night-sans', look: 'studio', palette: 'night', type: 'sans' },
  { name: 'quiet-room-linen-book', look: 'quiet-room', palette: 'linen', type: 'book' },
  { name: 'quiet-room-sage-serif-sans', look: 'quiet-room', palette: 'sage', type: 'serif-sans' },
  { name: 'quiet-room-lamplight-book', look: 'quiet-room', palette: 'lamplight', type: 'book' },
  { name: 'underground-newsstand-poster', look: 'underground', palette: 'newsstand', type: 'poster' },
  { name: 'underground-daylight-zine', look: 'underground', palette: 'daylight', type: 'zine' },
  { name: 'underground-forest-poster', look: 'underground', palette: 'forest', type: 'poster' },
];
interface ShellResult {
  state: string;
  width: number;
  view: string;
  applied: boolean;
  detail: string;
  serifOk: boolean;
  overflowPx: number;
  offenders: string[];
  pageErrors: string[];
  axe: WidthResult['axe'];
  file: string;
}
async function shellChecks(browser: Browser, origin: string, blocked: Set<string>) {
  const out: ShellResult[] = [];
  await mkdir(join(OUT, 'shell'), { recursive: true });
  for (const width of Object.keys(WIDTHS).map(Number))
    for (const st of SHELL_STATES)
      for (const view of width < 768 ? ['plan', 'home', 'menu'] : ['plan', 'home']) {
        const ctx = await newContext(browser, origin, width, 'reduce', blocked);
        if (st.look) {
          const value = JSON.stringify({ v: 1, look: st.look, custom: { [st.look]: { palette: st.palette, type: st.type } } });
          await ctx.addInitScript((v) => localStorage.setItem('personal-playground:appearance', v), value);
        }
        const { page, errors, serifRequests } = await open(ctx, origin, view === 'home' ? '#/' : '#/plan');
        await hideBodyGrain(page);
        if (view === 'menu') {
          await page.locator('[data-shell="tabbar"]').getByRole('button', { name: 'More' }).click();
          await page.locator('[data-shell="menu"]').waitFor();
        }
        await page.waitForTimeout(150); // reduced motion still leaves 0.01 ms transitions
        const got = await page.evaluate(() => ({
          look: document.documentElement.dataset.look ?? null,
          palette: document.documentElement.dataset.lookPalette ?? null,
          type: document.documentElement.dataset.lookType ?? null,
          body: getComputedStyle(document.body).backgroundColor,
          theme: document.querySelector('meta[name="theme-color"]')?.getAttribute('content') ?? null,
          ink: getComputedStyle(document.documentElement).getPropertyValue('--pp-ink').trim(),
        }));
        const inkHex = `#${got.ink
          .split(' ')
          .map((c) => Number(c).toString(16).padStart(2, '0'))
          .join('')}`.toUpperCase();
        const applied =
          got.look === st.look &&
          got.palette === (st.palette ?? null) &&
          got.type === (st.type ?? null) &&
          got.body === `rgb(${got.ink.split(' ').join(', ')})` &&
          got.theme === inkHex &&
          (st.look !== null || got.theme === '#141614');
        // Newsreader is requested by The Quiet Room only (and there by its serif text).
        const serifOk = st.look === 'quiet-room' ? serifRequests.length > 0 : serifRequests.length === 0;
        const axe = (await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze()).violations.map((v) => ({
          id: v.id,
          impact: v.impact ?? null,
          nodes: v.nodes.length,
          targets: v.nodes.slice(0, 4).map((n) => n.target.join(' ')),
        }));
        const { overflowPx, offenders } = await measureOverflow(page);
        const file = `shell/${st.name}-${view}-${width}.jpg`;
        await page.screenshot({ path: join(OUT, file), type: 'jpeg', quality: 78 });
        out.push({ state: st.name, width, view, applied, detail: `${got.look ?? 'default'}/${got.palette ?? '-'}/${got.type ?? '-'}, page ${got.body}, theme-color ${got.theme}`, serifOk, overflowPx, offenders, pageErrors: errors, axe, file });
        await ctx.close();
      }
  return out;
}

/** Bundle facts from dist/: font files, the style guide chunk, and the app entry. */
/**
 * Creative Integration Assignment 02, The Cultural Entrance (#/preview/playground): the
 * unlisted Creative Study 06 preview in Ultraviolet. Issue One at phone and desktop widths and
 * one interim destination, with axe, overflow, broken words in headings, page errors, every
 * named photograph loaded (or explicitly reported missing), the Shing02 photo in its small slot
 * from the 600 px file, and the approved display faces requested here and nowhere else (the
 * app's Home is checked too). The clock is after Drop issue 3, so the whole issue shows.
 */
const PG_TIME = '2026-12-08T20:00:00-05:00';
const PG_STATES: { name: string; tab: string; d?: string; open?: boolean; fixture?: boolean; widths: number[] }[] = [
  { name: 'home', tab: '', widths: [360, 390, 430, 1280, 1440] },
  { name: 'go-out', tab: 'go-out', widths: [390, 1280] },
  // Assignment 03, the connected world: a crossroads (designed object), its depth opened, a
  // full discovery with a photograph, thread objects in type and in a photograph, a small-only
  // photograph, a quiet corner, and the games crossroads.
  { name: 'd-nujabes', tab: '', d: 'nujabes-champloo', widths: [360, 390, 430, 1280] },
  { name: 'd-nujabes-closer', tab: '', d: 'nujabes-champloo', open: true, widths: [390, 1280] },
  { name: 'd-shades-of-blue', tab: '', d: 'madlib-shades-of-blue', widths: [360, 390, 430, 1280] },
  { name: 'd-samurai-champloo', tab: '', d: 'samurai-champloo', widths: [360, 390, 430, 1280] },
  { name: 'd-shing02', tab: '', d: 'shing02', widths: [390, 1280] },
  { name: 'd-mf-doom', tab: '', d: 'mf-doom', widths: [360, 390, 430, 1280] },
  { name: 'd-dreamcast', tab: '', d: 'dreamcast', widths: [360, 1280] },
  // Assignment 04, PR A: standalone discoveries from a fixture discoveries.json (no editorial
  // record is published): the three designed objects, a photographed record with Look closer
  // open (credits, destination, sources), and the busy Dreamcast sky in its curated order.
  { name: 'fx-record-label', tab: '', d: 'fixture-record-label', fixture: true, widths: [360, 390, 430, 1280] },
  { name: 'fx-film-ticket', tab: '', d: 'fixture-film-ticket', fixture: true, widths: [360, 390, 430, 1280] },
  { name: 'fx-arcade-marquee', tab: '', d: 'fixture-arcade-marquee', fixture: true, widths: [360, 390, 430, 1280] },
  { name: 'fx-standalone-closer', tab: '', d: 'nakagin-capsule-tower', fixture: true, open: true, widths: [360, 390, 1280] },
  { name: 'fx-dreamcast-curated', tab: '', d: 'dreamcast', fixture: true, widths: [360, 1280] },
  // Assignment 04, PR B: the real editorial records (published from 2026-12-08): Daigo's entry,
  // each designed object on real content, a record with Look closer open, a quiet corner, and
  // the Dreamcast sky with the real Yu Suzuki and Evo Moment #37 records in its curated five.
  { name: 'e-evo-moment-37', tab: '', d: 'evo-moment-37', widths: [360, 390, 430, 1280] },
  { name: 'e-jaylib-record', tab: '', d: 'jaylib-champion-sound', widths: [360, 390, 1280] },
  { name: 'e-blade-runner-ticket', tab: '', d: 'blade-runner-1982', widths: [360, 390, 1280] },
  { name: 'e-hosono-record', tab: '', d: 'hosono-video-game-music', widths: [360, 1280] },
  { name: 'e-enter-the-wu-tang-closer', tab: '', d: 'enter-the-wu-tang', open: true, widths: [360, 390, 1280] },
  { name: 'e-36th-chamber', tab: '', d: 'the-36th-chamber-of-shaolin', widths: [360, 1280] },
  { name: 'e-dreamcast', tab: '', d: 'dreamcast', widths: [360, 1280] },
];
/** The standalone fixture (tests/fixtures/playground), served in place of the build's discoveries.json for fx- states. */
const PG_FIXTURE = readFileSync(fileURLToPath(new URL('../../tests/fixtures/playground/discoveries.json', import.meta.url)), 'utf8');
/** A complete journey, captured step by step: in from Home, a loop, a quiet corner, the way back. */
const PG_JOURNEY: { step: string; act: { star?: string; entry?: string; back?: 'previous' | 'origin' | 'home'; history?: 'back' | 'forward' } }[] = [
  { step: 'enter-from-home', act: { entry: 'nujabes' } },
  { step: 'star-shing02', act: { star: 'shing02' } },
  { step: 'star-luvsic', act: { star: 'shing02-luvsic' } },
  { step: 'loop-back-to-nujabes', act: { star: 'nujabes-champloo' } },
  { step: 'star-shades-of-blue', act: { star: 'madlib-shades-of-blue' } },
  { step: 'star-madlib', act: { star: 'madlib' } },
  { step: 'endpoint-mf-doom', act: { star: 'mf-doom' } },
  { step: 'browser-back', act: { history: 'back' } },
  { step: 'browser-forward', act: { history: 'forward' } },
  { step: 'where-you-started', act: { back: 'origin' } },
  { step: 'home', act: { back: 'home' } },
];
const PG_HEIGHTS: Record<number, number> = { 360: 780, 390: 844, 430: 932, 1280: 800, 1440: 900 };
interface PlaygroundResult {
  state: string;
  width: number;
  broken: string[];
  images: { id: string; loaded: boolean; width: number; src: string }[];
  problems: string[];
  fonts: string[];
  overflowPx: number;
  offenders: string[];
  pageErrors: string[];
  axe: WidthResult['axe'];
  files: string[];
}
async function playgroundChecks(browser: Browser, origin: string, blocked: Set<string>) {
  const out: PlaygroundResult[] = [];
  await mkdir(join(OUT, 'playground'), { recursive: true });
  for (const st of PG_STATES)
    for (const width of st.widths) {
      const ctx = await browser.newContext({ viewport: { width, height: PG_HEIGHTS[width] }, deviceScaleFactor: 1, locale: 'en-US', timezoneId: 'America/New_York', reducedMotion: 'reduce', serviceWorkers: 'block' });
      await ctx.addInitScript(NAME_SHIM);
      await ctx.route('**/*', (route) => {
        const url = new URL(route.request().url());
        if (url.origin === origin) return route.continue();
        blocked.add(url.host);
        return route.abort('blockedbyclient');
      });
      if (st.fixture) await ctx.route('**/data/discoveries.json', (route) => route.fulfill({ status: 200, contentType: 'application/json', body: PG_FIXTURE }));
      const faces: string[] = [];
      ctx.on('request', (r) => /red-hat-display|unbounded/i.test(r.url()) && faces.push(r.url().replace(/^.*\//, '')));
      const { page, errors } = await open(ctx, origin, `#/preview/playground${st.d ? `?d=${st.d}` : st.tab ? `?tab=${st.tab}` : ''}`, PG_TIME);
      await page.waitForFunction((v) => document.querySelector('main')?.getAttribute('data-playground-view') === v, st.d ? 'discovery' : st.tab || 'home');
      if (st.open) await page.locator('.pg-closer').click();
      await hideBodyGrain(page);
      // Load every lazy photograph before measuring and capturing.
      await page.evaluate(async () => {
        for (const i of document.images) i.loading = 'eager';
        await Promise.all([...document.images].map((i) => i.decode().catch(() => undefined)));
      });
      await page.waitForTimeout(250);
      const broken = await page.evaluate(() => {
        const bad: string[] = [];
        for (const el of document.querySelectorAll('main h1, main h2, .pg-card-artist, .pg-ticket-name')) {
          const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
          for (let n = walker.nextNode(); n; n = walker.nextNode()) {
            const text = n.textContent ?? '';
            for (const m of text.matchAll(/\S+/g)) {
              const r = document.createRange();
              r.setStart(n, m.index!);
              r.setEnd(n, m.index! + m[0].length);
              if (new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size > 1) bad.push(m[0]);
            }
          }
        }
        return bad;
      });
      const images = await page.evaluate(() =>
        [...document.querySelectorAll('figure[data-image] img')].map((i) => ({
          id: i.closest('figure')!.getAttribute('data-image')!,
          loaded: (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth > 0,
          width: Math.round(i.getBoundingClientRect().width),
          src: (i as HTMLImageElement).currentSrc.replace(/^.*\//, ''),
        })),
      );
      const problems: string[] = [];
      for (const i of images) if (!i.loaded) problems.push(`${i.id} did not load`);
      const shing = images.find((i) => i.id === 'img-shing02-bpm-2011');
      if (st.name === 'home' && !shing) problems.push('Shing02 missing');
      if (shing && (!/-600\.webp$/.test(shing.src) || shing.width > 300)) problems.push(`Shing02 outside its small slot (${shing.src}, ${shing.width}px)`);
      if (st.name === 'home' && images.length !== 9) problems.push(`expected 9 photographs, found ${images.length}`);
      if (st.d) problems.push(...(await skyProblems(page)));
      if (st.fixture) {
        // A designed object fits the screen; the curated Dreamcast sky shows the curated five.
        const obj = await page.evaluate(() => {
          const o = document.querySelector('[data-template]');
          if (!o) return null;
          const b = o.getBoundingClientRect();
          return { left: b.left, right: b.right, vw: document.documentElement.clientWidth };
        });
        if (obj && (obj.left < 0 || obj.right > obj.vw)) problems.push('the designed object is off screen');
        if (st.d?.startsWith('fixture-') && !obj) problems.push('no designed object');
        if (st.d === 'dreamcast') {
          const order = await page.evaluate(() => [...document.querySelectorAll('a.pg-star')].map((a) => a.getAttribute('data-star')).join());
          if (order !== 'jet-set-radio,yu-suzuki,evo-moment-37,dreamcast-today,phantasy-star-online') problems.push(`curated order: ${order}`);
        }
      }
      const loadedFaces = await page.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded' && /Red Hat Display|Unbounded/.test(f.family)).map((f) => `${f.family.replace(/"/g, '')} ${f.weight} ${f.style}`));
      if (!loadedFaces.includes('Red Hat Display 900 italic') || !loadedFaces.includes('Unbounded 700 normal')) problems.push(`display faces not applied: ${loadedFaces.join(', ') || 'none'}`);
      const axe = (await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze()).violations.map((v) => ({
        id: v.id,
        impact: v.impact ?? null,
        nodes: v.nodes.length,
        targets: v.nodes.slice(0, 4).map((n) => n.target.join(' ')),
      }));
      const { overflowPx, offenders } = await measureOverflow(page);
      const files = [`playground/${st.name}-${width}-fold.jpg`, `playground/${st.name}-${width}.jpg`];
      await page.screenshot({ path: join(OUT, files[0]), type: 'jpeg', quality: 82 });
      await page.screenshot({ path: join(OUT, files[1]), type: 'jpeg', quality: 74, fullPage: true });
      out.push({ state: st.name, width, broken, images, problems, fonts: [...new Set(faces)], overflowPx, offenders, pageErrors: errors, axe, files });
      await ctx.close();
    }
  // A complete journey at a phone and a desktop width, one capture per step.
  const journey: { width: number; steps: { step: string; at: string; trail: string[]; file: string }[]; problems: string[] }[] = [];
  for (const width of [390, 1280]) {
    const ctx = await browser.newContext({ viewport: { width, height: PG_HEIGHTS[width] }, deviceScaleFactor: 1, locale: 'en-US', timezoneId: 'America/New_York', reducedMotion: 'reduce', serviceWorkers: 'block' });
    await ctx.addInitScript(NAME_SHIM);
    await ctx.route('**/*', (route) => (new URL(route.request().url()).origin === origin ? route.continue() : route.abort('blockedbyclient')));
    const { page } = await open(ctx, origin, '#/preview/playground', PG_TIME);
    await hideBodyGrain(page);
    const steps: { step: string; at: string; trail: string[]; file: string }[] = [];
    const problems: string[] = [];
    let n = 0;
    for (const j of PG_JOURNEY) {
      const before = page.url();
      const target = j.act.star
        ? page.locator(`a.pg-star[data-star="${j.act.star}"]`)
        : j.act.entry
          ? page.locator(`[data-entry="${j.act.entry}"] a.pg-obj-link`)
          : j.act.back
            ? page.locator(`.pg-back a[data-back="${j.act.back}"]`)
            : null;
      if (target) {
        await target.evaluate((e) => e.scrollIntoView({ block: 'center' }));
        await target.click();
      } else if (j.act.history === 'back') await page.goBack();
      else await page.goForward();
      await page.waitForFunction((u) => location.href !== u, before);
      await page.waitForFunction(() => !!document.querySelector('[data-playground-view="discovery"], [data-playground-view="home"]'));
      await page.evaluate(async () => {
        for (const i of document.images) i.loading = 'eager';
        await Promise.all([...document.images].map((i) => i.decode().catch(() => undefined)));
      });
      await page.waitForTimeout(200);
      const state = await page.evaluate(() => ({ at: document.querySelector('[data-discovery]')?.getAttribute('data-discovery') ?? 'home', trail: [...document.querySelectorAll('.pg-trail li')].map((l) => (l.textContent ?? '').trim()) }));
      const file = `playground/journey-${width}-${String(++n).padStart(2, '0')}-${j.step}.jpg`;
      // The sky (where the choice is made), or the top of the page for Home.
      const sky = page.locator('.pg-sky-wrap');
      if (await sky.count()) await sky.evaluate((e) => e.scrollIntoView({ block: 'center' }));
      else await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: join(OUT, file), type: 'jpeg', quality: 78 });
      steps.push({ ...state, file });
      if (state.at !== 'home') problems.push(...(await skyProblems(page)).map((p) => `${j.step}: ${p}`));
    }
    const expected = ['nujabes-champloo', 'shing02', 'shing02-luvsic', 'nujabes-champloo', 'madlib-shades-of-blue', 'madlib', 'mf-doom', 'madlib', 'mf-doom', 'nujabes-champloo', 'home'];
    if (steps.map((x) => x.at).join() !== expected.join()) problems.push(`journey went ${steps.map((x) => x.at).join(' → ')}`);
    journey.push({ width, steps, problems });
    await ctx.close();
  }
  // The app's own Home never requests the preview's faces.
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
  await ctx.addInitScript(NAME_SHIM);
  await ctx.route('**/*', (route) => (new URL(route.request().url()).origin === origin ? route.continue() : route.abort('blockedbyclient')));
  const appFaces: string[] = [];
  ctx.on('request', (r) => /red-hat-display|unbounded/i.test(r.url()) && appFaces.push(r.url().replace(/^.*\//, '')));
  const { page: home } = await open(ctx, origin, '#/', FROZEN_TIME);
  await home.waitForTimeout(300);
  await ctx.close();
  return { states: out, journey, appHomeFaceRequests: appFaces };
}

/** In the constellation: every star a 44 px target, none overlapping another, all on screen. */
async function skyProblems(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const out: string[] = [];
    const vw = document.documentElement.clientWidth;
    const r = [...document.querySelectorAll('a.pg-star')].map((a) => ({ id: a.getAttribute('data-star'), b: a.getBoundingClientRect() }));
    for (const x of r) {
      if (x.b.width < 44 || x.b.height < 44) out.push(`star ${x.id} is smaller than 44px (${Math.round(x.b.width)}×${Math.round(x.b.height)})`);
      if (x.b.left < 0 || x.b.right > vw) out.push(`star ${x.id} is off screen`);
    }
    for (let i = 0; i < r.length; i++)
      for (let j = i + 1; j < r.length; j++) {
        const a = r[i].b;
        const b = r[j].b;
        if (a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom) out.push(`stars ${r[i].id} and ${r[j].id} overlap`);
      }
    return out;
  });
}

async function bundle() {
  const assets = await readdir(join(DIST, 'assets'));
  const size = async (f: string) => {
    const b = await readFile(join(DIST, 'assets', f));
    return { file: f, bytes: b.length, gzip: gzipSync(b).length };
  };
  const caveat = await Promise.all(assets.filter((f) => /^caveat-latin-700-normal.*\.woff2$/.test(f)).map(size));
  const caveatAll = assets.filter((f) => /caveat/i.test(f));
  const html = await readFile(join(DIST, 'index.html'), 'utf8');
  const entries = [...html.matchAll(/assets\/([^"]+\.(?:js|css))/g)].map((m) => m[1]);
  const entryText = (await Promise.all(entries.map((e) => readFile(join(DIST, 'assets', e), 'utf8')))).join('\n');
  const guide = await Promise.all(assets.filter((f) => /^StyleGuide-.*\.(js|css)$/.test(f)).map(size));
  const prototype = await Promise.all(assets.filter((f) => /^MakeItYours-.*\.(js|css)$/.test(f)).map(size));
  const living = await Promise.all(assets.filter((f) => /^Living-.*\.(js|css)$/.test(f)).map(size));
  return {
    caveatFiles: caveatAll,
    caveatLatinBold: caveat,
    entryFiles: entries,
    // Loading means an @font-face URL to a Caveat file; the `font-hand` utility naming the
    // family is fine (the browser fetches nothing until a font-face for it is declared).
    entryReferencesCaveat: /caveat-[\w-]+\.(?:woff2?|ttf|otf)/i.test(entryText),
    entryContainsStyleGuide: /Skip to style guide/.test(entryText),
    styleGuideChunks: guide,
    entryContainsPrototype: /Prototype preview: nothing here is saved|miy-root/.test(entryText),
    // The Quiet Room's serif: since Phase 3.3 declared with the app's styles (fetched only when
    // used; homeLoadsNoCaveat and shellChecks check the requests), in exactly three files.
    entryDeclaresNewsreader: /@font-face\s*\{[^}]*Newsreader/i.test(entryText),
    newsreaderFiles: assets.filter((f) => /newsreader/i.test(f)),
    prototypeChunks: prototype,
    // PR 3: the discovery preview stays out of the entry bundle.
    entryContainsLiving: /Follow a thread|Editorial connection|living-discovery|data\/preview\/living\.json/.test(entryText),
    livingChunks: living,
    // Assignment 02: the Creative Study 06 preview stays out of the entry bundle, with its faces.
    entryContainsPlayground: /Loops & Combos|pg-lead|Red Hat Display|Unbounded/.test(entryText),
    playgroundChunks: await Promise.all(assets.filter((f) => /^Playground-.*\.(js|css)$/.test(f)).map(size)),
    playgroundFontFiles: assets.filter((f) => /red-hat-display|unbounded/i.test(f)),
  };
}

function markdown(r: Awaited<ReturnType<typeof run>>) {
  const L: string[] = ['# Style guide evidence', '', `Branch \`${r.branch}\` · commit \`${r.commit}\` · frozen clock ${FROZEN_TIME}`, ''];
  L.push(`**${r.findings} finding(s)** · widths ${r.widths.map((w) => `${w.width}px`).join(', ')}`, '');
  for (const w of r.widths) {
    L.push(`## ${w.width}px`, '');
    L.push(`- Accessibility (axe, WCAG A/AA, all impacts): ${w.axe.length ? w.axe.map((a) => `\`${a.id}\` (${a.impact}, ${a.nodes}) ${a.targets.join(' / ')}`).join('; ') : 'no violations'}`);
    L.push(`- Horizontal overflow: ${w.overflowPx}px${w.offenders.length ? ` (${w.offenders.join(', ')})` : ''}`);
    L.push(`- Page errors: ${w.pageErrors.length ? w.pageErrors.join(' / ') : 'none'}`);
    L.push(`- Decorative layers: ${w.decor.total}, exposed to assistive tech or pointer: ${w.decor.exposed}`);
    L.push(`- Caveat loaded on the style guide: ${w.fonts.caveatLoaded ? 'yes' : 'no'} (${w.fonts.caveatRequests.map((f) => `${f.url} ${f.bytes} B`).join(', ') || 'no request'})`);
    for (const k of [...w.keyboard, ...w.focus]) L.push(`- ${k.pass ? '✅' : '❌'} ${k.name}: ${k.detail}`);
    L.push('', '**Activated in the browser**', '');
    for (const k of w.navigation) L.push(`- ${k.pass ? '✅' : '❌'} ${k.name}: ${k.detail}`);
    L.push('', '**Control states, measured**', '');
    for (const k of w.states) L.push(`- ${k.pass ? '✅' : '❌'} ${k.name}: ${k.detail}`);
    L.push('', `Screenshots: ${w.files.map((f) => `[${f}](${f})`).join(' · ')}`, '');
  }
  L.push('## Homepage atmospheres (Creative Slice 01)', '');
  for (const a of r.atmospheres)
    L.push(
      `- ${a.applied && a.nameplate.pass && !a.axe.length && a.overflowPx <= 1 && !a.pageErrors.length ? '✅' : '❌'} ${a.atmosphere} @ ${a.width}px: ${a.applied ? 'applied' : 'NOT APPLIED'}; nameplate ${a.nameplate.lines} line(s)${a.nameplate.broken.length ? `, BROKEN: ${a.nameplate.broken.join(', ')}` : ', no broken words'}; axe ${a.axe.length ? a.axe.map((x) => `\`${x.id}\` (${x.impact}, ${x.nodes}) ${x.targets.join(' / ')}`).join('; ') : 'no violations'}; overflow ${a.overflowPx}px${a.offenders.length ? ` (${a.offenders.join(', ')})` : ''}; errors ${a.pageErrors.length ? a.pageErrors.join(' / ') : 'none'} (${a.files.map((f) => `[${f}](${f})`).join(' · ')})`,
    );
  L.push('');
  L.push('## Make It Yours prototype (Creative Slice 02)', '');
  for (const p of r.prototype)
    L.push(
      `- ${!p.broken.length && !p.axe.length && p.overflowPx <= 1 && !p.pageErrors.length ? '✅' : '❌'} ${p.label} @ ${p.width}px: axe ${p.axe.length ? p.axe.map((x) => `\`${x.id}\` (${x.impact}, ${x.nodes}) ${x.targets.join(' / ')}`).join('; ') : 'no violations'}; overflow ${p.overflowPx}px${p.offenders.length ? ` (${p.offenders.join(', ')})` : ''}; ${p.broken.length ? `BROKEN words: ${p.broken.join(', ')}` : 'no broken words'}; errors ${p.pageErrors.length ? p.pageErrors.join(' / ') : 'none'} (${p.files.map((f) => `[${f}](${f})`).join(' · ')})`,
    );
  L.push('');
  L.push('## Discovery experience preview (PR 3, #/preview/living)', '');
  L.push('Every discovery here is image-free by design (no licensed image yet): `composition type` means the title carries the page, with no placeholder.', '');
  for (const x of r.living)
    L.push(
      `- ${!x.broken.length && !x.axe.length && x.overflowPx <= 1 && !x.pageErrors.length ? '✅' : '❌'} ${x.state} @ ${x.width}px: ${x.view}${x.composition ? `, composition ${x.composition}` : ''}${x.connections !== null ? `, ${x.connections} connection(s)` : ''}; axe ${x.axe.length ? x.axe.map((a) => `\`${a.id}\` (${a.impact}, ${a.nodes}) ${a.targets.join(' / ')}`).join('; ') : 'no violations'}; overflow ${x.overflowPx}px${x.offenders.length ? ` (${x.offenders.join(', ')})` : ''}; ${x.broken.length ? `BROKEN words: ${x.broken.join(', ')}` : 'no broken words'}; errors ${x.pageErrors.length ? x.pageErrors.join(' / ') : 'none'} (${x.files.map((f) => `[${f}](${f})`).join(' · ')})`,
    );
  L.push('');
  L.push('## The Cultural Entrance (Assignment 02, #/preview/playground)', '');
  L.push(`Clock ${PG_TIME} (after Drop issue 3). App Home requested the preview's faces: ${r.playground.appHomeFaceRequests.length ? r.playground.appHomeFaceRequests.join(', ') : 'no'}. Entry bundle contains the preview: ${r.bundle.entryContainsPlayground ? 'YES' : 'no'}; chunks: ${r.bundle.playgroundChunks.map((c) => `${c.file} ${c.bytes} B (${c.gzip} B gzip)`).join(', ') || 'NONE'}; font files: ${r.bundle.playgroundFontFiles.join(', ') || 'NONE'}.`, '');
  for (const x of r.playground.states)
    L.push(
      `- ${!x.broken.length && !x.problems.length && !x.axe.length && x.overflowPx <= 1 && !x.pageErrors.length ? '✅' : '❌'} ${x.state} @ ${x.width}px: ${x.images.length} photograph(s), ${x.images.filter((i) => i.loaded).length} loaded${x.problems.length ? `; PROBLEMS: ${x.problems.join('; ')}` : ''}; faces requested: ${x.fonts.join(', ') || 'none'}; axe ${x.axe.length ? x.axe.map((a) => `\`${a.id}\` (${a.impact}, ${a.nodes}) ${a.targets.join(' / ')}`).join('; ') : 'no violations'}; overflow ${x.overflowPx}px${x.offenders.length ? ` (${x.offenders.join(', ')})` : ''}; ${x.broken.length ? `BROKEN words: ${x.broken.join(', ')}` : 'no broken words'}; errors ${x.pageErrors.length ? x.pageErrors.join(' / ') : 'none'} (${x.files.map((f) => `[${f}](${f})`).join(' · ')})`,
    );
  L.push('', '### The connected world: a complete journey (Assignment 03)', '');
  for (const jr of r.playground.journey) {
    L.push(`- ${jr.problems.length ? '❌' : '✅'} ${jr.width}px: ${jr.steps.map((x) => `[${x.at}](${x.file})`).join(' → ')}${jr.problems.length ? `; PROBLEMS: ${jr.problems.join('; ')}` : ''}`);
    L.push(`  - trail at each step: ${jr.steps.map((x) => (x.trail.length ? x.trail.join(' / ') : '—')).join(' | ')}`);
  }
  L.push('');
  L.push('## Visual Discovery I: authentic imagery', '');
  L.push(`States are captured with the clock at ${VD_TIME}, when Drop issue 3 (with Madlib) is current. Each state has an explicit expectation: the named photo, loaded, with its exact caption, or (for type-only states) no image at all. Any mismatch is a finding. CLS is the page's total layout shift during load, from any cause (fonts, data, images); it is reported for comparison with the before run and is not a finding. "Figure shift" is the part of that total from shifts in which a moved element is an image, a figure or inside a figure; it shows which elements moved, not what caused the move. Figure shift above 0.01 counts as a finding. That a photo loading does not move the content around it is tested separately, with a held image response, in browser-tests/visual-discovery.test.ts. Curiosity to Experience: each discovery state also has an explicit "Beyond the screen" expectation (game centers invites to \`pl-lowry-parcade\` via \`#/local?place=pl-lowry-parcade\`; the others show no invitation); a missing, misdirected or unexpected invitation is a finding, and where one is shown, a \`-beyond.jpg\` screenshot shows it in context.`, '');
  L.push('Processed image weights (dist/images/editorial):', '');
  for (const w of r.vdWeights) L.push(`- \`${w.file}\`: ${w.bytes === null ? 'not present' : `${w.bytes.toLocaleString('en-US')} bytes (${(w.bytes / 1024).toFixed(1)} KB)`}`);
  L.push('');
  for (const x of r.visualDiscovery)
    L.push(
      `- ${!x.problems.length && !x.axe.length && x.overflowPx <= 1 && !x.pageErrors.length && x.figureShift <= 0.01 ? '✅' : '❌'} ${x.state} @ ${x.width}px: ${x.problems.length ? `EXPECTATION FAILED: ${x.problems.join('; ')}; ` : 'as expected; '}${x.beyond === undefined ? '' : x.beyond ? `"Beyond the screen" → ${x.beyond.place} (${x.beyond.href}); ` : 'no "Beyond the screen" invitation; '}${x.images.length ? x.images.map((i) => `\`${i.file}\` (${i.complete ? 'loaded' : 'NOT LOADED'}, loading=${i.loading ?? 'auto'}, natural ${i.natural}, shown ${i.rendered}${i.caption ? `, caption "${i.caption}"` : ''})`).join('; ') : 'no images'}; CLS ${x.cls} (figure shift ${x.figureShift}); axe ${x.axe.length ? x.axe.map((a) => `\`${a.id}\` (${a.impact}, ${a.nodes}) ${a.targets.join(' / ')}`).join('; ') : 'no violations'}; overflow ${x.overflowPx}px${x.offenders.length ? ` (${x.offenders.join(', ')})` : ''}; errors ${x.pageErrors.length ? x.pageErrors.join(' / ') : 'none'} (${x.files.map((f) => `[${f}](${f})`).join(' · ')})`,
    );
  L.push('');
  L.push('## Shell atmospheres (Creative Slice 03, Phase 3.3)', '');
  for (const x of r.shell)
    L.push(
      `- ${x.applied && x.serifOk && !x.axe.length && x.overflowPx <= 1 && !x.pageErrors.length ? '✅' : '❌'} ${x.state}, ${x.view} @ ${x.width}px: ${x.applied ? 'applied' : 'NOT APPLIED'} (${x.detail}); Newsreader ${x.serifOk ? 'as expected' : 'UNEXPECTED'}; axe ${x.axe.length ? x.axe.map((a) => `\`${a.id}\` (${a.impact}, ${a.nodes}) ${a.targets.join(' / ')}`).join('; ') : 'no violations'}; overflow ${x.overflowPx}px${x.offenders.length ? ` (${x.offenders.join(', ')})` : ''}; errors ${x.pageErrors.length ? x.pageErrors.join(' / ') : 'none'} ([${x.file}](${x.file}))`,
    );
  L.push('');
  L.push('## Cover headline', '');
  for (const c of r.cover) L.push(`- ${c.pass ? '✅' : '❌'} ${c.width}px: ${c.fontSize}, ${c.lines} line(s), ${c.brokenWords.length ? `BROKEN: ${c.brokenWords.join(', ')}` : 'no broken words'}${c.overflow ? ', OVERFLOW' : ''} ([${c.file}](${c.file}))`);
  L.push('');
  L.push('## Reduced motion', '');
  for (const m of r.reducedMotion) L.push(`- ${m.pass ? '✅' : '❌'} ${m.width}px: "${m.status}", stamp animation-duration ${m.animationDuration} ([${m.file}](${m.file}))`);
  L.push('', '## Fonts and bundle', '');
  L.push(`- ${r.home.pass ? '✅' : '❌'} The default app shell (#/) requests no Caveat files (${r.home.requests} requests, loaded: ${r.home.loaded}) and no Newsreader files (${r.home.serifRequests} requests)`);
  L.push(`- ${r.bundle.entryReferencesCaveat ? '❌' : '✅'} App entry files (${r.bundle.entryFiles.join(', ')}) declare no Caveat font files`);
  L.push(`- ${!r.bundle.entryDeclaresNewsreader || r.bundle.newsreaderFiles.length !== 3 ? '❌' : '✅'} The Quiet Room's serif (Newsreader) is self-hosted, declared once with the app's styles and fetched only when used: ${r.bundle.newsreaderFiles.join(', ') || 'NOT FOUND'}`);
  L.push(`- ${r.bundle.entryContainsPrototype || !r.bundle.prototypeChunks.length ? '❌' : '✅'} The prototype is a separate chunk: ${r.bundle.prototypeChunks.map((c) => `${c.file} ${c.bytes} B (${c.gzip} B gzip)`).join(', ') || 'NOT FOUND'}`);
  L.push(`- ${r.bundle.entryContainsLiving || !r.bundle.livingChunks.length ? '❌' : '✅'} The discovery preview is a separate chunk: ${r.bundle.livingChunks.map((c) => `${c.file} ${c.bytes} B (${c.gzip} B gzip)`).join(', ') || 'NOT FOUND'}`);
  L.push(`- ${r.bundle.entryContainsStyleGuide ? '❌' : '✅'} The style guide is a separate chunk: ${r.bundle.styleGuideChunks.map((c) => `${c.file} ${c.bytes} B (${c.gzip} B gzip)`).join(', ')}`);
  L.push(`- Caveat Bold, Latin: ${r.bundle.caveatLatinBold.map((c) => `${c.file} ${c.bytes} B`).join(', ')} (budget ${FONT_BUDGET} B; WOFF2 is already compressed)`);
  L.push(`- All Caveat files in the build: ${r.bundle.caveatFiles.join(', ')}`);
  L.push(`- Blocked external requests: ${r.blockedHosts.length ? r.blockedHosts.join(', ') : 'none'}`, '');
  return L.join('\n');
}

async function run() {
  await rm(OUT, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });
  await stat(join(DIST, 'index.html'));
  const { server, origin } = await serveDist(DIST);
  const browser = await chromium.launch(process.env.PP_CHROME ? { executablePath: process.env.PP_CHROME } : {});
  const blocked = new Set<string>();
  try {
    const widths: WidthResult[] = [];
    for (const w of Object.keys(WIDTHS).map(Number)) widths.push(await capture(browser, origin, w, blocked));
    const motion = [];
    for (const w of Object.keys(WIDTHS).map(Number)) motion.push(await reducedMotion(browser, origin, w, blocked));
    const home = await homeLoadsNoCaveat(browser, origin, blocked);
    const cover = await coverChecks(browser, origin, blocked);
    const atmospheres = await atmosphereChecks(browser, origin, blocked);
    const prototype = await prototypeChecks(browser, origin, blocked);
    const shell = await shellChecks(browser, origin, blocked);
    const living = await livingChecks(browser, origin, blocked);
    const playground = await playgroundChecks(browser, origin, blocked);
    const visualDiscovery = await visualDiscoveryChecks(browser, origin, blocked);
    const vdWeights = await visualDiscoveryWeights();
    const b = await bundle();
    const fontOk = b.caveatLatinBold.length === 1 && b.caveatLatinBold.every((c) => c.bytes <= FONT_BUDGET);
    const findings =
      widths.reduce(
        (n, w) =>
          n +
          w.axe.length +
          (w.overflowPx > 1 ? 1 : 0) +
          w.pageErrors.length +
          w.decor.exposed +
          (w.fonts.caveatLoaded ? 0 : 1) +
          [...w.keyboard, ...w.focus, ...w.navigation, ...w.states].filter((k) => !k.pass).length,
        0,
      ) +
      motion.filter((m) => !m.pass).length +
      cover.filter((c) => !c.pass).length +
      atmospheres.reduce((n, a) => n + (a.applied ? 0 : 1) + (a.nameplate.pass ? 0 : 1) + a.axe.length + (a.overflowPx > 1 ? 1 : 0) + a.pageErrors.length, 0) +
      (home.pass ? 0 : 1) +
      (b.entryReferencesCaveat ? 1 : 0) +
      (b.entryContainsStyleGuide ? 1 : 0) +
      prototype.reduce((n, p) => n + p.broken.length + p.axe.length + (p.overflowPx > 1 ? 1 : 0) + p.pageErrors.length, 0) +
      (b.entryContainsPrototype || !b.prototypeChunks.length ? 1 : 0) +
      (!b.entryDeclaresNewsreader || b.newsreaderFiles.length !== 3 ? 1 : 0) +
      shell.reduce((n, x) => n + (x.applied ? 0 : 1) + (x.serifOk ? 0 : 1) + x.axe.length + (x.overflowPx > 1 ? 1 : 0) + x.pageErrors.length, 0) +
      living.reduce((n, x) => n + x.broken.length + x.axe.length + (x.overflowPx > 1 ? 1 : 0) + x.pageErrors.length, 0) +
      visualDiscovery.reduce((n, x) => n + x.problems.length + x.axe.length + (x.overflowPx > 1 ? 1 : 0) + x.pageErrors.length + (x.figureShift > 0.01 ? 1 : 0), 0) +
      (b.entryContainsLiving || !b.livingChunks.length ? 1 : 0) +
      playground.states.reduce((n, x) => n + x.broken.length + x.problems.length + x.axe.length + (x.overflowPx > 1 ? 1 : 0) + x.pageErrors.length, 0) +
      (playground.appHomeFaceRequests.length ? 1 : 0) +
      playground.journey.reduce((n, x) => n + x.problems.length, 0) +
      (b.entryContainsPlayground || !b.playgroundChunks.length || b.playgroundFontFiles.length !== 2 ? 1 : 0) +
      (fontOk ? 0 : 1);
    return { branch: opt('branch') ?? 'local', commit: opt('commit') ?? 'local', findings, widths, reducedMotion: motion, cover, atmospheres, prototype, shell, living, playground, visualDiscovery, vdWeights, home, bundle: b, blockedHosts: [...blocked].sort() };
  } finally {
    await browser.close();
    server.close();
  }
}

const result = await run();
await writeFile(join(OUT, 'report.json'), JSON.stringify(result, null, 1));
await writeFile(join(OUT, 'REPORT.md'), markdown(result));
console.log(markdown(result));
if (process.argv.includes('--strict') && result.findings) {
  console.log(`Strict mode: ${result.findings} finding(s).`);
  process.exit(1);
}
