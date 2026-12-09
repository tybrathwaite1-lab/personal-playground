/**
 * Creative Integration, Assignment 04, PR B: the editorial graph as it really ships. Publication
 * dates reconciled with the deployment day (2026-12-08), the unique relationship count derived
 * from the files, and what a visitor can actually reach from the Home entries by following
 * visible stars (at most five, curated order for Dreamcast) on each publication date.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { DropEdition, ThreadNode } from '../src/types/drop.ts';
import type { DiscoveryRecord } from '../src/discovery/index.ts';
import { buildWorld, constellation, MAX_STARS, parsePublicDiscoveries } from '../src/preview/playground/world.ts';
import { publicDiscoveryFile } from '../src/discovery/index.ts';
import { ISSUE_ONE } from '../src/preview/playground/issue.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (p: string) => readFileSync(join(root, p), 'utf8');
const EDITIONS = readdirSync(join(root, 'content/drop/editions')).map((f) => JSON.parse(read(`content/drop/editions/${f}`)) as DropEdition);
const NODES = JSON.parse(read('content/drop/nodes.json')) as ThreadNode[];
const RECORDS = readdirSync(join(root, 'content/discoveries'))
  .filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(read(`content/discoveries/${f}`)) as DiscoveryRecord);

/** The deployment day of PR A (merge 8313d8e, deployed 2026-12-09T02:23Z, content as of 2026-12-08). */
const DAY_ONE = '2026-12-08';

const A04 = [
  'blade-runner-1982', 'centre-pompidou', 'dark-souls-berserk', 'enter-the-wu-tang', 'evo-moment-37', 'ghost-dog',
  'hara-museum', 'hiroshi-fujiwara', 'hosono-video-game-music', 'jaylib-champion-sound', 'jodorowskys-dune',
  'kowloon-walled-city', 'nike-air-max-1', 'rammellzee', 'roger-linn-mpc', 'the-36th-chamber-of-shaolin',
  'the-microsoft-sound', 'yu-suzuki',
];

/** What the browser sees on `day`: the public file built that day, parsed exactly as the Playground does. */
function shipped(day: string) {
  const file = publicDiscoveryFile({ editions: EDITIONS, nodes: NODES, discoveries: RECORDS }, day);
  const records = parsePublicDiscoveries(JSON.parse(JSON.stringify(file)), day);
  assert.ok(records, `the ${day} file parses`);
  return buildWorld(EDITIONS, NODES, day, records);
}

/** Everything reachable from the Home entries by following visible stars only. */
function reachable(day: string) {
  const world = shipped(day);
  const starts = ISSUE_ONE.entries
    .map((e) => e.link?.href)
    .filter((h): h is string => !!h && h.startsWith('#/preview/playground?d='))
    .map((h) => new URLSearchParams(h.split('?')[1]).get('d')!);
  const seen = new Set(starts);
  const queue = [...starts];
  while (queue.length) {
    const id = queue.shift()!;
    const stars = constellation(world, id);
    assert.ok(stars.length <= MAX_STARS, `${id}: at most five stars`);
    for (const s of stars) {
      if (seen.has(s.discovery.id)) continue;
      seen.add(s.discovery.id);
      queue.push(s.discovery.id);
    }
  }
  return { world, starts, seen };
}

test('Assignment 04 records: eighteen new, all published, dates on or after the deployment day, no new images', () => {
  const byId = new Map(RECORDS.map((r) => [r.id, r]));
  for (const id of A04) {
    const r = byId.get(id);
    assert.ok(r, id);
    assert.equal(r.status, 'published', id);
    assert.ok(r.publishDate! >= DAY_ONE, `${id}: never dated before it could ship`);
    for (const v of [r.destination, ...(r.sources ?? [])]) if (v) assert.ok(v.verifiedAt! <= r.publishDate!, `${id}: verified before it publishes`);
    assert.equal(r.image, undefined, `${id}: new images await individual approval`);
  }
  // Scheduled after day one, exactly these:
  assert.deepEqual(
    A04.filter((id) => byId.get(id)!.publishDate !== DAY_ONE).map((id) => [id, byId.get(id)!.publishDate]),
    [['dark-souls-berserk', '2026-12-11'], ['hara-museum', '2027-01-01'], ['jodorowskys-dune', '2026-12-11'], ['the-microsoft-sound', '2027-01-01']],
  );
  // Deferred: jazz kissa (no subject-accurate entry point) stays ready, Peter Cat is not written.
  assert.equal(byId.get('jazz-kissa')!.status, 'ready');
  assert.ok(!byId.has('peter-cat'));
});

