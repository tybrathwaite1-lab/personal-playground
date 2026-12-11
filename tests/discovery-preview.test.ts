/**
 * PR 3, discovery experience: the unlisted preview file (src/discovery/preview.ts, built into
 * public/data/preview/living.json) and the preview page's data layer (src/preview/living/data.ts).
 * The production publication boundary (publicDiscoveryFile, discoveries.json) must not move.
 * Dates are always explicit.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { previewDiscoveryFile, previewEligible, publicDiscoveryFile, type DiscoveryRecord } from '../src/discovery/index.ts';
import { connections, href, ID_PATTERN, isRealDate, longDate, lookup, parsePreview, PREVIEW_FILE } from '../src/preview/living/data.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const TODAY = '2026-11-25';
const content = (): DiscoveryRecord[] =>
  readdirSync(join(root, 'content/discoveries'))
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => JSON.parse(readFileSync(join(root, 'content/discoveries', f), 'utf8')) as DiscoveryRecord);
const record = (over: Partial<DiscoveryRecord> & Record<string, unknown> = {}): DiscoveryRecord =>
  ({
    schemaVersion: 1,
    id: 'sample-a',
    status: 'ready',
    title: 'A sample',
    subject: 'Sample A',
    context: 'Concise context.',
    nature: 'work',
    credits: [{ name: 'A. Maker', role: 'Artist' }],
    tags: ['sample'],
    destination: { url: 'https://example.org/work', label: 'The work', verifiedAt: TODAY },
    sources: [{ label: 'A source', url: 'https://example.org/about', kind: 'reference', verifiedAt: TODAY }],
    ...over,
  }) as DiscoveryRecord;
const rel = (to: string, basis: 'fact' | 'editorial' = 'editorial', relation = 'relates to') => ({ to, relation, note: `Why ${to}.`, basis });
/** Every key at any depth. */
const keys = (v: unknown): string[] => (Array.isArray(v) ? v.flatMap(keys) : v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => [k, ...keys(x)]) : []);

// ─── The preview file ────────────────────────────────────────────────
test('the real content on 2026-11-25: the ready records, never SEED, nothing published yet, with 5 of the 6 authored relations', () => {
  const records = content();
  const before = JSON.stringify(records);
  const file = previewDiscoveryFile(records, TODAY);
  assert.equal(file.preview, true);
  assert.equal(file.asOf, TODAY);
  assert.deepEqual(
    file.discoveries.map((r) => r.id),
    [
      // Game centers and Nakagin are published from 2026-12-08 (Assignment 04), so not yet here.
      'arboreal-serenade',
      'edgerton-high-speed-photography',
      'jazz-kissa',
      'low-tech-solar-website',
      'mauricio-lopez-60625',
      'return-of-the-obra-dinn',
      'strandbeest',
      'william-onyeabor',
    ],
  );
  assert.ok(!JSON.stringify(file).includes('seed-erosion-blocks'), 'the draft and every claim about it stay out, notes included');
  const claims = file.discoveries.flatMap((r) => (r.related ?? []).map((x) => `${r.id}→${x.to}`));
  assert.deepEqual(claims.sort(), [
    'arboreal-serenade→edgerton-high-speed-photography',
    'jazz-kissa→mauricio-lopez-60625',
    'low-tech-solar-website→strandbeest',
    'mauricio-lopez-60625→arboreal-serenade',
    'return-of-the-obra-dinn→low-tech-solar-website',
  ]);
  assert.equal(JSON.stringify(records), before, 'the input is never modified');
  // Statuses as authored: the eight Edition 001 records still awaiting a decision, one draft, and
  // the published records (Assignment 04: two Edition 001 records and eighteen new ones).
  const by = (st: string) => records.filter((r) => r.status === st).map((r) => r.id).length;
  assert.deepEqual([by('ready'), by('draft'), by('published')], [8, 1, 20]);
});

test('the preview file carries no editor-only fields, no status and no publish date', () => {
  const records = content();
  const file = previewDiscoveryFile(records, TODAY);
  const all = new Set(keys(file.discoveries));
  for (const k of ['editorialNotes', 'linkReviews', 'status', 'publishDate']) assert.equal(all.has(k), false, k);
  // Even when the input carries unknown fields or editor notes.
  const noisy = previewDiscoveryFile([record({ editorialNotes: ['secret'], linkReviews: [], internal: 'x', destination: { url: 'https://example.org/work', label: 'L', verifiedAt: TODAY, note: 'x' } as never })], TODAY);
  assert.ok(!JSON.stringify(noisy).includes('secret'));
  assert.deepEqual(Object.keys(noisy.discoveries[0]).sort(), ['context', 'credits', 'destination', 'id', 'nature', 'schemaVersion', 'sources', 'subject', 'tags', 'title']);
  assert.deepEqual(Object.keys(noisy.discoveries[0].destination).sort(), ['label', 'url', 'verifiedAt']);
});

