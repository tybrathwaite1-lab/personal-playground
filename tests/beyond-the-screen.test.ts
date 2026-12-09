/**
 * Curiosity to Experience ("Beyond the screen"): one editorially authored invitation from a
 * discovery to a curated local place, shown only in the unlisted preview.
 *  - Validation: the place must be a curated, verified place; the note, evidence and date are
 *    required; anything malformed is an error, never silently accepted.
 *  - Publication: the field passes through the explicit allowlists exactly (nothing extra), and
 *    the public file still ships nothing.
 *  - The preview's own parser drops an unusable invitation whole and keeps the discovery,
 *    applying the validator's limits too: the shared note limit, and no verification date
 *    later than the file's asOf.
 *  - The real content: exactly one journey, japanese-game-centers → Lowry Parcade, worded as an
 *    editorial association that doesn't claim the arcade is a Japanese game center.
 * Dates are always explicit.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { IMAGES } from '../src/data/images.ts';
import { SEED_PLACES } from '../src/data/places.ts';
import { previewDiscoveryFile, publicDiscoveryFile, validateDiscoveryRecord, type DiscoveryRecord } from '../src/discovery/index.ts';
import { MAX_LOCAL_NOTE } from '../src/discovery/validate.ts';
import { parsePreview } from '../src/preview/living/data.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const TODAY = '2026-12-03';
const images = new Map(IMAGES.map((i) => [i.id, i]));
const places = new Map(SEED_PLACES.map((p) => [p.id, p]));
const ctx = { images, places, today: TODAY };

const LOCAL = {
  place: 'pl-lowry-parcade',
  note: 'A short editorial note.',
  source: { label: 'Events', url: 'https://example.org/events' },
  verifiedAt: TODAY,
};
const record = (over: Partial<DiscoveryRecord> & Record<string, unknown> = {}): DiscoveryRecord =>
  ({
    schemaVersion: 1,
    id: 'sample-a',
    status: 'ready',
    title: 'A sample',
    subject: 'Sample A',
    context: 'Concise context.',
    nature: 'subject',
    credits: [],
    tags: ['sample'],
    destination: { url: 'https://example.org/work', label: 'The work', verifiedAt: TODAY },
    sources: [{ label: 'A source', url: 'https://example.org/about', kind: 'reference', verifiedAt: TODAY }],
    ...over,
  }) as DiscoveryRecord;
const errs = (r: unknown, c: Parameters<typeof validateDiscoveryRecord>[1] = ctx) =>
  validateDiscoveryRecord(r, c).errors.map((e) => `${e.path.replace(/^discovery( \([^)]*\))?/, '')}: ${e.message}`);

// ─── Validation ──────────────────────────────────────────────────────
test('a record with a valid invitation to a curated, verified place is valid; no invitation is fine too', () => {
  assert.deepEqual(errs(record({ local: LOCAL })), []);
  assert.deepEqual(validateDiscoveryRecord(record({ local: LOCAL }), ctx).warnings, [], 'local is a known field');
  assert.deepEqual(errs(record()), []);
});

test('the place must be a curated place, and verified', () => {
  const unverified = SEED_PLACES.find((p) => p.status !== 'verified');
  assert.ok(unverified, 'the curated list has an unverified place to test with');
  const cases: [string, unknown, RegExp][] = [
    ['unknown place', { ...LOCAL, place: 'pl-nowhere' }, /local\.place: "pl-nowhere" is not a curated place/],
    ['unverified place', { ...LOCAL, place: unverified.id }, /local\.place: .* is not verified/],
    ['missing place', { ...LOCAL, place: '' }, /local\.place: is required/],
  ];
  for (const [label, local, re] of cases) assert.ok(errs(record({ local })).some((e) => re.test(e)), `${label}: ${errs(record({ local })).join('; ')}`);
  // Without the curated list the place can't be checked, so the record is refused, not waved through.
  assert.ok(errs(record({ local: LOCAL }), { images, today: TODAY }).some((e) => /can't be checked without the curated places/.test(e)));
});

test('the note, evidence and date are required and checked', () => {
  const cases: [string, unknown, RegExp][] = [
    ['not an object', 'pl-lowry-parcade', /local: must be/],
    ['an array', [LOCAL], /local: must be/],
    ['no note', { ...LOCAL, note: ' ' }, /local\.note: is required/],
    ['long note', { ...LOCAL, note: 'x'.repeat(MAX_LOCAL_NOTE + 1) }, /local\.note: is \d+ characters/],
    ['no source', { ...LOCAL, source: undefined }, /local\.source: is required/],
    ['no source label', { ...LOCAL, source: { ...LOCAL.source, label: '' } }, /local\.source\.label: is required/],
    ['http source', { ...LOCAL, source: { ...LOCAL.source, url: 'http://example.org/events' } }, /local\.source\.url: must be an https URL/],
    ['javascript source', { ...LOCAL, source: { ...LOCAL.source, url: 'javascript:alert(1)' } }, /local\.source\.url: must be an https URL/],
    ['impossible date', { ...LOCAL, verifiedAt: '2026-02-30' }, /local\.verifiedAt: must be a real/],
    ['future date', { ...LOCAL, verifiedAt: '2026-12-04' }, /local\.verifiedAt: is in the future/],
  ];
  for (const [label, local, re] of cases) assert.ok(errs(record({ local })).some((e) => re.test(e)), `${label}: ${errs(record({ local })).join('; ')}`);
});

// ─── Publication boundaries ──────────────────────────────────────────
test('the invitation passes through the preview allowlist exactly, with nothing extra', () => {
  const withExtras = record({ local: { ...LOCAL, private: 'x', source: { ...LOCAL.source, token: 'y' } } as never });
  const file = previewDiscoveryFile([withExtras], TODAY);
  assert.deepEqual(file.discoveries[0].local, LOCAL);
  // A record without one ships without the field at all.
  assert.equal('local' in previewDiscoveryFile([record()], TODAY).discoveries[0], false);
});

test('the public file is unchanged: nothing is published, so no invitation ships there', () => {
  const real = readdirSync(join(root, 'content/discoveries'))
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(readFileSync(join(root, 'content/discoveries', f), 'utf8')) as DiscoveryRecord);
  assert.deepEqual(publicDiscoveryFile({ editions: [], nodes: [], discoveries: real }, TODAY).discoveries, []);
  // When a record is published later, the field is carried by the same explicit allowlist.
  const published = publicDiscoveryFile({ editions: [], nodes: [], discoveries: [record({ status: 'published', publishDate: TODAY, local: LOCAL })] }, TODAY);
  assert.deepEqual(published.discoveries[0].local, LOCAL);
});

test("the preview's parser keeps a usable invitation and drops an unusable one whole, keeping the discovery", () => {
  const file = (local: unknown) => ({ preview: true, asOf: TODAY, discoveries: [{ ...record(), local }] });
  assert.deepEqual(parsePreview(file(LOCAL))!.list[0].local, LOCAL);
  const bad: [string, unknown][] = [
    ['missing', undefined],
    ['not an object', 'pl-lowry-parcade'],
    ['malformed place id', { ...LOCAL, place: 'PL Lowry!' }],
    ['no note', { ...LOCAL, note: '' }],
    ['unsafe source', { ...LOCAL, source: { label: 'x', url: 'javascript:alert(1)' } }],
    ['http source', { ...LOCAL, source: { label: 'x', url: 'http://example.org/' } }],
    ['no source label', { ...LOCAL, source: { label: '', url: 'https://example.org/' } }],
    ['impossible date', { ...LOCAL, verifiedAt: '2026-13-01' }],
  ];
  for (const [label, local] of bad) {
    const p = parsePreview(file(local));
    assert.equal(p!.list.length, 1, `${label}: the discovery itself is kept`);
    assert.equal(p!.list[0].local, undefined, label);
  }
  // Extra fields never reach the page.
  assert.deepEqual(parsePreview(file({ ...LOCAL, extra: 1 }))!.list[0].local, LOCAL);
});

test("the preview's parser applies the validator's note limit, using the same shared constant (boundary included)", () => {
  const file = (note: string) => ({ preview: true, asOf: TODAY, discoveries: [{ ...record(), local: { ...LOCAL, note } }] });
  const atLimit = 'x'.repeat(MAX_LOCAL_NOTE);
  assert.equal(parsePreview(file(atLimit))!.list[0].local?.note, atLimit, 'exactly at the limit: kept');
  const over = parsePreview(file('x'.repeat(MAX_LOCAL_NOTE + 1)))!;
  assert.equal(over.list[0].local, undefined, 'one over: the whole invitation is dropped');
  assert.equal(over.list[0].title, 'A sample', 'the discovery and its content are kept');
  // The validator draws the line in the same place.
  assert.deepEqual(errs(record({ local: { ...LOCAL, note: atLimit } })), []);
  assert.ok(errs(record({ local: { ...LOCAL, note: 'x'.repeat(MAX_LOCAL_NOTE + 1) } })).some((e) => /local\.note: is \d+ characters/.test(e)));
});

test("the preview's parser rejects a verification date later than the file's asOf (boundary included), never the browser's clock", () => {
  const file = (asOf: string, verifiedAt: string) => ({ preview: true, asOf, discoveries: [{ ...record(), local: { ...LOCAL, verifiedAt } }] });
  const local = (asOf: string, verifiedAt: string) => parsePreview(file(asOf, verifiedAt))!.list[0].local;
  assert.equal(local(TODAY, TODAY)?.verifiedAt, TODAY, 'the same day as asOf: kept');
  assert.equal(local(TODAY, '2026-12-02')?.verifiedAt, '2026-12-02', 'earlier: kept');
  assert.equal(local(TODAY, '2026-12-04'), undefined, 'one day after asOf: dropped');
  assert.equal(local('2026-12-31', '2027-01-01'), undefined, 'across a year boundary: dropped');
  // Judged against asOf, not the clock: a long-past asOf still rejects a date after it...
  assert.equal(local('2020-01-10', '2020-01-11'), undefined);
  // ...and a far-future asOf accepts a date before it, whatever today is.
  assert.equal(local('2030-06-01', '2030-05-31')?.verifiedAt, '2030-05-31');
  const p = parsePreview(file(TODAY, '2026-12-04'))!;
  assert.equal(p.list.length, 1, 'the discovery is kept');
  assert.equal(p.list[0].context, 'Concise context.');
});

// ─── The real content ────────────────────────────────────────────────
test('exactly one journey: japanese-game-centers → Lowry Parcade, a curated, verified Tampa place', () => {
  const real = readdirSync(join(root, 'content/discoveries'))
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(readFileSync(join(root, 'content/discoveries', f), 'utf8')) as DiscoveryRecord);
  const journeys = real.filter((r) => r.local !== undefined);
  assert.deepEqual(
    journeys.map((r) => [r.id, r.local!.place]),
    [['japanese-game-centers', 'pl-lowry-parcade']],
    'no other discovery has an invitation (nothing is matched automatically)',
  );
  const [r] = journeys;
  assert.deepEqual(errs(r), []);
  const place = places.get(r.local!.place)!;
  assert.equal(place.status, 'verified');
  assert.equal(place.city, 'Tampa');
  assert.ok(r.local!.source.url.startsWith('https://lowryparcade.com/'), 'evidence from the venue itself');
  assert.equal(r.local!.verifiedAt, '2026-12-03');
  // An editorial association, said plainly: it doesn't present the arcade as a Japanese game center.
  assert.match(r.local!.note, /^Not a Japanese game center/);
  assert.doesNotMatch(r.local!.note, /authentic|just like|recreat|reproduc|little (tokyo|japan)/i);
  assert.ok(r.editorialNotes!.some((n) => /editorial association/.test(n) && /not a historical connection/.test(n)));
  // Published by Assignment 04 (PR B, owner decision D5, 2026-12-08); the invitation itself is unchanged.
  assert.deepEqual([r.status, r.publishDate], ['published', '2026-12-08']);
});
