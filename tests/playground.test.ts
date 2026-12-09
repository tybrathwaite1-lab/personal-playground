/**
 * Creative Integration, Assignment 02: The Cultural Entrance, the unlisted Creative Study 06
 * preview (#/preview/playground). Isolation, Issue One's content and imagery, the publication
 * boundary, the approved fonts and the Ultraviolet colour pairs.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { IMAGES } from '../src/data/images.ts';
import { SEED_PLACES } from '../src/data/places.ts';
import { DOJO_TICKET, HELLO, INTERIM, ISSUE_ONE, liveEntries, newYorkDate, tabFrom, TABS } from '../src/preview/playground/issue.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (p: string) => readFileSync(join(root, p), 'utf8');
const files = (dir: string): string[] =>
  readdirSync(join(root, dir)).flatMap((f) => {
    const p = join(dir, f);
    return statSync(join(root, p)).isDirectory() ? files(p) : [p];
  });
const { parseHash, ROUTES, PREVIEWS } = await import('../src/hooks/useRoute.ts');

const editions = readdirSync(join(root, 'content/drop/editions')).map((f) => JSON.parse(read(`content/drop/editions/${f}`)) as { issue: number; publishDate: string; items: { id: string }[] });
const discoveries = readdirSync(join(root, 'content/discoveries'))
  .filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(read(`content/discoveries/${f}`)) as { id: string; status: string });

/** The images approved for Issue One (owner, 2026-12-07), plus the two already cleared (H4, F6). */
const APPROVED = ['img-daigo-evo-2011', 'img-mf-doom-2011', 'img-shing02-bpm-2011', 'img-meikyoku-kissa-lion-2020', 'img-dreamcast-controller-vmu', 'img-dreamcast-console', 'img-dreamcast-vmu', 'img-madlib-echoplex-2014', 'img-mikado-takadanobaba-2024'];

test('an unlisted preview: a hidden route, never in navigation, code-split, its own title', () => {
  assert.ok(PREVIEWS.includes('preview/playground'));
  assert.ok(!(ROUTES as string[]).includes('preview/playground'));
  const r = parseHash('#/preview/playground?tab=go-out');
  assert.equal(r.preview, 'preview/playground');
  assert.equal(r.name, 'home', 'not an app route');
  assert.equal(r.params.get('tab'), 'go-out');
  const app = read('src/App.tsx');
  assert.match(app, /lazy\(\(\) => import\('\.\/preview\/playground\/Playground'\)\)/);
  assert.equal(/^import [^;]*preview\/playground/m.test(app), false, 'no static import');
  // Nothing in the app links to it: only the preview itself names its route.
  const code = (f: string) => read(f).replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  const linkers = files('src').filter((f) => /\.(tsx?|css)$/.test(f) && code(f).includes('preview/playground'));
  assert.deepEqual(linkers.sort(), [
    'src/App.tsx',
    'src/hooks/useRoute.ts',
    'src/preview/playground/Discovery.tsx',
    'src/preview/playground/Playground.tsx',
    'src/preview/playground/issue.ts',
    'src/preview/playground/world.ts',
  ]);
});