test('the authored graph: 30 new unique relationships (36 in all), no duplicates either way, no Fan Ho, Wu-Tang attribution qualified', () => {
  const claims = RECORDS.flatMap((r) => (r.related ?? []).map((x) => ({ from: r.id, ...x })));
  const pairs = claims.map((c) => [c.from, c.to].sort().join('|'));
  assert.equal(new Set(pairs).size, pairs.length, 'no pair authored twice');
  // Edition 001's six plus Assignment 04's thirty, derived from the files, not a quota.
  assert.equal(claims.length, 36);
  assert.equal(claims.filter((c) => A04.includes(c.from)).length, 30);
  const basis = (b: string) => claims.filter((c) => A04.includes(c.from) && c.basis === b).length;
  assert.deepEqual([basis('fact'), basis('editorial')], [24, 6], 'documented and editorial, each labelled');
  assert.ok(!JSON.stringify(RECORDS).toLowerCase().includes('fan ho'), 'the Fan Ho relationship was removed');
  assert.ok(!JSON.stringify(RECORDS).includes('fan-ho'));
  const wu = RECORDS.find((r) => r.id === 'enter-the-wu-tang')!.related!.find((x) => x.to === 'the-36th-chamber-of-shaolin')!;
  assert.match(JSON.stringify(wu), /usually read as/);
  assert.match(JSON.stringify(wu), /isn't definitively known/);
});

test('reachability on day one: every Home entry resolves, and visible stars reach every public standalone record', () => {
  const { world, starts, seen } = reachable(DAY_ONE);
  assert.deepEqual(starts, ['evo-moment-37', 'madlib-shades-of-blue', 'dreamcast-today', 'nujabes-champloo']);
  for (const id of starts) assert.ok(world.has(id), `${id} exists on ${DAY_ONE}`);
  const standalone = world.all().filter((d) => d.kind === 'standalone').map((d) => d.id);
  assert.equal(standalone.length, 16);
  assert.deepEqual(standalone.filter((id) => !seen.has(id)), [], 'no public record is reachable only by address');
  // Dreamcast is the one discovery past the cap: its curated five, Evo Moment #37 among them.
  assert.deepEqual(constellation(world, 'dreamcast').map((s) => s.discovery.id), ['jet-set-radio', 'yu-suzuki', 'evo-moment-37', 'dreamcast-today', 'phantasy-star-online']);
  // Daigo's entry opens the record, whose stars lead on into the graph.
  assert.deepEqual(constellation(world, 'evo-moment-37').map((s) => s.discovery.id), ['japanese-game-centers', 'capcom', 'dreamcast']);
});

test('reachability over the publication dates: nothing appears early, every public record stays reachable, reach only grows', () => {
  let before = new Set<string>();
  const counts: number[] = [];
  for (const day of [DAY_ONE, '2026-12-11', '2026-12-18', '2026-12-25', '2027-01-01']) {
    const { world, seen } = reachable(day);
    for (const r of RECORDS) if (r.publishDate && r.publishDate > day) assert.ok(!world.has(r.id), `${r.id} is not visible on ${day}`);
    for (const r of RECORDS) if (r.status !== 'published') assert.ok(!world.has(r.id), `${r.id} (${r.status}) never ships`);
    const standalone = world.all().filter((d) => d.kind === 'standalone').map((d) => d.id);
    assert.deepEqual(standalone.filter((id) => !seen.has(id)), [], `${day}: every public record reachable by stars`);
    for (const id of before) assert.ok(seen.has(id), `${id} stays reachable on ${day}`);
    counts.push(standalone.length);
    before = seen;
  }
  assert.deepEqual(counts, [16, 18, 18, 18, 20]);
});
