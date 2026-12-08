/**
 * Issue One, "Loops & Combos": the first Living Cover issue, for the unlisted Creative Study 06
 * preview (#/preview/playground, Creative Integration Assignment 02). One curated issue, the
 * same for everyone: no randomness, no weather, no personal data. Ongoing cadence is deferred
 * (DECISIONS 2026-12-07).
 *
 * Every entry names its photographs explicitly (owner-approved, 2026-12-07; provenance in
 * collaboration/research/CULTURAL_IMAGERY_FEASIBILITY.md §6) and leads to something that already
 * exists: a discovery in this preview's connected world (?d=, Assignment 03), a discovery in the
 * unlisted Living preview or a Local Playground place. Drop-backed entries carry their edition's
 * publish date and are hidden until it has passed, so the preview never shows scheduled content
 * early.
 */

export type Slot = 'lead' | 'pair' | 'objects' | 'listening' | 'interruption' | 'bridge' | 'interlude';

/** Where an entry sits: the entrance wall (seen first) or the wall below it. */
export type Group = 'stage' | 'wall';

export interface IssueImage {
  /** An id from src/data/images.ts. */
  id: string;
  /**
   * Small slots only: the 600 px file, never more than 300 CSS px wide. For originals that
   * can't carry a large slot without enlargement (Shing02, 683 px wide).
   */
  smallOnly?: boolean;
}

export interface IssueLink {
  href: string;
  /**
   * Where the link goes, said honestly: another part of this preview, or the current app (a
   * temporary development transition until that part of the preview is built).
   */
  opens: 'preview' | 'current-app';
}

export interface IssueEntry {
  id: string;
  slot: Slot;
  group: Group;
  kicker: string;
  /** Also the link text: the object and its title are one link. */
  title: string;
  dek: string;
  images: IssueImage[];
  link?: IssueLink;
  /** For entries drawn from the Weekly Drop: hidden before this date (New York). */
  dropPublishDate?: string;
}

export interface Issue {
  number: number;
  title: string;
  /** The issue's own date (YYYY-MM-DD). */
  date: string;
  /** One line, after the entrance: what ties the issue together. */
  line: string;
  entries: IssueEntry[];
  ending: { title: string; text: string };
}

/** The Playground's own greeting: the identity of Home, above any one issue. */
export const HELLO = {
  title: 'Stay curious.',
  /** The breadth of the Playground, said in a glance (not links). */
  breadth: ['Fighting games', 'Hip-hop', 'Retro hardware', 'Listening rooms', 'Tampa'],
} as const;

export const ISSUE_ONE: Issue = {
  number: 1,
  title: 'Loops & Combos',
  date: '2026-12-07',
  line: 'Practise one loop, one combo, until it feels like weather.',
  entries: [
    {
      id: 'daigo',
      slot: 'lead',
      group: 'stage',
      kicker: 'Featured · Fighting games',
      title: 'Daigo at Evo 2011',
      dek: 'His 2004 parry in Street Fighter III: 3rd Strike is still the clip people show you first. Seven years on, the room still leans in.',
      images: [{ id: 'img-daigo-evo-2011' }],
      link: { href: '#/preview/living?d=japanese-game-centers', opens: 'preview' },
    },
    {
      id: 'madvillain',
      slot: 'pair',
      group: 'stage',
      kicker: 'Underground hip-hop',
      title: 'MF DOOM & Madlib',
      dek: 'The masked villain and the beat-digger behind Madvillainy (2004).',
      images: [{ id: 'img-mf-doom-2011' }, { id: 'img-madlib-echoplex-2014' }],
      link: { href: '#/preview/playground?d=madlib-shades-of-blue', opens: 'preview' },
      dropPublishDate: '2026-11-27',
    },
    {
      id: 'dreamcast',
      slot: 'objects',
      group: 'stage',
      kicker: 'Retro hardware',
      title: 'Dreamcast, still online',
      dek: 'Sega’s last console, kept talking to the internet by hobbyists.',
      images: [{ id: 'img-dreamcast-controller-vmu' }, { id: 'img-dreamcast-console' }],
      link: { href: '#/preview/playground?d=dreamcast-today', opens: 'preview' },
      dropPublishDate: '2026-11-20',
    },
    {
      id: 'nujabes',
      slot: 'listening',
      group: 'wall',
      kicker: 'Japanese hip-hop',
      title: 'Nujabes & Shing02',
      dek: 'Jazz-rap for late nights, and the Luv(sic) series they made together.',
      images: [{ id: 'img-shing02-bpm-2011', smallOnly: true }],
      link: { href: '#/preview/playground?d=nujabes-champloo', opens: 'preview' },
      dropPublishDate: '2026-11-27',
    },
    {
      id: 'lion',
      slot: 'interruption',
      group: 'wall',
      kicker: 'A listening room',
      title: 'Meikyoku Kissa Lion',
      dek: 'In Shibuya, classical records play to a quiet room. A cousin of the jazz kissa.',
      images: [{ id: 'img-meikyoku-kissa-lion-2020' }],
      link: { href: '#/preview/living?d=jazz-kissa', opens: 'preview' },
    },
    {
      id: 'dojo',
      slot: 'bridge',
      group: 'wall',
      kicker: 'From Tokyo to Tampa',
      title: 'The Dojo at Lowry Parcade',
      dek: 'Japan’s game centers have a cousin up the road: Tampa’s fighting-game regulars meet on a Sunday afternoon most months.',
      images: [{ id: 'img-mikado-takadanobaba-2024' }],
      link: { href: '#/local?place=pl-lowry-parcade', opens: 'current-app' },
    },
    {
      id: 'vmu',
      slot: 'interlude',
      group: 'wall',
      kicker: 'Interlude',
      title: 'The smallest screen we ever loved.',
      dek: 'A memory card with a screen, a d-pad and two buttons.',
      images: [{ id: 'img-dreamcast-vmu' }],
    },
  ],
  ending: {
    title: 'That’s all for now.',
    text: 'Pick one and go.',
  },
};

