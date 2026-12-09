/**
 * The connected world (Creative Integration, Assignment 03): the pure logic behind a discovery in
 * the unlisted Playground preview (#/preview/playground?d=<id>) and its Living Constellation.
 *
 * Everything comes from what already exists. The discovery graph (src/discovery) is built from
 * the public Weekly Drop file the app already loads (editions and thread nodes), with the Drop's
 * own New York publication rule, so a scheduled item is absent until its date: it can't be
 * opened, and no star leads to it. No relationship is added, inferred or reworded here: a star
 * is a claim someone authored, shown with its own note and its own basis (documented or
 * editorial).
 *
 * Standalone discoveries (Assignment 04, PR A): records from the public discoveries.json, the
 * same file the build already writes for published standalone records, join the same graph.
 * Each one is checked again here with the library's own validator, and only published records
 * whose publish date has come in New York are accepted; a missing or malformed file leaves the
 * Weekly Drop world exactly as it was. When a discovery has more neighbours than the sky can
 * show, a small curated order (STAR_ORDER) decides which five; otherwise the graph's order
 * stands.
 *
 * The exploration trail is in memory only and is separate from the browser's history: the
 * trail is a simplified picture of the way you came, and revisiting a discovery shortens it;
 * the browser's Back and Forward are never touched.
 */
import { createDiscoveryGraph, type DiscoveryGraph } from '../../discovery';
import type { Discovery, DiscoveryRecord, RelationView } from '../../discovery/types';
import { validateDiscoveryRecord } from '../../discovery/validate';
import { IMAGES } from '../../data/images';
import { SEED_PLACES } from '../../data/places';
import { COLUMN_META, type DropEdition, type DropItem, type ThreadNode } from '../../types/drop';
import type { IssueImage } from './issue';

export type { Discovery, DiscoveryGraph, DiscoveryRecord };

/** The address of a discovery in this preview. */
export const discoveryHref = (id: string) => `#/preview/playground?d=${encodeURIComponent(id)}`;

/** Discovery ids are kebab-case; anything else is not an id (and is treated as unavailable). */
export const ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** The most stars around a discovery: a maximum for this first slice, not a target. */
export const MAX_STARS = 5;

/** The connected world as of `today` (a New York YYYY-MM-DD date). */
export function buildWorld(editions: readonly DropEdition[], nodes: readonly ThreadNode[], today: string, discoveries: readonly DiscoveryRecord[] = []): DiscoveryGraph {
  return createDiscoveryGraph({ editions, nodes, discoveries }, { today });
}

const IMAGE_MAP = new Map(IMAGES.map((m) => [m.id, m]));
const PLACE_MAP = new Map(SEED_PLACES.map((p) => [p.id, p]));

/**
 * The standalone records in a public discoveries.json, as of `today`: null when the file isn't
 * one (it is then ignored), otherwise every record that passes the library's validator, is
 * published, and whose publish date has come. Anything else (a draft, a ready record, a future
 * date, a malformed or duplicate record) is left out, so it can't join the graph or be opened.
 */
export function parsePublicDiscoveries(raw: unknown, today: string): DiscoveryRecord[] | null {
  if (typeof raw !== 'object' || raw === null || !Array.isArray((raw as { discoveries?: unknown }).discoveries)) return null;
  const seen = new Set<string>();
  const out: DiscoveryRecord[] = [];
  for (const r of (raw as { discoveries: unknown[] }).discoveries) {
    if (validateDiscoveryRecord(r, { images: IMAGE_MAP, places: PLACE_MAP }).errors.length > 0) continue;
    const rec = r as DiscoveryRecord;
    if (rec.status !== 'published' || !rec.publishDate || rec.publishDate > today || seen.has(rec.id)) continue;
    seen.add(rec.id);
    out.push(rec);
  }
  return out;
}

/** An available discovery for the `d` parameter, or null: unknown, malformed and scheduled ids look the same. */
export function findDiscovery(world: DiscoveryGraph, d: string | null): Discovery | null {
  if (!d || !ID_PATTERN.test(d)) return null;
  return world.get(d);
}

