/**
 * Assignment 04, PR A: standalone discoveries in the Playground preview's world. The public
 * discoveries.json is checked again on arrival (only valid, published, due records); records join
 * the same graph as the Weekly Drop (relations both ways, claims exactly as authored, Drop ids
 * win a collision); a discovery with more neighbours than the sky shows uses a small curated
 * order, and everything it leaves out stays reachable; designed objects follow the record's
 * own fields. Fixtures only: no editorial record is published by this PR.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { DropEdition, ThreadNode } from '../src/types/drop.ts';
import {
  buildWorld,
  chooseStars,
  constellation,
  findDiscovery,
  hasMore,
  canKeep,
  kickerOf,
  MAX_STARS,
  objectFor,
  parsePublicDiscoveries,
  referenceOf,
  STAR_ORDER,
  type DiscoveryRecord,
} from '../src/preview/playground/world.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (p: string) => readFileSync(join(root, p), 'utf8');
const EDITIONS = readdirSync(join(root, 'content/drop/editions')).map((f) => JSON.parse(read(`content/drop/editions/${f}`)) as DropEdition);
const NODES = JSON.parse(read('content/drop/nodes.json')) as ThreadNode[];
const FIXTURE = JSON.parse(read('tests/fixtures/playground/discoveries.json')) as { discoveries: DiscoveryRecord[] };
const TODAY = '2026-12-08';
const ids = (xs: { discovery: { id: string } }[]) => xs.map((x) => x.discovery.id);
const records = () => parsePublicDiscoveries(FIXTURE, TODAY)!;

test('the public file is checked again: only valid, published, due, unique records; anything else means no file', () => {
  for (const bad of [null, 1, 'x', [], {}, { discoveries: 'no' }]) assert.equal(parsePublicDiscoveries(bad, TODAY), null);
  assert.deepEqual(parsePublicDiscoveries({ discoveries: [] }, TODAY), []);
  const ok = records().map((r) => r.id);
  assert.deepEqual(ok, ['fixture-record-label', 'fixture-film-ticket', 'fixture-arcade-marquee', 'nakagin-capsule-tower', 'yu-suzuki', 'evo-moment-37', 'nujabes-champloo']);
  for (const id of ['fixture-draft', 'fixture-ready', 'fixture-future', 'fixture-malformed', 'fixture-bad-image']) assert.ok(!ok.includes(id), `${id} is left out`);
  assert.equal(records().find((r) => r.id === 'fixture-record-label')!.title, 'Fixture: A Record Label', 'the first of a duplicate id is kept');
  // Before its publish date, a published record isn't due.
  assert.ok(!parsePublicDiscoveries(FIXTURE, '2026-11-30')!.some((r) => r.id === 'fixture-record-label'));
});

test('unpublished, malformed and future records can’t be opened; a Drop item keeps its id in a collision', () => {
  const w = buildWorld(EDITIONS, NODES, TODAY, records());
  for (const id of ['fixture-draft', 'fixture-ready', 'fixture-future', 'fixture-malformed', 'fixture-bad-image']) assert.equal(findDiscovery(w, id), null, id);
  assert.equal(w.get('nujabes-champloo')!.kind, 'drop-item', 'the Weekly Drop item, not the colliding record');
  assert.equal(w.get('nakagin-capsule-tower')!.kind, 'standalone');
});

test('relations run both ways, exactly as authored, with their own basis', () => {
  const w = buildWorld(EDITIONS, NODES, TODAY, records());
  const fromRecord = constellation(w, 'fixture-record-label');
  assert.deepEqual(ids(fromRecord), ['madlib']);
  const toRecord = constellation(w, 'madlib').find((s) => s.discovery.id === 'fixture-record-label')!;
  assert.deepEqual([toRecord.claim.from, toRecord.claim.note, toRecord.basis], ['fixture-record-label', 'Fixture: a documented link to Madlib.', 'fact']);
  const ticket = constellation(w, 'samurai-champloo').find((s) => s.discovery.id === 'fixture-film-ticket')!;
  assert.deepEqual([ticket.claim.basis, ticket.basis], ['editorial', 'editorial']);
  // Unique: one claim per pair here, so one star each way.
  assert.equal(constellation(w, 'madlib').filter((s) => s.discovery.id === 'fixture-record-label').length, 1);
  // A record alone: a quiet corner with no stars.
  assert.deepEqual(constellation(w, 'nakagin-capsule-tower'), []);
});

test('the existing world is unchanged without standalone records, and when the file is empty', () => {
  const before = buildWorld(EDITIONS, NODES, TODAY);
  const empty = buildWorld(EDITIONS, NODES, TODAY, []);
  for (const id of ['nujabes-champloo', 'dreamcast', 'mf-doom', 'samurai-champloo', 'madlib-shades-of-blue']) {
    assert.deepEqual(ids(constellation(empty, id)), ids(constellation(before, id)), id);
    assert.deepEqual(
      constellation(empty, id).map((s) => [s.x, s.y]),
      constellation(before, id).map((s) => [s.x, s.y]),
    );
  }
  // Dreamcast has exactly five neighbours today: the graph's order, untouched by the curated order.
  assert.deepEqual(ids(constellation(before, 'dreamcast')), ['jet-set-radio', 'sega-naomi', 'dreamcast-today', 'phantasy-star-online', 'project-justice']);
});

test('more neighbours than the sky shows: the curated order chooses five, deterministically; within the cap nothing changes', () => {
  assert.deepEqual(Object.keys(STAR_ORDER), ['dreamcast'], 'one curated order, for one busy discovery');
  const w = buildWorld(EDITIONS, NODES, TODAY, records());
  const dc = constellation(w, 'dreamcast');
  assert.equal(dc.length, MAX_STARS);
  assert.deepEqual(ids(dc), ['jet-set-radio', 'yu-suzuki', 'evo-moment-37', 'dreamcast-today', 'phantasy-star-online']);
  assert.deepEqual(constellation(w, 'dreamcast'), dc, 'the same every time');
  // The pure rule.
  const n = (xs: string[]) => xs.map((id) => ({ discovery: { id } }));
  assert.deepEqual(ids(chooseStars('dreamcast', n(['a', 'b', 'c']))), ['a', 'b', 'c'], 'within the cap: as given');
  assert.deepEqual(ids(chooseStars('elsewhere', n(['a', 'b', 'c', 'd', 'e', 'f', 'g']))), ['a', 'b', 'c', 'd', 'e'], 'no curated order: graph order');
  assert.deepEqual(ids(chooseStars('dreamcast', n(['a', 'dreamcast-today', 'b', 'yu-suzuki', 'c', 'd']))), ['yu-suzuki', 'dreamcast-today', 'a', 'b', 'c'], 'curated first, then the graph’s order');
});

test('hidden but reachable: what the Dreamcast sky leaves out can still be reached through visible stars from Home', () => {
  const w = buildWorld(EDITIONS, NODES, TODAY, records());
  const hidden = ['sega-naomi', 'project-justice'];
  assert.ok(hidden.every((h) => !ids(constellation(w, 'dreamcast')).includes(h)));
  // Walk only through stars the sky actually shows, from Home's three entries into the world.
  const seen = new Map<string, string[]>([['nujabes-champloo', []], ['madlib-shades-of-blue', []], ['dreamcast-today', []]]);
  const queue = [...seen.keys()];
  while (queue.length) {
    const at = queue.shift()!;
    for (const s of constellation(w, at))
      if (!seen.has(s.discovery.id)) {
        seen.set(s.discovery.id, [...seen.get(at)!, at]);
        queue.push(s.discovery.id);
      }
  }
  for (const h of [...hidden, 'phantasy-star-online', 'yu-suzuki', 'evo-moment-37']) assert.ok(seen.has(h), `${h} is reachable`);
  assert.deepEqual([...seen.get('project-justice')!, 'project-justice'], ['dreamcast-today', 'dreamcast', 'evo-moment-37', 'capcom', 'rival-schools', 'project-justice']);
});

test('designed objects follow the record’s own fields: films a ticket, games a marquee, music a record; subjects and photographs stay as they are', () => {
  const w = buildWorld(EDITIONS, NODES, TODAY, records());
  assert.equal(objectFor(w.get('fixture-film-ticket')!), 'ticket');
  assert.equal(objectFor(w.get('fixture-arcade-marquee')!), 'marquee');
  assert.equal(objectFor(w.get('fixture-record-label')!), 'record');
  assert.equal(objectFor(w.get('yu-suzuki')!), null, 'a subject, not a work');
  assert.equal(objectFor(w.get('nakagin-capsule-tower')!), null, 'it has a photograph');
  for (const id of ['nujabes-champloo', 'samurai-champloo', 'dreamcast']) assert.equal(objectFor(w.get(id)!), null, `${id}: not standalone`);
});

test('what a standalone discovery offers: a kicker from its fields, Look closer, no Save, no thread-object link', () => {
  const w = buildWorld(EDITIONS, NODES, TODAY, records());
  const nak = w.get('nakagin-capsule-tower')!;
  assert.equal(kickerOf(nak), 'Architecture · 1972');
  assert.equal(kickerOf(w.get('fixture-record-label')!), 'Music · 1999');
  assert.equal(hasMore(nak), true);
  assert.equal(canKeep(nak), false, 'no saved kind for standalone records in the preview');
  assert.equal(referenceOf(nak), null);
  assert.equal(nak.destination!.url, 'https://www.moma.org/collection/works/434291');
  assert.deepEqual(nak.credits, [{ name: 'Kisho Kurokawa', role: 'Architect' }]);
});

test('the production Weekly Drop never reads the standalone file', () => {
  for (const f of ['src/pages/Drop.tsx', 'src/hooks/useDrop.tsx']) assert.doesNotMatch(read(f), /discoveries\.json|usePublicDiscoveries|preview\/playground/, f);
});