test('isolated: reads only the public Weekly Drop file and the public discoveries.json; the one thing it can save is a Weekly Drop discovery, through the app’s own Save; tracks nothing', () => {
  for (const f of files('src/preview/playground')) {
    const s = read(f);
    assert.equal(/localStorage|sessionStorage|indexedDB|document\.cookie/.test(s), false, `${f}: storage`);
    assert.equal(/sendBeacon|XMLHttpRequest|navigator\.|WebSocket|EventSource|import\(/.test(s), false, `${f}: network`);
    // Assignment 04 decision 8: one read, in one module, of one public file (published standalone
    // discoveries). Nothing else in the preview fetches.
    const fetches = [...s.matchAll(/fetch\(([^)]*)\)/g)].map((m) => m[1]);
    assert.deepEqual(fetches, f === 'src/preview/playground/standalone.ts' ? ['`${import.meta.env.BASE_URL}${PUBLIC_FILE}`'] : [], `${f}: network`);
    assert.equal(/useStore|useSync|useAppearance|useWeather|usePulse|useAtmosphere/.test(s), false, `${f}: personal app state`);
    // App hooks: only the Weekly Drop's public library (Assignment 03), and only in the shell.
    const hooks = [...s.matchAll(/from '\.\.\/\.\.\/hooks\/([^']+)'/g)].map((m) => m[1]);
    assert.deepEqual(hooks, f === 'src/preview/playground/Playground.tsx' ? ['useDrop'] : [], `${f}: app hooks`);
    // Saving: the app's own SaveButton, only on a discovery, and only with the Weekly Drop's kind.
    const ui = [...s.matchAll(/import \{([^}]*)\} from '\.\.\/\.\.\/components\/ui'/g)].flatMap((m) => m[1].split(',').map((x) => x.trim()));
    assert.deepEqual(ui, f === 'src/preview/playground/Discovery.tsx' ? ['SaveButton'] : [], `${f}: app components`);
  }
  assert.match(read('src/preview/playground/standalone.ts'), /export const PUBLIC_FILE = 'data\/discoveries\.json';/, 'the public file the build writes, published records only');
  assert.doesNotMatch(read('src/preview/playground/standalone.ts'), /method|body:|headers/, 'a plain GET, nothing sent');
  const world = read('src/preview/playground/world.ts');
  assert.match(world, /kind: 'drop' as const/, 'the saved kind is the Weekly Drop’s');
  assert.equal((world.match(/kind: '/g) ?? []).length, 1, 'and no other');
});

test('the four destinations: Home, Explore, Go out, My finds; unknown tabs fall back to Home', () => {
  assert.deepEqual(TABS.map((t) => t.label), ['Home', 'Explore', 'Go out', 'My finds']);
  assert.equal(tabFrom('go-out'), 'go-out');
  assert.equal(tabFrom('nope'), 'home');
  assert.equal(tabFrom(null), 'home');
});

test('Issue One names only approved photographs, each explicitly, and Shing02 only in a small slot', () => {
  const used = ISSUE_ONE.entries.flatMap((e) => e.images);
  for (const i of used) {
    const meta = IMAGES.find((m) => m.id === i.id);
    assert.ok(meta, `${i.id} is registered`);
    assert.ok(APPROVED.includes(i.id), `${i.id} is approved`);
    assert.ok(meta.kind === 'subject' || meta.kind === 'contextual', `${i.id}: a real subject or example, never a mood photo`);
  }
  assert.deepEqual([...new Set(used.map((i) => i.id))].sort(), [...APPROVED].sort(), 'every approved image is used once');
  // 683 px original: small slots only, never enlarged.
  assert.deepEqual(used.filter((i) => i.smallOnly).map((i) => i.id), ['img-shing02-bpm-2011']);
  const shing = ISSUE_ONE.entries.find((e) => e.images.some((i) => i.id === 'img-shing02-bpm-2011'))!;
  assert.equal(shing.slot, 'listening');
  // F3 (Hey arcade) was assessed and not used: the owner's rule was to use cleared F6 if uncertain.
  assert.ok(!IMAGES.some((m) => /shmup|hey.arcade/i.test(m.id + m.download)), 'F3 not registered');
});

test('Home greets as the Playground; Daigo is featured on an entrance wall with neighbours; the issue is supporting metadata', () => {
  assert.equal(HELLO.title, 'Stay curious.');
  assert.ok(HELLO.breadth.length >= 4, 'the breadth of the Playground, at a glance');
  assert.equal(ISSUE_ONE.title, 'Loops & Combos');
  assert.deepEqual(ISSUE_ONE.entries.map((e) => [e.id, e.slot, e.group]), [
    ['daigo', 'lead', 'stage'],
    ['madvillain', 'pair', 'stage'],
    ['dreamcast', 'objects', 'stage'],
    ['nujabes', 'listening', 'wall'],
    ['lion', 'interruption', 'wall'],
    ['dojo', 'bridge', 'wall'],
    ['vmu', 'interlude', 'wall'],
  ]);
  assert.equal(ISSUE_ONE.entries[0].images[0].id, 'img-daigo-evo-2011');
  // Short words on the wall: no entry reads like an article.
  for (const e of ISSUE_ONE.entries) assert.ok(e.dek.length <= 140, `${e.id}: ${e.dek.length} characters`);
  // One link per entry, its own destination: no two entries lead to the same place.
  const hrefs = ISSUE_ONE.entries.filter((e) => e.link).map((e) => e.link!.href);
  assert.equal(new Set(hrefs).size, hrefs.length, 'no redundant destinations');
  assert.ok(ISSUE_ONE.ending.title.length > 0);
});

test('editorial corrections (review of PR #65): no inaccurate or assumed claims', () => {
  const words = JSON.stringify(ISSUE_ONE) + JSON.stringify(HELLO) + JSON.stringify(DOJO_TICKET);
  assert.doesNotMatch(words, /never showed his face/i, 'MF DOOM performed unmasked early in his career');
  assert.doesNotMatch(words, /minutes from (your )?home|from home/i, 'no assumed travel time');
  assert.doesNotMatch(words, /Nothing else loads|nothing plays on its own/i, 'the ending does not explain the page');
  // The Dojo: only what the venue's own event pages say, checked on a date.
  const dojo = ISSUE_ONE.entries.find((e) => e.id === 'dojo')!;
  assert.doesNotMatch(dojo.dek + DOJO_TICKET.recent, /3rd Strike/, 'the latest edition (6 Dec 2026) ran Tekken 8, SF6 and USF4');
});

test('every link leads somewhere that exists, and says honestly where it goes', () => {
  const ready = new Set(discoveries.filter((d) => d.status === 'ready').map((d) => d.id));
  const check = (href: string) => {
    assert.match(href, /^#\//, `${href}: an in-app hash route`);
    const r = parseHash(href);
    if (r.preview === 'preview/living') {
      const d = r.params.get('d');
      if (d) assert.ok(ready.has(d), `${href}: a ready discovery`);
      return 'preview';
    }
    if (r.preview === 'preview/playground') {
      // A discovery in this preview's connected world: a Weekly Drop item, or a published standalone record.
      const d = r.params.get('d');
      const standalone = discoveries.find((x) => x.id === d);
      assert.ok(d && (editions.some((ed) => ed.items.some((i) => i.id === d)) || standalone?.status === 'published'), `${href}: a Weekly Drop item or a published record`);
      return 'preview';
    }
    assert.equal(r.preview, null, href);
    assert.ok((ROUTES as string[]).includes(href.slice(2).split('?')[0]), `${href}: an app route`);
    if (r.name === 'drop' && r.params.has('issue')) {
      const ed = editions.find((e) => String(e.issue) === r.params.get('issue'));
      assert.ok(ed, `${href}: edition exists`);
      assert.ok(ed.items.some((i) => i.id === r.params.get('item')), `${href}: item in that edition`);
    }
    if (r.name === 'local' && r.params.has('place')) {
      const place = SEED_PLACES.find((p) => p.id === r.params.get('place'));
      assert.ok(place && place.status === 'verified', `${href}: a verified place`);
    }
    return 'current-app';
  };
  for (const e of ISSUE_ONE.entries) if (e.link) assert.equal(check(e.link.href), e.link.opens, `${e.id}: opens`);
  for (const page of Object.values(INTERIM)) for (const l of page.links) check(l.href);
});

test('scheduled content is never shown early: Drop-backed entries carry their edition date and wait for it', () => {
  const inWorld = ISSUE_ONE.entries.filter((x) => x.link?.href.startsWith('#/preview/playground?d='));
  assert.deepEqual(inWorld.map((e) => e.id), ['daigo', 'madvillain', 'dreamcast', 'nujabes']);
  // Daigo opens a standalone record (Assignment 04 decision 4), published on the day its link went in.
  const daigo = discoveries.find((x) => x.id === parseHash(inWorld[0].link!.href).params.get('d'))!;
  assert.deepEqual([daigo.id, daigo.status, daigo.publishDate], ['evo-moment-37', 'published', '2026-12-08']);
  const dropBacked = inWorld.slice(1);
  for (const e of dropBacked) {
    const d = parseHash(e.link!.href).params.get('d');
    const ed = editions.find((x) => x.items.some((i) => i.id === d))!;
    assert.ok(ed, `${e.id}: ${d} is a Weekly Drop item`);
    assert.equal(e.dropPublishDate, ed.publishDate, `${e.id}: the edition's date`);
    assert.ok(ed.publishDate <= ISSUE_ONE.date, `${e.id}: published by the issue's date`);
  }
  const at = (iso: string) => liveEntries(ISSUE_ONE, Date.parse(iso)).map((e) => e.id);
  // New York dates, at the boundary.
  assert.equal(newYorkDate(Date.parse('2026-11-27T04:59:00Z')), '2026-11-26');
  assert.equal(newYorkDate(Date.parse('2026-11-27T05:00:00Z')), '2026-11-27');
  assert.deepEqual(at('2026-11-19T12:00:00-05:00'), ['daigo', 'lion', 'dojo', 'vmu']);
  assert.deepEqual(at('2026-11-21T15:00:00-05:00'), ['daigo', 'dreamcast', 'lion', 'dojo', 'vmu']);
  assert.deepEqual(at('2026-11-26T23:59:00-05:00'), ['daigo', 'dreamcast', 'lion', 'dojo', 'vmu']);
  assert.deepEqual(at('2026-11-27T00:00:00-05:00'), ISSUE_ONE.entries.map((e) => e.id));
});

test('the Dojo ticket: verified against the venue on its date, with a route to upcoming events and no invented date', () => {
  assert.equal(DOJO_TICKET.verifiedAt, '2026-12-08');
  assert.equal(DOJO_TICKET.source.href, 'https://lowryparcade.com/events/list/');
  assert.equal(DOJO_TICKET.fee, '$5 dojo fee + $10 entry');
  assert.match(DOJO_TICKET.when, /^Sunday, 1–7 pm, most months$/);
  const place = SEED_PLACES.find((p) => p.id === 'pl-lowry-parcade')!;
  assert.ok(place.address.startsWith('1213 W Waters Ave'));
  assert.ok(DOJO_TICKET.where.includes('1213 W Waters Ave'));
  const shown = [DOJO_TICKET.admit, DOJO_TICKET.name, DOJO_TICKET.when, DOJO_TICKET.where, DOJO_TICKET.fee, DOJO_TICKET.recent].join(' ');
  assert.equal(/\b(19|20)\d\d\b|January|February|March|April|May|June|July|August|September|October|November|December/.test(shown), false, 'no date on the ticket');
});

test('the approved display faces: self-hosted, OFL, declared only by the preview, exactly as recorded', () => {
  const faces = [
    { dir: 'src/styles/fonts/red-hat-display', file: 'red-hat-display-latin-900-italic.woff2', family: 'Red Hat Display' },
    { dir: 'src/styles/fonts/unbounded', file: 'unbounded-latin-700-normal.woff2', family: 'Unbounded' },
  ];
  for (const f of faces) {
    const buf = readFileSync(join(root, f.dir, f.file));
    const sha = createHash('sha256').update(buf).digest('hex');
    const readme = read(`${f.dir}/README.md`);
    assert.ok(readme.includes(sha) && readme.includes(String(buf.length)), `${f.file}: size and hash recorded`);
    assert.match(read(`${f.dir}/OFL.txt`), /SIL Open Font License, Version 1\.1/);
    assert.deepEqual(readdirSync(join(root, f.dir)).sort(), ['OFL.txt', 'README.md', f.file].sort(), `${f.dir}: one file`);
    // Declared only by the preview's own stylesheet, so nothing else requests it.
    const declarers = files('src').filter((p) => p.endsWith('.css') && new RegExp(`font-family:\\s*'${f.family}'`).test(read(p).replace(/\/\*[\s\S]*?\*\//g, '')) && /@font-face/.test(read(p)));
    assert.deepEqual(declarers, ['src/preview/playground/playground.css'], f.family);
  }
  assert.equal(/red-hat|unbounded/i.test(read('src/main.tsx') + read('src/styles/index.css') + read('index.html')), false, 'not loaded with the app shell');
  assert.equal(/fontsource\/(red-hat|unbounded)/.test(read('package.json')), false, 'no new dependency');
});

// ─── Ultraviolet colour pairs ──────────────────────────────────────────────
type RGB = [number, number, number];
const block = /\.ultraviolet \{([^}]*)\}/.exec(read('src/styles/tokens.css'))![1];
const tok = (name: string): RGB => {
  const m = new RegExp(`--${name}:\\s*(\\d+) (\\d+) (\\d+);`).exec(block);
  assert.ok(m, name);
  return [Number(m[1]), Number(m[2]), Number(m[3])];
};
const lum = ([r, g, b]: RGB) => {
  const f = (c: number) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const contrast = (a: RGB, b: RGB) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);

test('Ultraviolet: every text pair ≥ 4.5:1 and the focus ring ≥ 3:1, on each background it is used on', () => {
  const texts = ['fg', 'fg-muted', 'accent', 'uv-cyan', 'uv-orchid'] as const;
  for (const bg of ['surface', 'uv-raised', 'uv-nav'] as const) {
    for (const t of texts) assert.ok(contrast(tok(t), tok(bg)) >= 4.5, `${t} on ${bg}: ${contrast(tok(t), tok(bg)).toFixed(2)}:1`);
    assert.ok(contrast(tok('focus'), tok(bg)) >= 3, `focus on ${bg}`);
    assert.ok(contrast(tok('control'), tok(bg)) >= 3, `control on ${bg}`);
  }
  // Designed objects: dark text on the print, the listening card (orchid) and the ticket (pink).
  for (const bg of ['uv-print', 'uv-orchid', 'uv-pink'] as const) assert.ok(contrast(tok('surface'), tok(bg)) >= 4.5, `surface text on ${bg}`);
  assert.ok(contrast(tok('uv-print-ink'), tok('uv-print')) >= 4.5, 'caption ink on the print');
  // Hover on a link: dark text on cyan.
  assert.ok(contrast(tok('surface'), tok('uv-cyan')) >= 4.5, 'hover');
  // Not a production surface: the surface list and the app's own pairs are untouched.
  assert.equal(/\.surface-ultraviolet/.test(read('src/styles/tokens.css')), false);
});

test('local photographs exist for every image only where the build fetches them (no committed imagery)', () => {
  // public/images/editorial is generated by scripts/images/fetch.ts in CI and is gitignored.
  assert.match(read('.gitignore'), /^public\/images\/editorial\/$/m);
  for (const id of APPROVED) assert.ok(IMAGES.some((m) => m.id === id && m.download.startsWith('https://upload.wikimedia.org/')), id);
  assert.ok(existsSync(join(root, 'scripts/images/fetch.ts')));
});
