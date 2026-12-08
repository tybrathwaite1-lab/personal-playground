/**
 * Issue One, "Loops & Combos": the first Living Cover issue, for the unlisted Creative Study 06
 * preview (#/preview/playground, Creative Integration Assignment 02). One curated issue, the
 * same for everyone: no randomness, no weather, no personal data. Ongoing cadence is deferred
 * (DECISIONS 2026-12-07).
 *
 * Every entry names its photographs explicitly (owner-approved, 2026-12-07; provenance in
 * collaboration/research/CULTURAL_IMAGERY_FEASIBILITY.md §6) and leads to something that already
 * exists: a discovery in the unlisted discovery preview, a Weekly Drop thread or a Local
 * Playground place. Drop-backed entries carry their edition's publish date and are hidden until
 * it has passed, so the preview never shows scheduled content early.
 */

export type Slot = 'lead' | 'pair' | 'listening' | 'objects' | 'interruption' | 'bridge' | 'interlude';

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
  label: string;
  /**
   * Where the link goes, said honestly: another part of this preview, or the current app (a
   * temporary development transition until that part of the preview is built).
   */
  opens: 'preview' | 'current-app';
}

export interface IssueEntry {
  id: string;
  slot: Slot;
  kicker: string;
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
  intro: string;
  entries: IssueEntry[];
  ending: { title: string; text: string };
}

export const ISSUE_ONE: Issue = {
  number: 1,
  title: 'Loops & Combos',
  date: '2026-12-07',
  intro: 'Practise one loop, one combo, until it feels like weather. A few rooms where people care about that, from record crates to arcade cabinets, and one twenty minutes from home.',
  entries: [
    {
      id: 'daigo',
      slot: 'lead',
      kicker: 'Fighting games · Evo 2011',
      title: 'Everyone leans in when Daigo plays.',
      dek: 'Daigo Umehara turned patience into spectacle: his 2004 parry comeback in Street Fighter III: 3rd Strike is still the clip people show you first. Here he is seven years later, with a room that knows what might happen next.',
      images: [{ id: 'img-daigo-evo-2011' }],
      link: { href: '#/preview/living?d=japanese-game-centers', label: 'Follow the thread to Japan’s game centers', opens: 'preview' },
    },
    {
      id: 'madvillain',
      slot: 'pair',
      kicker: 'Underground hip-hop',
      title: 'The mask, and the man in the vaults.',
      dek: 'MF DOOM rapped as a villain and never showed his face. Madlib, his partner on Madvillainy (2004), had just been let loose in the Blue Note vaults.',
      images: [{ id: 'img-mf-doom-2011' }, { id: 'img-madlib-echoplex-2014' }],
      link: { href: '#/drop?issue=3&item=madlib-shades-of-blue', label: 'Open the Madlib thread in the Weekly Drop', opens: 'current-app' },
      dropPublishDate: '2026-11-27',
    },
    {
      id: 'nujabes',
      slot: 'listening',
      kicker: 'Nujabes & Shing02',
      title: 'A Shibuya record shop, scored for late nights.',
      dek: 'Nujabes made jazz-rap the sound of an anime and of a generation of late nights. Shing02 wrote the Luv(sic) series over his beats, six parts across more than a decade.',
      images: [{ id: 'img-shing02-bpm-2011', smallOnly: true }],
      link: { href: '#/drop?issue=3&item=nujabes-champloo', label: 'Open the Nujabes thread in the Weekly Drop', opens: 'current-app' },
      dropPublishDate: '2026-11-27',
    },
    {
      id: 'dreamcast',
      slot: 'objects',
      kicker: 'Retro hardware',
      title: 'Dreamcast, still online.',
      dek: 'Sega’s last console shipped with a modem in 1999. Hobbyists have kept it talking to the internet ever since.',
      images: [{ id: 'img-dreamcast-controller-vmu' }, { id: 'img-dreamcast-console' }],
      link: { href: '#/drop?issue=2&item=dreamcast-today', label: 'Open the Dreamcast thread in the Weekly Drop', opens: 'current-app' },
      dropPublishDate: '2026-11-20',
    },
    {
      id: 'lion',
      slot: 'interruption',
      kicker: 'Something unexpected',
      title: 'A room where listening is the only rule.',
      dek: 'Meikyoku Kissa Lion in Shibuya has been playing classical records to a quiet room for almost a century. Tokyo’s listening cafés, jazz kissa among them, treat a record as an event.',
      images: [{ id: 'img-meikyoku-kissa-lion-2020' }],
      link: { href: '#/preview/living?d=jazz-kissa', label: 'Discover jazz kissa', opens: 'preview' },
    },
    {
      id: 'dojo',
      slot: 'bridge',
      kicker: 'From Tokyo to Tampa',
      title: 'From Takadanobaba to Waters Ave.',
      dek: 'Japan’s game centers kept arcade fighting games alive for decades. In Tampa, the Tampa Gaming Dojo holds a monthly Sunday tournament at Lowry Parcade, and recent ones have run 3rd Strike.',
      images: [{ id: 'img-mikado-takadanobaba-2024' }],
      link: { href: '#/local?place=pl-lowry-parcade', label: 'Find the Dojo in Local Playground', opens: 'current-app' },
    },
    {
      id: 'vmu',
      slot: 'interlude',
      kicker: 'Interlude',
      title: 'The smallest screen we ever loved.',
      dek: 'A memory card with a screen, a d-pad and two buttons. You could take a tiny game with you.',
      images: [{ id: 'img-dreamcast-vmu' }],
    },
  ],
  ending: {
    title: 'That’s the issue.',
    text: 'Issue One ends here. Nothing else loads and nothing plays on its own. Come back to it, or go and find a room of your own.',
  },
};

/** The Dojo night ticket: a designed object (type only), with facts from the Local Playground record. */
export const DOJO_TICKET = {
  admit: 'Admit one',
  name: 'Tampa Gaming Dojo',
  when: 'A Sunday each month',
  where: 'Lowry Parcade · 1213 W Waters Ave, Tampa',
  fee: 'About $5 dojo + $10 entry',
  check: 'Check the next date before you go',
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
    intro: 'Explore will gather the discoveries, the Weekly Drop and Digital into one place to wander. Until it’s built, these open what exists today.',
    links: [
      { href: '#/preview/living', label: 'Discoveries', note: 'The discovery preview' },
      { href: '#/drop', label: 'The Weekly Drop', note: 'Current app' },
      { href: '#/digital', label: 'Digital', note: 'Current app' },
    ],
  },
  'go-out': {
    title: 'The day is yours.',
    intro: 'Go out will turn inspiration into a real outing. Until it’s built, these open the tools that already do that.',
    links: [
      { href: '#/local', label: 'Local Playground', note: 'Current app' },
      { href: '#/pulse', label: 'Pulse: what’s on', note: 'Current app' },
      { href: '#/plan', label: 'Plan an outing', note: 'Current app' },
      { href: '#/discover', label: 'Discover something to do', note: 'Current app' },
    ],
  },
  finds: {
    title: 'Things worth keeping.',
    intro: 'My finds will be a familiar shelf for what you keep. Until it’s built, your saved things live where they always have.',
    links: [
      { href: '#/collection', label: 'My Collection', note: 'Current app' },
      { href: '#/rediscover', label: 'Rediscover', note: 'Current app' },
      { href: '#/notes', label: 'Field Notes', note: 'Current app' },
    ],
  },
};
