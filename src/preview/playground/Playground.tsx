import { useEffect, useRef, type RefObject } from 'react';
import { InPageLink } from '../../components/InPageLink';
import { LICENSE_URLS } from '../../data/imageLicenses';
import { IMAGES, imageLabel, type EditorialImageMeta } from '../../data/images';
import { DOJO_TICKET, HELLO, INTERIM, ISSUE_ONE, LISTENING_CARD, liveEntries, tabFrom, TABS, type IssueEntry, type IssueImage, type Tab } from './issue';
import './playground.css';

/**
 * The Cultural Entrance (Creative Integration, Assignment 02): the first working preview of the
 * owner-approved Creative Study 06 direction, in Ultraviolet. Unlisted (#/preview/playground),
 * code-split and isolated: nothing in the app links here, it reads no personal data, saves
 * nothing and tracks nothing. Four destinations (Home, Explore, Go out, My finds): Home is the
 * Playground's entrance, a wall of cultural objects (this week, Issue One of the Living Cover);
 * the other three gather existing functionality in the current app until their part of the
 * preview is built, and say so.
 */
export default function Playground({ params }: { params: URLSearchParams }) {
  const tab = tabFrom(params.get('tab'));
  const heading = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);

  // Best effort only, as on the discovery preview: not access control, and not a guarantee.
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  useEffect(() => {
    const label = TABS.find((t) => t.id === tab)!.label;
    document.title = `${label} (preview) — Personal Playground`;
    // Moving between destinations starts at the top, with focus on the new heading (not on
    // first arrival).
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [tab]);

  return (
    <div className="pg ultraviolet" data-playground="" data-tab={tab}>
      <InPageLink to="main" className="pg-skip">
        Skip to the {tab === 'home' ? 'issue' : 'page'}
      </InPageLink>
      <header className="pg-top">
        <a href="#/preview/playground" className="pg-wordmark" aria-label="Personal Playground, Home">
          Personal Playground
        </a>
        <Nav tab={tab} place="top" />
        <p className="pg-status">Preview</p>
      </header>
      <main id="main" tabIndex={-1} className="pg-main" data-playground-view={tab}>
        {tab === 'home' ? <Home heading={heading} /> : <Interim tab={tab} heading={heading} />}
      </main>
      <footer className="pg-footer">
        <p>
          An unlisted preview of Creative Study 06, separate from the rest of Personal Playground. Nothing you do here is saved or tracked. Links marked “current app” open today’s
          sections.
        </p>
        <p>
          <a href="#/" className="pg-quiet-link">
            Open the current app
          </a>
        </p>
      </footer>
      <Nav tab={tab} place="bottom" />
    </div>
  );
}

function Nav({ tab, place }: { tab: Tab; place: 'top' | 'bottom' }) {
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

const byId = (id: string): EditorialImageMeta | undefined => IMAGES.find((i) => i.id === id);
const BASE = `${import.meta.env.BASE_URL}images/editorial/`;

/**
 * A photograph from the registry, by explicit id only, in a fixed aspect box (no layout shift;
 * the ratio comes from the composition's CSS). The 1200 px file only where the slot is large;
 * `smallOnly` images use the 600 px file at most. Captions are given per object (Credits).
 */
function Photo({ image, sizes, priority = false, className = '' }: { image: IssueImage; sizes: string; priority?: boolean; className?: string }) {
  const meta = byId(image.id);
  if (!meta) return null;
  return (
    <figure className={`pg-photo ${className}`} data-image={meta.id} data-kind={meta.kind}>
      <div className="pg-photo-box">
        <img
          src={`${BASE}${meta.id}-${image.smallOnly ? 600 : 1200}.webp`}
          srcSet={image.smallOnly ? undefined : `${BASE}${meta.id}-600.webp 600w, ${BASE}${meta.id}-1200.webp 1200w`}
          sizes={image.smallOnly ? undefined : sizes}
          alt={meta.alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          style={{ objectPosition: meta.focus ?? 'center' }}
          data-small-only={image.smallOnly ? '' : undefined}
        />
      </div>
    </figure>
  );
}

/** What the photograph shows, who took it and its licence: the same honest wording as the app. */
function CreditText({ meta }: { meta: EditorialImageMeta }) {
  return (
    <>
      <span>{imageLabel(meta)}.</span>{' '}
      <span className="pg-credit-by">
        <a href={meta.sourceUrl} target="_blank" rel="noreferrer">
          {meta.credit}
        </a>
        {' · '}
        <a href={LICENSE_URLS[meta.license]} target="_blank" rel="noreferrer">
          {meta.license}
        </a>
      </span>
    </>
  );
}

/** Photo credits, together, beside the objects they belong to. */
function Credits({ images, className = '' }: { images: IssueImage[]; className?: string }) {
  const metas = images.map((i) => byId(i.id)).filter((m): m is EditorialImageMeta => Boolean(m));
  if (!metas.length) return null;
  return (
    <p className={`pg-credit pg-credits ${className}`} data-credits={metas.map((m) => m.id).join(' ')}>
      {metas.map((m) => (
        <span key={m.id} className="pg-credits-line">
          <CreditText meta={m} />
        </span>
      ))}
    </p>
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
      {entry.slot === 'listening' && (
        <div className="pg-card" aria-hidden>
          <span className="pg-card-side">{LISTENING_CARD.side}</span>
          <span className="pg-card-grooves" />
          <span className="pg-card-artist">{LISTENING_CARD.artist}</span>
          <span className="pg-card-with">{LISTENING_CARD.with}</span>
          <span className="pg-card-work">{LISTENING_CARD.work}</span>
          <span className="pg-card-note">{LISTENING_CARD.note}</span>
        </div>
      )}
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
