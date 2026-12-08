/**
 * Creative Integration, Assignment 03: The Connected World. The pure logic behind a discovery in
 * the unlisted Playground preview (#/preview/playground?d=<id>) and its Living Constellation,
 * over the real Weekly Drop content and over small fixtures: only authored relationships, the
 * publication boundary, at most five stars in a fixed placement, quiet corners, the in-memory
 * trail, honest saving through the Weekly Drop's own saved kind (and Sync), cleared imagery only.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { IMAGES } from '../src/data/images.ts';
import type { DropEdition, DropItem, DropRelation, ThreadNode } from '../src/types/drop.ts';
import type { PersonalData, SavedItem } from '../src/types/index.ts';
import * as S from '../src/utils/sync.ts';
import { EMPTY_DATA, normalizeData } from '../src/utils/storage.ts';
import {
  buildWorld,
  canKeep,
  constellation,
  discoveryHref,
  findDiscovery,
  hasMore,
  keepInput,
  kickerOf,
  LAYOUTS,
  MAX_STARS,
  nextTrail,
  placeOf,
  referenceOf,
  VISUALS,
  visualFor,
} from '../src/preview/playground/world.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (p: string) => readFileSync(join(root, p), 'utf8');
const EDITIONS = readdirSync(join(root, 'content/drop/editions')).map((f) => JSON.parse(read(`content/drop/editions/${f}`)) as DropEdition);
const NODES = JSON.parse(read('content/drop/nodes.json')) as ThreadNode[];
const world = (today: string) => buildWorld(EDITIONS, NODES, today);
const ids = (xs: { discovery: { id: string } }[]) => xs.map((x) => x.discovery.id);
const TODAY = '2026-12-08';

// ─── Fixtures ────────────────────────────────────────────────────────
const rel = (to: string, basis: 'fact' | 'editorial' = 'fact'): DropRelation => ({ to, relation: 'links to', note: `About ${to}.`, basis });
const item = (id: string, related?: DropRelation[]): DropItem => ({
  id,
  column: 'listen',
  format: 'brief',
  title: `Title ${id}`,
  dek: `Dek ${id}`,
  body: ['Body.'],
  why: 'Why.',
  freshness: 'archive',
  depth: 'accessible',
  tags: [],
  sources: [{ label: 'Source', url: `https://example.org/${id}`, kind: 'reference', verifiedAt: '2026-11-01' }],
  ...(related && { related }),
});
const node = (id: string, related?: DropRelation[]): ThreadNode => ({ id, title: `Node ${id}`, type: 'artist', summary: `Summary ${id}`, url: `https://en.wikipedia.org/wiki/${id}`, ...(related && { related }) });
const edition = (issue: number, publishDate: string, items: DropItem[]): DropEdition => ({
  schemaVersion: 1,
  issue,
  slug: `issue-${issue}`,
  title: `Issue ${issue}`,
  theme: 'Theme',
  status: 'published',
  publishDate,
  intro: 'Intro.',
  featured: items[0]?.id ?? '',
  items,
});

// ─── The journey, on the real content ────────────────────────────────
test('the Nujabes crossroads: five authored connections across music and anime, editorial one marked as such', () => {
  const w = world(TODAY);
  const stars = constellation(w, 'nujabes-champloo');
  assert.deepEqual(ids(stars), ['samurai-champloo', 'shing02', 'shinichiro-watanabe', 'madlib-shades-of-blue', 'shing02-luvsic']);
  assert.equal(placeOf(stars.length), 'crossroads');
  assert.deepEqual(
    stars.map((s) => s.basis),
    ['fact', 'fact', 'fact', 'editorial', 'fact'],
  );
  // Two categories: a Weekly Drop listening feature and an anime series.
  assert.equal(w.get('nujabes-champloo')!.column, 'listen');
  assert.equal(w.get('samurai-champloo')!.nodeType, 'anime');
});

test('every star is a claim exactly as authored in the content: no relationship is added, reversed or reworded', () => {
  const authored = new Set<string>();
  for (const e of EDITIONS) for (const it of e.items) for (const r of it.related ?? []) authored.add(JSON.stringify([it.id, r.to, r.relation, r.note, r.basis]));
  for (const n of NODES) for (const r of n.related ?? []) authored.add(JSON.stringify([n.id, r.to, r.relation, r.note, r.basis]));
  const w = world(TODAY);
  let seen = 0;
  for (const d of w.all()) {
    for (const s of constellation(w, d.id)) {
      const c = s.claim;
      assert.ok(authored.has(JSON.stringify([c.from, c.to, c.relation, c.note, c.basis])), `${d.id} → ${s.discovery.id}: authored`);
      assert.ok([c.from, c.to].includes(d.id) && [c.from, c.to].includes(s.discovery.id), 'the claim is between these two');
      // The note shown is the centre's own claim when it made one.
      const own = w.relationsFor(d.id).find((v) => v.other === s.discovery.id && v.direction === 'outgoing');
      if (own) assert.equal(c.from, d.id);
      seen++;
    }
  }
  assert.ok(seen > 40, `${seen} stars checked`);
});

test('the journey: Shing02 loops back to Nujabes; Madlib leads to MF DOOM, a quiet corner with one connection', () => {
  const w = world(TODAY);
  assert.deepEqual(ids(constellation(w, 'shing02')), ['shing02-luvsic', 'nujabes-champloo']);
  assert.deepEqual(ids(constellation(w, 'shing02-luvsic')), ['nujabes-champloo', 'shing02']);
  assert.deepEqual(ids(constellation(w, 'madlib-shades-of-blue')), ['madlib', 'blue-note', 'nujabes-champloo']);
  assert.deepEqual(ids(constellation(w, 'madlib')), ['mf-doom', 'madlib-shades-of-blue']);
  const doom = constellation(w, 'mf-doom');
  assert.deepEqual(ids(doom), ['madlib']);
  assert.equal(placeOf(doom.length), 'quiet');
  // Anime, onwards: Watanabe → Cowboy Bebop → Yoko Kanno (another quiet corner).
  assert.deepEqual(ids(constellation(w, 'yoko-kanno')), ['cowboy-bebop']);
});

test('the publication boundary: before Issue 3, its discoveries and every star leading to them are absent', () => {
  const before = world('2026-11-26');
  for (const id of ['nujabes-champloo', 'madlib-shades-of-blue', 'shing02-luvsic']) assert.equal(findDiscovery(before, id), null, `${id} waits for 27 November`);
  // Samurai Champloo (a thread object) is there, but its star to the scheduled feature isn't.
  assert.deepEqual(ids(constellation(before, 'samurai-champloo')), ['shinichiro-watanabe']);
  assert.ok(!before.all().some((d) => constellation(before, d.id).some((s) => s.discovery.id === 'nujabes-champloo')));
  const on = world('2026-11-27');
  assert.ok(findDiscovery(on, 'nujabes-champloo'));
  // Issues 5–8 (11 December onwards) are not reachable today, by address or by star.
  const today = world(TODAY);
  for (const id of ['akira-1988', 'frazetta', 'subway-art', 'watts-way-of-zen']) assert.equal(findDiscovery(today, id), null, id);
  for (const d of today.all()) for (const s of constellation(today, d.id)) assert.ok(today.has(s.discovery.id));
});

test('addresses: unknown, malformed and scheduled ids look the same (null); the builder encodes', () => {
  const w = world(TODAY);
  for (const d of [null, '', 'NOPE', 'nujabes champloo', '../drop', 'nujabes-champloo-', 'no-such-thing', 'akira-1988']) assert.equal(findDiscovery(w, d), null, String(d));
  assert.equal(discoveryHref('mf-doom'), '#/preview/playground?d=mf-doom');
  assert.equal(discoveryHref('a b&c'), '#/preview/playground?d=a%20b%26c');
});

// ─── The constellation's shape ───────────────────────────────────────
test('at most five stars, in the graph’s order, always in the same places; zero and one are ordinary', () => {
  assert.equal(MAX_STARS, 5);
  const many = node('hub', ['a', 'b', 'c', 'd', 'e', 'f', 'g'].map((x) => rel(x)));
  const w = buildWorld([edition(1, '2026-01-01', [item('lonely'), item('pair', [rel('hub')])])], [many, ...['a', 'b', 'c', 'd', 'e', 'f', 'g'].map((x) => node(x))], '2026-02-01');
  const hub = constellation(w, 'hub');
  assert.deepEqual(ids(hub), ['a', 'b', 'c', 'd', 'e']);
  assert.deepEqual(
    hub.map((s) => [s.x, s.y]),
    LAYOUTS[5].map(([x, y]) => [x, y]),
  );
  assert.deepEqual(constellation(w, 'hub'), hub, 'deterministic');
  // Zero: a discovery that stands on its own (a fixture: no live discovery is fully alone today).
  assert.deepEqual(constellation(w, 'lonely'), []);
  assert.equal(placeOf(0), 'alone');
  // One.
  assert.deepEqual(ids(constellation(w, 'pair')), ['hub']);
  assert.equal(placeOf(1), 'quiet');
  assert.equal(placeOf(2), 'paths');
  assert.equal(placeOf(3), 'crossroads');
});

test('the placements keep labels apart: a left and a right column, distinct points, one top-centre star', () => {
  for (const [n, pts] of Object.entries(LAYOUTS)) {
    assert.equal(pts.length, Number(n));
    assert.equal(new Set(pts.map((p) => p.join())).size, pts.length, `${n}: distinct`);
    for (const [x, y] of pts) {
      assert.ok(x <= 22 || x >= 78 || (x === 50 && y === 0), `${n}: (${x}, ${y}) in a column or at the top centre`);
      assert.ok(y <= 36 || y >= 72, `${n}: (${x}, ${y}) clear of the centre's label`);
    }
    // Stars in the same column are far enough apart vertically for a three-line label.
    for (const side of [(x: number) => x <= 22, (x: number) => x >= 78]) {
      const ys = pts.filter(([x]) => side(x)).map(([, y]) => y);
      const up = ys.filter((y) => y < 50).length;
      const down = ys.filter((y) => y >= 50).length;
      assert.ok(up <= 1 && down <= 1, `${n}: one star above and one below the centre per column`);
    }
  }
});

// ─── The trail ───────────────────────────────────────────────────────
test('the trail: arrival order, shortened on a revisit, reset at Home; pure (no history involved)', () => {
  let t: string[] = [];
  t = nextTrail(t, 'nujabes-champloo');
  t = nextTrail(t, 'shing02');
  t = nextTrail(t, 'shing02-luvsic');
  assert.deepEqual(t, ['nujabes-champloo', 'shing02', 'shing02-luvsic']);
  const before = [...t];
  const revisit = nextTrail(t, 'nujabes-champloo');
  assert.deepEqual(revisit, ['nujabes-champloo']);
  assert.deepEqual(t, before, 'the previous trail is not mutated');
  assert.deepEqual(nextTrail(revisit, 'nujabes-champloo'), ['nujabes-champloo'], 'arriving again changes nothing');
  assert.deepEqual(nextTrail(['a', 'b'], null), [], 'Home starts again');
  assert.deepEqual(nextTrail([], 'mf-doom'), ['mf-doom'], 'a direct link or reload: just here');
  const src = read('src/preview/playground/world.ts') + read('src/preview/playground/Discovery.tsx') + read('src/preview/playground/Playground.tsx');
  assert.doesNotMatch(src, /history\.(pushState|replaceState|go|back|forward)|location\.(assign|replace)/, 'the trail never touches the browser’s history');
});

// ─── What a discovery offers ─────────────────────────────────────────
test('thread objects vs full discoveries: Look closer and Save only where they mean something', () => {
  const w = world(TODAY);
  const feature = w.get('nujabes-champloo')!;
  const nodeD = w.get('samurai-champloo')!;
  assert.equal(hasMore(feature), true);
  assert.equal(canKeep(feature), true);
  assert.equal(hasMore(nodeD), false, 'no Look closer without more to see');
  assert.equal(canKeep(nodeD), false, 'no Save without a saved kind for it');
  assert.equal(kickerOf(feature), 'The Listen · Weekly Drop, Issue 3');
  assert.equal(kickerOf(nodeD), 'Anime series');
  assert.deepEqual(referenceOf(nodeD), { href: 'https://en.wikipedia.org/wiki/Samurai_Champloo', label: 'More about Samurai Champloo on Wikipedia' });
  assert.equal(referenceOf(feature), null);
  // An item with nothing more than its introduction gets no Look closer.
  const bare = { ...item('bare'), body: [' '], sources: [] };
  const w2 = buildWorld([edition(1, '2026-01-01', [bare])], [], '2026-02-01');
  assert.equal(hasMore(w2.get('bare')!), false);
});

test('Save: the same record the Weekly Drop page saves, the `drop` kind, and it round-trips through Sync', () => {
  const w = world(TODAY);
  const k = keepInput(w.get('madlib-shades-of-blue')!);
  assert.deepEqual(k, {
    kind: 'drop',
    refId: 'madlib-shades-of-blue',
    title: 'Madlib — Shades of Blue',
    subtitle: 'The Listen · DOOM’s Madvillainy partner, let loose in the Blue Note vaults.',
    url: 'https://en.wikipedia.org/wiki/Madlib',
  });
  // The Weekly Drop page builds the same record (a drift guard on its SaveButton).
  assert.match(read('src/pages/Drop.tsx'), /<SaveButton kind="drop" refId=\{item\.id\} title=\{item\.title\} subtitle=\{`\$\{meta\.name\} · \$\{item\.dek\}`\} url=\{item\.sources\[0\]\?\.url\} \/>/);
  // Stored and synced as any saved item: normalised unchanged, then device A → remote → device B.
  const saved: SavedItem = { ...k, id: 'saved-1', savedAt: '2026-12-08T20:00:00.000Z' };
  const a: PersonalData = { ...structuredClone(EMPTY_DATA), saved: [saved] };
  assert.deepEqual(normalizeData(a).saved, [saved]);
  const prev = S.syncEntries(structuredClone(EMPTY_DATA));
  const next = S.syncEntries(a);
  const meta = S.stampChanges(prev, next, S.EMPTY_META, 1000);
  const remote = S.mergeReplicas({ entries: next, meta }, { entries: {}, meta: S.EMPTY_META }, 1000);
  const b = S.mergeReplicas({ entries: S.syncEntries(structuredClone(EMPTY_DATA)), meta: S.EMPTY_META }, remote, 2000);
  assert.deepEqual(S.fromEntries(b.entries).saved, [saved]);
  // No new saved kind, no schema change.
  assert.match(read('src/types/index.ts'), /export type SavedKind = 'experience' \| 'place' \| 'website' \| 'interest' \| 'discovery' \| 'plan' \| 'event' \| 'community' \| 'drop';/);
});

test('imagery: only cleared photographs of the subject itself, named explicitly; Shing02 small only; otherwise type', () => {
  for (const [id, img] of Object.entries(VISUALS)) {
    const meta = IMAGES.find((m) => m.id === img.id);
    assert.ok(meta, `${id}: ${img.id} is registered`);
    assert.ok(meta.kind === 'subject', `${id}: a photograph of the subject, never a mood photo`);
  }
  assert.deepEqual(
    Object.entries(VISUALS)
      .filter(([, i]) => i.smallOnly)
      .map(([id]) => id),
    ['shing02'],
  );
  const w = world(TODAY);
  // No illustrative stand-ins: discoveries without their own photograph get none.
  for (const id of ['samurai-champloo', 'shinichiro-watanabe', 'cowboy-bebop', 'yoko-kanno', 'blue-note', 'shing02-luvsic', 'nujabes-champloo']) assert.equal(visualFor(w.get(id)!), undefined, id);
  assert.deepEqual(visualFor(w.get('madlib-shades-of-blue')!), { id: 'img-madlib-echoplex-2014' }, 'the item’s own image');
});

test('a star’s basis is the basis of the claim it shows, even when the pair has a documented and an editorial claim (review of PR #66)', () => {
  // Fixture: A makes an editorial claim about B; B makes a documented claim about A.
  const a = node('pair-a', [{ to: 'pair-b', relation: 'kindred spirit', note: 'Our pairing: an editorial hunch.', basis: 'editorial' }]);
  const b = node('pair-b', [{ to: 'pair-a', relation: 'sampled', note: 'B sampled A on record.', basis: 'fact' }]);
  const w = buildWorld([], [a, b], '2026-02-01');
  const fromA = constellation(w, 'pair-a');
  assert.equal(fromA.length, 1);
  assert.deepEqual([fromA[0].claim.from, fromA[0].claim.note, fromA[0].claim.basis, fromA[0].basis], ['pair-a', 'Our pairing: an editorial hunch.', 'editorial', 'editorial'], 'A shows its own editorial claim, as editorial');
  const fromB = constellation(w, 'pair-b');
  assert.deepEqual([fromB[0].claim.from, fromB[0].claim.note, fromB[0].claim.basis, fromB[0].basis], ['pair-b', 'B sampled A on record.', 'fact', 'fact'], 'B shows its own documented claim, as documented');
  // And on the real content, every star agrees with its claim.
  const real = world(TODAY);
  for (const d of real.all()) for (const s of constellation(real, d.id)) assert.equal(s.basis, s.claim.basis, `${d.id} → ${s.discovery.id}`);
});
