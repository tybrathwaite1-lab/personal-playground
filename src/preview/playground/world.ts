/**
 * The connected world (Creative Integration, Assignment 03): the pure logic behind a discovery in
 * the unlisted Playground preview (#/preview/playground?d=<id>) and its Living Constellation.
 *
 * Everything comes from what already exists. The discovery graph (src/discovery) is built from
 * the public Weekly Drop file the app already loads (editions and thread nodes), with the Drop's
 * own New York publication rule, so a scheduled item is absent until its date: it can't be
 * opened, and no star leads to it. No relationship is added, inferred or reworded here: a star
 * is a claim someone authored, shown with its own note and its own basis (documented or
 * editorial). Standalone discoveries are not part of this world yet (DECISIONS 2026-12-08).
 *
 * The exploration trail is in memory only and is separate from the browser's history: the
 * trail is a simplified picture of the way you came, and revisiting a discovery shortens it;
 * the browser's Back and Forward are never touched.
 */
import { createDiscoveryGraph, type DiscoveryGraph } from '../../discovery';
import type { Discovery, RelationView } from '../../discovery/types';
import { COLUMN_META, type DropEdition, type DropItem, type ThreadNode } from '../../types/drop';
import type { IssueImage } from './issue';

export type { Discovery, DiscoveryGraph };

/** The address of a discovery in this preview. */
export const discoveryHref = (id: string) => `#/preview/playground?d=${encodeURIComponent(id)}`;

/** Discovery ids are kebab-case; anything else is not an id (and is treated as unavailable). */
export const ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** The most stars around a discovery: a maximum for this first slice, not a target. */
export const MAX_STARS = 5;

/** The connected world as of `today` (a New York YYYY-MM-DD date). */
export function buildWorld(editions: readonly DropEdition[], nodes: readonly ThreadNode[], today: string): DiscoveryGraph {
  return createDiscoveryGraph({ editions, nodes }, { today });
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
  /** Documented if any claim between the two is documented; editorial otherwise. */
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
  const hood = world.neighbourhood(id, { depth: 1, innerLimit: MAX_STARS });
  if (!hood) return [];
  const layout = LAYOUTS[hood.inner.length] ?? [];
  return hood.inner.map((entry, i) => {
    const own = entry.relations.find((r) => r.direction === 'outgoing');
    const shown = own ?? entry.relations[0];
    const [x, y] = layout[i];
    return {
      discovery: entry.discovery,
      claim: shown.claim,
      basis: entry.relations.some((r) => r.claim.basis === 'fact') ? 'fact' : 'editorial',
      x,
      y,
    };
  });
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
  return '';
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