/** One star: a neighbouring discovery and the claim that explains it. */
export interface Star {
  discovery: Discovery;
  /** The claim shown: one the current discovery made if there is one, otherwise the other's. */
  claim: RelationView['claim'];
  /** The shown claim's own basis, so the note, its label and the line always agree. */
  basis: 'fact' | 'editorial';
  /** Where the star sits in the sky, in percent of its box (deterministic for a given discovery). */
  x: number;
  y: number;
}

/**
 * Positions in the sky's field for one to five stars, the current discovery at the centre (50,
 * 50). The same discovery always gets the same picture: stars keep the graph's (authored) order,
 * and the order decides the place. Labels hang away from the centre: stars sit in a left and a
 * right column (labels at most 30% wide, so the columns never meet), above or below the centre's
 * own label, plus one at the top centre whose label sits in the sky's top margin.
 */
export const LAYOUTS: Record<number, ReadonlyArray<readonly [number, number]>> = {
  1: [[80, 24]],
  2: [
    [20, 26],
    [80, 78],
  ],
  3: [
    [18, 24],
    [82, 30],
    [80, 84],
  ],
  4: [
    [18, 24],
    [82, 18],
    [18, 80],
    [82, 74],
  ],
  5: [
    [18, 34],
    [82, 28],
    [18, 84],
    [82, 78],
    [50, 0],
  ],
};

/** The stars around `id`, at most MAX_STARS, in the graph's order. Empty for unknown ids. */
export function constellation(world: DiscoveryGraph, id: string): Star[] {
  const hood = world.neighbourhood(id, { depth: 1, innerLimit: Number.MAX_SAFE_INTEGER });
  if (!hood) return [];
  const inner = chooseStars(id, hood.inner);
  const layout = LAYOUTS[inner.length] ?? [];
  return inner.map((entry, i) => {
    const own = entry.relations.find((r) => r.direction === 'outgoing');
    const shown = own ?? entry.relations[0];
    const [x, y] = layout[i];
    return {
      discovery: entry.discovery,
      claim: shown.claim,
      basis: shown.claim.basis,
      x,
      y,
    };
  });
}

/**
 * A curated order for discoveries with more neighbours than the sky shows (Assignment 04
 * decision 3): the listed neighbours that exist come first, in this order, then the graph's
 * order fills the rest. Used only when there are more than MAX_STARS neighbours, so a discovery
 * within the cap keeps exactly the picture it has today. Deterministic: no ranking, no scoring,
 * nothing random. Neighbours left out of the sky stay reachable from elsewhere (tested).
 */
export const STAR_ORDER: Readonly<Record<string, readonly string[]>> = {
  dreamcast: ['jet-set-radio', 'yu-suzuki', 'evo-moment-37', 'dreamcast-today', 'phantasy-star-online'],
};

/** The neighbours shown around `id`: all of them within the cap; otherwise the curated order, then the graph's. */
export function chooseStars<T extends { discovery: { id: string } }>(id: string, inner: readonly T[]): T[] {
  if (inner.length <= MAX_STARS) return [...inner];
  const curated = STAR_ORDER[id] ?? [];
  const first = curated.map((c) => inner.find((x) => x.discovery.id === c)).filter((x): x is T => Boolean(x));
  return [...first, ...inner.filter((x) => !curated.includes(x.discovery.id))].slice(0, MAX_STARS);
}

/**
 * The simplified trail after arriving at `id` (null: Home or another destination, which starts
 * a new trail). A discovery already on the trail shortens it back to that point; anything else
 * is added. Pure: the browser's history is never read or changed.
 */
export function nextTrail(trail: readonly string[], id: string | null): string[] {
  if (id === null) return [];
  const at = trail.indexOf(id);
  return at >= 0 ? trail.slice(0, at + 1) : [...trail, id];
}

/** What kind of place this is, from how many threads leave it. */
export type Place = 'alone' | 'quiet' | 'paths' | 'crossroads';
export function placeOf(stars: number): Place {
  return stars === 0 ? 'alone' : stars === 1 ? 'quiet' : stars === 2 ? 'paths' : 'crossroads';
}