test('eligibility: ready and available published records; never drafts, future publications or unresolved link reviews', () => {
  const review = (decision: 'keep' | 'replace' | 'remove') => [{ url: 'https://example.org/work', finding: 'blocked', decision, note: 'n', reviewedAt: TODAY }];
  const records = [
    record({ id: 'ready-one' }),
    record({ id: 'a-draft', status: 'draft' }),
    record({ id: 'published-past', status: 'published', publishDate: '2026-11-01' }),
    record({ id: 'published-future', status: 'published', publishDate: '2026-12-01' }),
    record({ id: 'reviewed-keep', linkReviews: review('keep') as never }),
    record({ id: 'reviewed-replace', linkReviews: review('replace') as never }),
    record({ id: 'reviewed-remove', linkReviews: review('remove') as never }),
  ];
  assert.deepEqual(
    previewEligible(records, TODAY).map((r) => r.id),
    ['published-past', 'ready-one', 'reviewed-keep'],
  );
});

test('relations: kept only when the target is in the preview file; claims keep their wording and basis', () => {
  const file = previewDiscoveryFile(
    [
      record({ id: 'a', related: [rel('b', 'fact', 'was made with'), rel('c'), rel('nowhere'), rel('a')] }),
      record({ id: 'b' }),
      record({ id: 'c', status: 'draft' }),
    ],
    TODAY,
  );
  assert.deepEqual(file.discoveries[0].related, [{ to: 'b', relation: 'was made with', note: 'Why b.', basis: 'fact' }]);
  assert.equal('related' in file.discoveries[1], false, 'no claims, no field');
});

test('the production boundary: on 2026-11-25 the public file ships nothing; from 2026-12-08 only published, due records', () => {
  assert.deepEqual(publicDiscoveryFile({ editions: [], nodes: [], discoveries: content() }, TODAY), { asOf: TODAY, discoveries: [] });
  const dec8 = publicDiscoveryFile({ editions: [], nodes: [], discoveries: content() }, '2026-12-08');
  assert.ok(dec8.discoveries.every((r) => r.status === 'published' && r.publishDate <= '2026-12-08'));
  assert.ok(!dec8.discoveries.some((r) => ['jazz-kissa', 'william-onyeabor', 'seed-erosion-blocks'].includes(r.id)), 'ready and draft records never ship');
});