/**
 * The Dojo night ticket: a designed object (type only), from the venue's own event pages,
 * checked on its verification date. The link is the venue's events list, where upcoming Dojo
 * editions appear ("Tampa Gaming Dojo – Monthly Tournament"). Lowry Parcade lists them on
 * Sundays, 1–7 pm, in most months but not all (2026: Feb, Mar, May, Jun, Sep, Oct, Dec).
 */
export const DOJO_TICKET = {
  admit: 'Admit one',
  name: 'Tampa Gaming Dojo',
  when: 'Sunday, 1–7 pm, most months',
  where: 'Lowry Parcade · 1213 W Waters Ave, Tampa',
  fee: '$5 dojo fee + $10 entry',
  recent: 'Tekken 8, Street Fighter 6, Ultra Street Fighter IV',
  source: { href: 'https://lowryparcade.com/events/list/', label: 'Upcoming at Lowry Parcade' },
  verifiedAt: '2026-12-08',
} as const;

/** The Nujabes listening card: a designed object (type only), never an imitation of a cover. */
export const LISTENING_CARD = {
  side: 'Listening card',
  artist: 'Nujabes',
  with: 'feat. Shing02',
  work: 'Luv(sic), parts 1–6',
  note: 'Best after midnight',
} as const;

/** Today in New York, as YYYY-MM-DD (the Drop's publication clock). */
export function newYorkDate(now: number): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

/** Entries visible now: Drop-backed ones only once their edition is published. */
export function liveEntries(issue: Issue, now: number): IssueEntry[] {
  const today = newYorkDate(now);
  return issue.entries.filter((e) => !e.dropPublishDate || e.dropPublishDate <= today);
}

export type Tab = 'home' | 'explore' | 'go-out' | 'finds';
export const TABS: { id: Tab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'explore', label: 'Explore' },
  { id: 'go-out', label: 'Go out' },
  { id: 'finds', label: 'My finds' },
];
export const tabFrom = (v: string | null): Tab => (TABS.some((t) => t.id === v) ? (v as Tab) : 'home');
export const tabHref = (t: Tab) => (t === 'home' ? '#/preview/playground' : `#/preview/playground?tab=${t}`);

/**
 * The other three destinations, until their part of the preview is built: each one gathers
 * existing functionality, reached in the current app (a temporary development transition,
 * labelled as such). Nothing is removed or moved in production.
 */
export const INTERIM: Record<Exclude<Tab, 'home'>, { title: string; intro: string; links: { href: string; label: string; note: string }[] }> = {
  explore: {
    title: 'Go wandering.',
    intro: 'Somewhere to wander between subjects is on its way. Until then:',
    links: [
      { href: '#/preview/living', label: 'Discoveries', note: 'The discovery preview' },
      { href: '#/drop', label: 'The Weekly Drop', note: 'Current app' },
      { href: '#/digital', label: 'Digital', note: 'Current app' },
    ],
  },
  'go-out': {
    title: 'The day is yours.',
    intro: 'Turning a spark into a real outing is on its way here. Until then:',
    links: [
      { href: '#/local', label: 'Local Playground', note: 'Current app' },
      { href: '#/pulse', label: 'Pulse: what’s on', note: 'Current app' },
      { href: '#/plan', label: 'Plan an outing', note: 'Current app' },
      { href: '#/discover', label: 'Discover something to do', note: 'Current app' },
    ],
  },
  finds: {
    title: 'Things worth keeping.',
    intro: 'A shelf for what you keep is on its way. Until then, your saved things live here:',
    links: [
      { href: '#/collection', label: 'My Collection', note: 'Current app' },
      { href: '#/rediscover', label: 'Rediscover', note: 'Current app' },
      { href: '#/notes', label: 'Field Notes', note: 'Current app' },
    ],
  },
};