/**
 * Cleared photographs for discoveries in this world, by explicit id only: the same owner-approved
 * photographs as the Issue One objects of the same subjects (collaboration/research/
 * CULTURAL_IMAGERY_FEASIBILITY.md §6), plus a Drop item's own image. No illustrative stand-ins:
 * a discovery without its own cleared photograph is presented in type.
 */
export const VISUALS: Readonly<Record<string, IssueImage>> = {
  'mf-doom': { id: 'img-mf-doom-2011' },
  madlib: { id: 'img-madlib-echoplex-2014' },
  shing02: { id: 'img-shing02-bpm-2011', smallOnly: true },
  dreamcast: { id: 'img-dreamcast-console' },
  'dreamcast-today': { id: 'img-dreamcast-controller-vmu' },
};

export function visualFor(d: Discovery): IssueImage | undefined {
  return VISUALS[d.id] ?? (d.image ? { id: d.image } : undefined);
}

/** What a thread node is, in a word or two (its type, as a reader would say it). */
const NODE_WORDS: Record<ThreadNode['type'], string> = {
  artist: 'Artist',
  album: 'Album',
  game: 'Game',
  film: 'Film',
  anime: 'Anime series',
  manga: 'Manga',
  brand: 'Brand',
  designer: 'Designer',
  person: 'Person',
  studio: 'Studio',
  event: 'Event',
  website: 'Website',
  project: 'Project',
  hardware: 'Hardware',
  movement: 'Movement',
  book: 'Book',
};

/** The small line above a discovery's title. */
export function kickerOf(d: Discovery): string {
  if (d.kind === 'drop-item' && d.column) return `${COLUMN_META[d.column].name} · Weekly Drop, Issue ${d.edition?.issue ?? ''}`.trim();
  if (d.kind === 'thread-node' && d.nodeType) return NODE_WORDS[d.nodeType];
  // Standalone: the record's first tag, as a word ("Architecture"), and its year if it has one.
  if (d.kind === 'standalone') {
    const tag = d.tags[0] ? d.tags[0].charAt(0).toUpperCase() + d.tags[0].slice(1) : '';
    return [tag, d.year].filter(Boolean).join(' · ');
  }
  return '';
}

/**
 * A designed object for a work with no photograph (Assignment 04 decision 7), chosen from the
 * record's own fields, never by id: a film ticket for films, an arcade marquee for games, a
 * record label for music. Subjects (places, practices, cultures) and anything else stay in
 * type. Thread objects keep their own label.
 */
export type ObjectTemplate = 'ticket' | 'marquee' | 'record';
export function objectFor(d: Discovery): ObjectTemplate | null {
  if (d.kind !== 'standalone' || d.image || (d.record as DiscoveryRecord).nature !== 'work') return null;
  if (d.tags.includes('film')) return 'ticket';
  if (d.tags.includes('games')) return 'marquee';
  if (d.tags.includes('music')) return 'record';
  return null;
}

/** A thread node's own reference link, named by its site (attribution, not a destination). */
export function referenceOf(d: Discovery): { href: string; label: string } | null {
  if (d.kind !== 'thread-node' || !d.url || !d.url.startsWith('https://')) return null;
  const host = new URL(d.url).hostname.replace(/^www\./, '');
  const site = /(^|\.)wikipedia\.org$/.test(host) ? 'Wikipedia' : host;
  return { href: d.url, label: `More about ${d.title} on ${site}` };
}

/** Look closer: only when there is more than the introduction already shows. */
export function hasMore(d: Discovery): boolean {
  // Standalone records always have somewhere to go (their destination), and often credits and sources.
  if (d.kind === 'standalone') return true;
  if (d.kind !== 'drop-item') return false;
  const item = d.record as DropItem;
  return item.body.some((p) => p.trim().length > 0) || d.sources.length > 0;
}

/** Can this discovery be kept? Only Weekly Drop items: they have a saved kind (`drop`). */
export const canKeep = (d: Discovery) => d.kind === 'drop-item';

/** The same saved record the Weekly Drop page writes for an item (src/pages/Drop.tsx). */
export function keepInput(d: Discovery) {
  const item = d.record as DropItem;
  return { kind: 'drop' as const, refId: item.id, title: item.title, subtitle: `${COLUMN_META[item.column].name} · ${item.dek}`, url: item.sources[0]?.url };
}