test('the build writes both files: discoveries.json holds what is public on the day, the preview file adds the ready records', () => {
  // Assignment 04's records were verified on 2026-12-08 and the first of them publish that day.
  const BUILD_DAY = '2026-12-08';
  // A fresh output directory for this test alone (Assignment 06, PR A): the build's default,
  // public/data, is shared with other test processes and with the real generated files.
  const out = mkdtempSync(join(tmpdir(), 'pp-discovery-preview-'));
  try {
    const run = () => {
      execFileSync(process.execPath, ['--import', 'tsx', join(root, 'scripts/discoveries/build.ts'), '--strict', '--today', BUILD_DAY, '--out-dir', out], { cwd: root, stdio: 'pipe' });
      return [readFileSync(join(out, 'discoveries.json'), 'utf8'), readFileSync(join(out, PREVIEW_FILE.replace(/^data\//, '')), 'utf8')];
    };
    previewBuildAssertions(BUILD_DAY, run);
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
  // Generated, never committed.
  assert.match(readFileSync(join(root, '.gitignore'), 'utf8'), /^public\/data\/preview\/$/m);
});

// The test's assertions, unchanged; kept in a function so the output directory can wrap them.
function previewBuildAssertions(BUILD_DAY: string, run: () => string[]) {
  const [pub, prev] = run();
  assert.deepEqual(run(), [pub, prev], 'deterministic');
  const pubFile = JSON.parse(pub) as { asOf: string; discoveries: { id: string; publishDate: string }[] };
  assert.equal(pubFile.asOf, BUILD_DAY);
  // Sixteen are due on 2026-12-08; four wait for their dates (11 December and 1 January).
  assert.equal(pubFile.discoveries.length, 16);
  assert.ok(pubFile.discoveries.every((r) => r.publishDate <= BUILD_DAY));
  for (const id of ['jodorowskys-dune', 'dark-souls-berserk', 'the-microsoft-sound', 'hara-museum', 'jazz-kissa']) assert.ok(!pub.includes(`"id": "${id}"`), `${id} is not public yet`);
  const p = JSON.parse(prev);
  assert.equal(p.preview, true);
  assert.equal(p.discoveries.length, 8 + 16, 'the eight ready records and the sixteen available published ones');
  assert.ok(!/seed-erosion-blocks|editorialNotes|linkReviews|"status"|publishDate/.test(prev));
}

// ─── The page's data layer ───────────────────────────────────────────
const fileWith = (discoveries: unknown[], extra: Record<string, unknown> = {}) => ({ preview: true, asOf: TODAY, discoveries, ...extra });
const real = () => parsePreview(previewDiscoveryFile(content(), TODAY))!;

test('parsePreview accepts only a preview file', () => {
  assert.equal(parsePreview(null), null);
  assert.equal(parsePreview({ asOf: TODAY, discoveries: [] }), null, 'the public discoveries file is not a preview file');
  assert.equal(parsePreview({ preview: true, asOf: 'soon', discoveries: [] }), null);
  assert.equal(parsePreview({ preview: true, asOf: TODAY, discoveries: {} }), null);
  assert.equal(real().list.length, 8);
});

test('parsePreview drops unusable records and never makes an unsafe link clickable', () => {
  const p = parsePreview(
    fileWith([
      record({ id: 'ok', sources: [{ label: 'good', url: 'https://example.org/a', kind: 'read', verifiedAt: TODAY }, { label: 'bad', url: 'javascript:alert(1)', kind: 'read', verifiedAt: TODAY }, { label: 'plain', url: 'http://example.org/b', kind: 'read', verifiedAt: TODAY }] }),
      record({ id: 'bad-destination', destination: { url: 'javascript:alert(1)', label: 'x', verifiedAt: TODAY } }),
      record({ id: 'http-destination', destination: { url: 'http://example.org/', label: 'x', verifiedAt: TODAY } }),
      record({ id: 'Not_An_Id' }),
      record({ id: 'no-title', title: '' }),
      record({ id: 'ok', title: 'A duplicate id: the first is kept' }),
    ]),
  )!;
  assert.deepEqual(p.list.map((r) => r.id), ['ok']);
  assert.deepEqual(p.get('ok')!.sources.map((s) => s.label), ['good']);
  assert.equal(p.get('ok')!.title, 'A sample');
});

test('lookup: no id is the index; unknown, malformed and unavailable ids look the same', () => {
  const p = real();
  assert.deepEqual(lookup(p, null), { kind: 'index' });
  assert.deepEqual(lookup(p, ''), { kind: 'index' });
  for (const d of ['seed-erosion-blocks', 'nope', '../drop', 'JAZZ-KISSA', 'jazz kissa', '<script>', 'constructor', '__proto__'])
    assert.deepEqual(lookup(p, d), { kind: 'missing' }, d);
  const found = lookup(p, 'jazz-kissa');
  assert.equal(found.kind, 'found');
  assert.equal(found.kind === 'found' && found.record.title, 'The art of listening');
  assert.ok(ID_PATTERN.test('mauricio-lopez-60625'));
});

test('connections: both directions, each claim exactly as authored (from → to), never reversed', () => {
  const p = real();
  const mauricio = connections(p, 'mauricio-lopez-60625');
  assert.deepEqual(
    mauricio.map((c) => [c.direction, c.other.id, c.from.id, c.claim.relation, c.to.id, c.claim.basis]),
    [
      ['outgoing', 'arboreal-serenade', 'mauricio-lopez-60625', 'also makes the overlooked audible, like', 'arboreal-serenade', 'editorial'],
      ['incoming', 'jazz-kissa', 'jazz-kissa', 'shares a focus on listening with', 'mauricio-lopez-60625', 'editorial'],
    ],
  );
  assert.deepEqual(connections(p, 'william-onyeabor'), [], 'no relationships: none invented');
  assert.deepEqual(connections(p, 'strandbeest').map((c) => [c.direction, c.other.id]), [['incoming', 'low-tech-solar-website']], 'the claim to SEED is gone; the one about it remains');
  // Documented claims come first, otherwise the graph's order.
  const mixed = parsePreview(fileWith([record({ id: 'x', related: [rel('y'), rel('z', 'fact')] }), record({ id: 'y' }), record({ id: 'z' })]))!;
  assert.deepEqual(connections(mixed, 'x').map((c) => c.other.id), ['z', 'y']);
});

test('links and dates', () => {
  assert.equal(href('jazz-kissa'), '#/preview/living?d=jazz-kissa');
  assert.equal(longDate('2026-11-25'), '25 November 2026');
  assert.equal(longDate('2024-02-29'), '29 February 2024', 'a real leap day');
  assert.equal(longDate('nope'), '');
});

// Review revision 1: real calendar dates, and nothing in the date path may throw.
const IMPOSSIBLE = ['2026-02-30', '2026-13-01', '2026-00-10', '2026-04-31', '2025-02-29', '2026-11-25T00:00:00Z', ' 2026-11-25', '26-11-25', ''];
const NOT_STRINGS: unknown[] = [undefined, null, 20261125, true, {}, [], new Date('2026-11-25')];

test('isRealDate accepts only real YYYY-MM-DD calendar dates', () => {
  assert.equal(isRealDate('2026-11-25'), true);
  assert.equal(isRealDate('2024-02-29'), true);
  for (const v of [...IMPOSSIBLE, ...NOT_STRINGS]) assert.equal(isRealDate(v), false, String(v));
});

test('longDate leaves out impossible dates and unexpected runtime values instead of misreporting or throwing', () => {
  // Before the fix, '2026-13-01' gave "1 undefined 2026" and '2026-02-30' gave "30 February 2026".
  for (const v of [...IMPOSSIBLE, ...NOT_STRINGS]) assert.equal(longDate(v), '', String(v));
});

test('parsePreview returns null (never throws) when asOf is not a real date', () => {
  // Before the fix, '2026-02-30' passed the format check and createDiscoveryGraph threw a RangeError.
  for (const asOf of [...IMPOSSIBLE, ...NOT_STRINGS]) {
    assert.doesNotThrow(() => parsePreview({ preview: true, asOf, discoveries: [record()] }), String(asOf));
    assert.equal(parsePreview({ preview: true, asOf, discoveries: [record()] }), null, String(asOf));
  }
  assert.equal(parsePreview({ preview: true, asOf: '2024-02-29', discoveries: [record()] })?.list.length, 1);
});

test('verification dates that are not real dates are dropped from what the page shows, not the record', () => {
  const p = parsePreview(
    fileWith([
      record({
        destination: { url: 'https://example.org/work', label: 'The work', verifiedAt: '2026-02-30' },
        sources: [
          { label: 'impossible', url: 'https://example.org/a', kind: 'read', verifiedAt: '2026-13-01' },
          { label: 'missing', url: 'https://example.org/b', kind: 'read' } as never,
          { label: 'fine', url: 'https://example.org/c', kind: 'read', verifiedAt: '2026-11-20' },
        ],
      }),
    ]),
  )!;
  const r = p.get('sample-a')!;
  assert.equal(r.destination.verifiedAt, '');
  assert.deepEqual(r.sources.map((s) => [s.label, s.verifiedAt, longDate(s.verifiedAt)]), [
    ['impossible', '', ''],
    ['missing', '', ''],
    ['fine', '2026-11-20', '20 November 2026'],
  ]);
});

// ─── Isolation ───────────────────────────────────────────────────────
const files = (dir: string): string[] =>
  readdirSync(join(root, dir)).flatMap((f) => {
    const p = join(dir, f);
    return statSync(join(root, p)).isDirectory() ? files(p) : [p];
  });

test('only the preview route reads the preview file, and the preview reads nothing personal', () => {
  const code = (f: string) => readFileSync(join(root, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  const readers = files('src').filter((f) => /\.tsx?$/.test(f) && /preview\/living\.json|PREVIEW_FILE/.test(code(f)));
  assert.deepEqual(readers.sort(), ['src/preview/living/Living.tsx', 'src/preview/living/data.ts']);
  for (const f of files('src/preview/living')) {
    const src = code(f);
    assert.doesNotMatch(src, /localStorage|sessionStorage|useStore|useSync|toggleSave|discoveries\.json|drop\.json|analytics|navigator\.sendBeacon/, f);
  }
  const app = readFileSync(join(root, 'src/App.tsx'), 'utf8');
  assert.match(app, /lazy\(\(\) => import\('\.\/preview\/living\/Living'\)\)/, 'a lazy chunk');
  // The Creative Study 06 preview (Assignment 02) links here, and is itself unlisted (nothing in
  // the app links to it: tests/playground.test.ts), so the discovery preview stays unreachable from the app.
  const linkers = files('src').filter((f) => f !== 'src/App.tsx' && !f.startsWith('src/preview/living/') && /preview\/living/.test(code(f)) && f !== 'src/hooks/useRoute.ts');
  assert.deepEqual(linkers, ['src/preview/playground/issue.ts'], 'nothing else links to it');
  assert.doesNotMatch(readFileSync(join(root, 'src/components/Layout.tsx'), 'utf8'), /preview/, 'never in navigation');
});
