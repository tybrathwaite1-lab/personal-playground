/**
 * Creative Build 02: After hours. The cover is the approved forest surface with a mustard band;
 * Morning and Afternoon are unchanged. The night glow is capped so that every text pair on the
 * forest surface stays ≥ 4.5:1 even at the glow's peak, and the cover stands apart from the page
 * by hue and lightness (it used to be a near-black, nearly colourless surface on a near-black page).
 * Colours and strengths are read from the real CSS, so a later edit can't quietly break this.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ATMOSPHERE_SURFACES } from '../src/utils/atmosphere.ts';

const css = readFileSync(new URL('../src/styles/index.css', import.meta.url), 'utf8');
const tokens = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');

type RGB = [number, number, number];
const palette = (name: string): RGB => {
  const m = new RegExp(`--${name}:\\s*(\\d+) (\\d+) (\\d+);`).exec(tokens);
  assert.ok(m, name);
  return [Number(m[1]), Number(m[2]), Number(m[3])];
};
/** A surface's token: a triplet or a var() to a palette entry. */
function surfaceToken(surface: string, token: string): RGB {
  const block = new RegExp(`\\.surface-${surface} \\{([^}]*)\\}`).exec(tokens)?.[1];
  assert.ok(block, surface);
  const v = new RegExp(`--${token}:\\s*([^;]+);`).exec(block)?.[1].trim();
  assert.ok(v, `${surface} --${token}`);
  const ref = /^var\(--([\w-]+)\)$/.exec(v);
  if (ref) return palette(ref[1]);
  const [r, g, b] = v.split(/\s+/).map(Number);
  return [r, g, b];
}
const lum = ([r, g, b]: RGB) => {
  const f = (c: number) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const contrast = (a: RGB, b: RGB) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
const mix = (a: RGB, b: RGB, t: number): RGB => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t) as RGB;
const saturation = ([r, g, b]: RGB) => {
  const [mx, mn] = [Math.max(r, g, b) / 255, Math.min(r, g, b) / 255];
  const l = (mx + mn) / 2;
  return mx === mn ? 0 : (mx - mn) / (1 - Math.abs(2 * l - 1));
};

test('After hours: a forest cover with a mustard band; Morning and Afternoon unchanged', () => {
  assert.deepEqual(ATMOSPHERE_SURFACES, {
    morning: { cover: 'cream', band: 'orange' },
    afternoon: { cover: 'teal', band: 'cream' },
    'after-hours': { cover: 'forest', band: 'mustard' },
  });
});

test('After hours stands apart from the page by hue and lightness, and its band contrasts', () => {
  const page = palette('pp-ink');
  const forest = surfaceToken('forest', 'surface');
  const editorial = surfaceToken('editorial', 'surface');
  // Before: the editorial ink cover was 1.17:1 against the page with saturation 0.09.
  assert.ok(contrast(editorial, page) < 1.2 && saturation(editorial) < 0.1, 'the old night cover, for reference');
  assert.ok(contrast(forest, page) >= 1.4, `cover vs page ${contrast(forest, page).toFixed(2)}:1`);
  assert.ok(saturation(forest) >= 0.4, `cover saturation ${saturation(forest).toFixed(2)}`);
  const band = surfaceToken('mustard', 'surface');
  assert.ok(contrast(band, page) >= 3, `band vs page ${contrast(band, page).toFixed(2)}:1`);
});

test("the night glow never takes a forest text pair below 4.5:1, even at the glow's peak", () => {
  const rule = /\[data-atmosphere='after-hours'\] \.atmos-glow \{([^}]*)\}/.exec(css)?.[1];
  assert.ok(rule, 'the after-hours glow rule');
  const opacity = Number(/opacity:\s*([\d.]+)/.exec(rule)?.[1]);
  // Each layer: radial-gradient(<rx>% <ry>% at <x>% <y>%, rgb(var(--colour) / <alpha>), transparent <stop>%).
  const layers = [...rule.matchAll(/radial-gradient\(([\d.]+)% ([\d.]+)% at ([\d.]+)% ([\d.]+)%, rgb\(var\(--(pp-ns-[\w-]+)\) \/ ([\d.]+)\), transparent ([\d.]+)%\)/g)].map((m) => ({
    rx: Number(m[1]) / 100,
    ry: Number(m[2]) / 100,
    cx: Number(m[3]) / 100,
    cy: Number(m[4]) / 100,
    colour: palette(m[5]),
    alpha: Number(m[6]) * opacity,
    stop: Number(m[7]) / 100,
  }));
  assert.equal(layers.length, 2, 'two glow layers, each parsed');
  const surface = surfaceToken('forest', 'surface');
  const texts: [string, RGB][] = [
    ['fg', surfaceToken('forest', 'fg')],
    ['fg-muted', surfaceToken('forest', 'fg-muted')],
    ['accent', surfaceToken('forest', 'accent')],
  ];
  // The glow as painted: each layer fades linearly from its centre to transparent at `stop` of
  // its ellipse, and later layers paint over earlier ones. Position and radii are percentages of
  // the cover's own width and height, so in those coordinates the picture is the same at every
  // width: one 51 × 51 sample grid over the cover covers phones and desktops, peaks included.
  const at = (x: number, y: number): RGB =>
    layers.reduce((bg, l) => {
      const d = Math.hypot((x - l.cx) / l.rx, (y - l.cy) / l.ry);
      const a = d >= l.stop ? 0 : l.alpha * (1 - d / l.stop);
      return a > 0 ? mix(bg, l.colour, a) : bg;
    }, surface);
  let worst = { ratio: Infinity, where: '' };
  for (let i = 0; i <= 50; i++)
    for (let j = 0; j <= 50; j++) {
      const bg = at(i / 50, j / 50);
      for (const [name, fg] of texts) {
        const r = contrast(fg, bg);
        if (r < worst.ratio) worst = { ratio: r, where: `${name} at ${i * 2}%, ${j * 2}%` };
      }
    }
  assert.ok(worst.ratio >= 4.5, `worst text pair on the glow: ${worst.ratio.toFixed(2)}:1 (${worst.where})`);
  for (const l of layers) for (const [name, fg] of texts) assert.ok(contrast(fg, mix(surface, l.colour, l.alpha)) >= 4.5, `${name} at a layer's peak`);
  // And it is a visible glow, stronger than before at its peak.
  assert.ok(Math.max(...layers.map((l) => l.alpha)) > 0.11, 'more visible than the old 0.2 × 0.55 glow');
});
