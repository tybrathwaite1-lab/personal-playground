import { useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { InPageLink } from '../../components/InPageLink';
import { useDrop } from '../../hooks/useDrop';
import { DiscoveryView } from './Discovery';
import { DOJO_TICKET, HELLO, INTERIM, ISSUE_ONE, liveEntries, newYorkDate, tabFrom, TABS, type IssueEntry, type Tab } from './issue';
import { Credits, ListeningCard, Photo } from './parts';
import { usePublicDiscoveries } from './standalone';
import { buildWorld, findDiscovery, nextTrail } from './world';
import './playground.css';

/**
 * The Cultural Entrance (Creative Integration, Assignment 02): the first working preview of the
 * owner-approved Creative Study 06 direction, in Ultraviolet. Unlisted (#/preview/playground),
 * code-split and isolated: nothing in the app links here and it tracks nothing. Four
 * destinations (Home, Explore, Go out, My finds): Home is the Playground's entrance, a wall of
 * cultural objects (this week, Issue One of the Living Cover); the other three gather existing
 * functionality in the current app until their part of the preview is built, and say so.
 *
 * The connected world (Assignment 03): `?d=<id>` opens one discovery from the Weekly Drop's
 * public file and its Living Constellation (./Discovery.tsx, ./world.ts). The only thing that
 * can be saved is a Weekly Drop discovery, through the app's own Save (the collection's `drop`
 * kind, unchanged). The way you came is remembered in memory only, for this visit.
 */
const NONE: readonly never[] = [];

export default function Playground({ params }: { params: URLSearchParams }) {
  const d = params.get('d');
  const tab = tabFrom(params.get('tab'));
  const heading = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  const drop = useDrop();
  // The connected world, as of today in New York (the Weekly Drop's own publication rule).
  const today = newYorkDate(Date.now());
  // Published standalone discoveries join the same world (Assignment 04); without them, it is the Drop's alone.
  const standalone = usePublicDiscoveries(today);
  const records = standalone.state === 'ready' ? standalone.records : NONE;
  const world = useMemo(() => buildWorld(drop.editions, drop.nodes, today, records), [drop.editions, drop.nodes, today, records]);
  const discovery = findDiscovery(world, d);
  const view = d === null ? tab : discovery ? 'discovery' : drop.loading || standalone.state === 'loading' ? 'loading' : 'missing';
  const key = d === null ? `tab:${tab}` : `d:${d}`;

  // The trail and what you've seen: in memory, for this visit only, and never written to the
  // browser's history (Back and Forward are the browser's). Updated as you arrive somewhere.
  const [trail, setTrail] = useState<string[]>([]);
  const [visited, setVisited] = useState<ReadonlySet<string>>(() => new Set());
  const [arrived, setArrived] = useState<string | null>(null);
  if (view !== 'loading' && arrived !== key) {
    setArrived(key);
    setTrail((t) => nextTrail(t, discovery ? discovery.id : null));
    if (discovery) setVisited((v) => (v.has(discovery.id) ? v : new Set(v).add(discovery.id)));
  }

  // Best effort only, as on the discovery preview: not access control, and not a guarantee.
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  const label = view === 'discovery' ? discovery!.title : view === 'missing' ? 'Not here' : view === 'loading' ? 'Loading' : TABS.find((t) => t.id === tab)!.label;
  useEffect(() => {
    document.title = `${label} (preview) — Personal Playground`;
  }, [label]);
  useEffect(() => {
    if (view === 'loading') return;
    // Moving to another destination or discovery starts at the top, with focus on the new
    // heading (not on first arrival).
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [key, view]);

  return (
    <div className="pg ultraviolet" data-playground="" data-tab={d === null ? tab : undefined}>
      <InPageLink to="main" className="pg-skip">
        Skip to the {view === 'home' ? 'issue' : view === 'discovery' ? 'discovery' : 'page'}
      </InPageLink>
      <header className="pg-top">
        <a href="#/preview/playground" className="pg-wordmark" aria-label="Personal Playground, Home">
          Personal Playground
        </a>
        <Nav tab={d === null ? tab : null} place="top" />
        <p className="pg-status">Preview</p>
      </header>
      <main id="main" tabIndex={-1} className="pg-main" data-playground-view={view}>
        {view === 'discovery' ? (
          <DiscoveryView discovery={discovery!} world={world} trail={trail} visited={visited} heading={heading} />
        ) : view === 'missing' ? (
          <Missing heading={heading} />
        ) : view === 'loading' ? (
          <p className="pg-loading" role="status">
            Loading…
          </p>
        ) : tab === 'home' ? (
          <Home heading={heading} />
        ) : (
          <Interim tab={tab} heading={heading} />
        )}
      </main>
      <footer className="pg-footer">
        <p>
          An unlisted preview of Creative Study 06, separate from the rest of Personal Playground. Save keeps a Weekly Drop discovery in your collection; nothing else you do
          here is saved or tracked, and the path you take is forgotten when you leave. Links marked “current app” open today’s sections.
        </p>
        <p>
          <a href="#/" className="pg-quiet-link">
            Open the current app
          </a>
        </p>
      </footer>
      <Nav tab={d === null ? tab : null} place="bottom" />
    </div>
  );
}

function Nav({ tab, place }: { tab: Tab | null; place: 'top' | 'bottom' }) {
  return (
    <nav aria-label="Playground" className={`pg-nav pg-nav-${place}`}>
      <ul>
        {TABS.map((t) => (
          <li key={t.id}>
            <a href={t.id === 'home' ? '#/preview/playground' : `#/preview/playground?tab=${t.id}`} aria-current={t.id === tab ? 'page' : undefined} data-tab-link={t.id}>
              {place === 'bottom' && <TabIcon tab={t.id} />}
              <span>{t.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function TabIcon({ tab }: { tab: Tab }) {
  const common = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true, focusable: false };
  if (tab === 'home')
    return (
      <svg {...common}>
        <path d="M3 11 12 4l9 7" />
        <path d="M5 10v10h14V10" />
      </svg>
    );
  if (tab === 'explore')
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="m15.5 8.5-2 5-5 2 2-5z" />
      </svg>
    );
  if (tab === 'go-out')
    return (
      <svg {...common}>
        <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M6 3h12v18l-6-4-6 4z" />
    </svg>
  );
}

/** The sizes hint for each composition's photographs (phone, then desktop). */
const SIZES: Record<string, string> = {
  lead: '(min-width: 900px) 40vw, 56vw',
  pair: '(min-width: 900px) 16vw, 38vw',
  objects: '(min-width: 900px) 16vw, 38vw',
  interruption: '(min-width: 900px) 46vw, 100vw',
  bridge: '(min-width: 900px) 30vw, 80vw',
  interlude: '(min-width: 900px) 12vw, 34vw',
};

/** The objects of an entry: photographs as prints, and the designed objects. */
function Visual({ entry }: { entry: IssueEntry }) {
  const sizes = SIZES[entry.slot] ?? '50vw';
  const prints = entry.images.map((img, n) => (
    <Photo key={img.id} image={img} sizes={sizes} priority={entry.slot === 'lead'} className={`pg-print pg-print-${n + 1}${entry.slot === 'objects' || entry.slot === 'interlude' ? ' pg-white' : ''}${img.smallOnly ? ' pg-small' : ''}`} />
  ));
  return (
    <div className="pg-visual">
      {entry.slot === 'listening' && <ListeningCard />}
      {prints}
      {entry.slot === 'bridge' && <Ticket />}
    </div>
  );
}

function Ticket() {
  return (
    <div className="pg-ticket" role="group" aria-label="Tampa Gaming Dojo, at a glance">
      <p className="pg-ticket-admit">{DOJO_TICKET.admit}</p>
      <p className="pg-ticket-name">{DOJO_TICKET.name}</p>
      <dl>
        <div>
          <dt>When</dt>
          <dd>{DOJO_TICKET.when}</dd>
        </div>
        <div>
          <dt>Where</dt>
          <dd>{DOJO_TICKET.where}</dd>
        </div>
        <div>
          <dt>Entry</dt>
          <dd>{DOJO_TICKET.fee}</dd>
        </div>
        <div>
          <dt>Lately</dt>
          <dd>{DOJO_TICKET.recent}</dd>
        </div>
      </dl>
      <p className="pg-ticket-check">
        <a href={DOJO_TICKET.source.href} target="_blank" rel="noopener noreferrer" data-ticket-source="">
          {DOJO_TICKET.source.label}
        </a>
      </p>
    </div>
  );
}

/**
 * One discovery as an object on the wall: its picture and its title are a single link (the
 * title is the link; the whole object is its target area), with a short line beneath. Credit
 * and source links stay separately reachable above that target area.
 */
function Obj({ entry, credits = true, heading }: { entry: IssueEntry; credits?: boolean; heading?: RefObject<HTMLHeadingElement> }) {
  const dek = `pg-d-${entry.id}`;
  return (
    <article className={`pg-obj pg-obj-${entry.slot}`} data-entry={entry.id} data-slot={entry.slot} aria-labelledby={`pg-h-${entry.id}`}>
      <Visual entry={entry} />
      <div className="pg-obj-text">
        <p className="pg-kicker">{entry.kicker}</p>
        <h2 id={`pg-h-${entry.id}`} className="pg-obj-title" ref={heading} tabIndex={heading ? -1 : undefined}>
          {entry.link ? (
            <a href={entry.link.href} className="pg-obj-link" data-opens={entry.link.opens} aria-describedby={dek}>
              {entry.title}
              <span className="pg-obj-arrow" aria-hidden>
                {' '}
                →
              </span>
            </a>
          ) : (
            entry.title
          )}
        </h2>
        <p id={dek} className="pg-obj-dek">
          {entry.dek}
          {entry.link?.opens === 'current-app' && (
            <>
              {' '}
              <span className="pg-go-note">Opens the current app.</span>
            </>
          )}
        </p>
        {credits && <Credits images={entry.images} />}
      </div>
    </article>
  );
}

function Home({ heading }: { heading: RefObject<HTMLHeadingElement> }) {
  const entries = liveEntries(ISSUE_ONE, Date.now());
  const stage = entries.filter((e) => e.group === 'stage');
  const wall = entries.filter((e) => e.group === 'wall');
  return (
    <div className="pg-home" data-issue={ISSUE_ONE.number}>
      <section className="pg-entrance" aria-labelledby="pg-hello">
        <div className="pg-hello">
          <h1 id="pg-hello" ref={heading} tabIndex={-1} className="pg-hello-title">
            {HELLO.title}
          </h1>
          <ul className="pg-breadth" aria-label="In this Playground">
            {HELLO.breadth.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <p className="pg-issue-meta">
            <span>Issue One</span> <span>{ISSUE_ONE.title}</span>
          </p>
        </div>
        <div className="pg-stage" data-count={stage.length}>
          {stage.map((e) => (
            <Obj key={e.id} entry={e} credits={false} />
          ))}
        </div>
        <Credits images={stage.flatMap((e) => e.images)} className="pg-stage-credits" />
      </section>

      <p className="pg-line">{ISSUE_ONE.line}</p>

      <div className="pg-wall">
        {wall.map((e) => (
          <Obj key={e.id} entry={e} />
        ))}
      </div>

      <section className="pg-ending" aria-labelledby="pg-h-end" data-slot="ending">
        <h2 id="pg-h-end" className="pg-ending-title">
          {ISSUE_ONE.ending.title}
        </h2>
        <p>{ISSUE_ONE.ending.text}</p>
        <ul className="pg-ending-links">
          <li>
            <a href="#/preview/playground?tab=go-out" className="pg-go">
              <span>Go out</span>
              <span className="pg-go-arrow" aria-hidden>
                →
              </span>
            </a>
          </li>
          <li>
            <a href="#/preview/playground?tab=finds" className="pg-go">
              <span>My finds</span>
              <span className="pg-go-arrow" aria-hidden>
                →
              </span>
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}

function Interim({ tab, heading }: { tab: Exclude<Tab, 'home'>; heading: RefObject<HTMLHeadingElement> }) {
  const page = INTERIM[tab];
  return (
    <section className="pg-interim" aria-labelledby="pg-h-interim" data-interim={tab}>
      <p className="pg-kicker">Coming next in the preview</p>
      <h1 id="pg-h-interim" ref={heading} tabIndex={-1} className="pg-interim-title">
        {page.title}
      </h1>
      <p className="pg-dek">{page.intro}</p>
      <ul className="pg-interim-links">
        {page.links.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="pg-go">
              <span>{l.label}</span>
              <span className="pg-go-arrow" aria-hidden>
                →
              </span>
            </a>
            <span className="pg-go-note">{l.note}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** An address that isn't a discovery here (unknown, malformed, or not yet published: all alike). */
function Missing({ heading }: { heading: RefObject<HTMLHeadingElement> }) {
  return (
    <section className="pg-interim" aria-labelledby="pg-h-missing" data-missing="">
      <h1 id="pg-h-missing" ref={heading} tabIndex={-1} className="pg-interim-title">
        Nothing by that name here.
      </h1>
      <p className="pg-dek">It isn’t one of the Playground’s discoveries. Start again from the entrance.</p>
      <ul className="pg-interim-links">
        <li>
          <a href="#/preview/playground" className="pg-go">
            <span>Home</span>
          </a>
        </li>
      </ul>
    </section>
  );
}
