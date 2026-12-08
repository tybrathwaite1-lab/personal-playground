import { useEffect, useRef, type ReactNode, type RefObject } from 'react';
import { InPageLink } from '../../components/InPageLink';
import { LICENSE_URLS } from '../../data/imageLicenses';
import { IMAGES, imageLabel, type EditorialImageMeta } from '../../data/images';
import { DOJO_TICKET, INTERIM, ISSUE_ONE, LISTENING_CARD, liveEntries, tabFrom, TABS, type IssueEntry, type IssueImage, type Tab } from './issue';
import './playground.css';

/**
 * The Cultural Entrance (Creative Integration, Assignment 02): the first working preview of the
 * owner-approved Creative Study 06 direction, in Ultraviolet. Unlisted (#/preview/playground),
 * code-split and isolated: nothing in the app links here, it reads no personal data, saves
 * nothing and tracks nothing. Four destinations (Home, Explore, Go out, My finds): Home is Issue
 * One of the Living Cover; the other three gather existing functionality in the current app
 * until their part of the preview is built, and say so.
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
    document.title = `${tab === 'home' ? `Issue One: ${ISSUE_ONE.title}` : label} (preview) — Personal Playground`;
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
 * A photograph from the registry, by explicit id only. Fixed aspect box (no layout shift); the
 * 1200 px file only where the slot is large; `smallOnly` images use the 600 px file at most.
 */
function Photo({ image, ratio, sizes, priority = false, className = '', caption = false }: { image: IssueImage; ratio: string; sizes: string; priority?: boolean; className?: string; caption?: boolean }) {
  const meta = byId(image.id);
  if (!meta) return null;
  return (
    <figure className={`pg-photo ${className}`} data-image={meta.id} data-kind={meta.kind}>
      <div className="pg-photo-box" style={{ aspectRatio: ratio }}>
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
      {caption && (
        <figcaption className="pg-credit">
          <CreditText meta={meta} />
        </figcaption>
      )}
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

/** A block's photo credits, together under its prints (prints stay clean, like real prints). */
function Credits({ images }: { images: IssueImage[] }) {
  const metas = images.map((i) => byId(i.id)).filter((m): m is EditorialImageMeta => Boolean(m));
  if (!metas.length) return null;
  return (
    <p className="pg-credit pg-credits" data-credits={metas.map((m) => m.id).join(' ')}>
      {metas.map((m) => (
        <span key={m.id} className="pg-credits-line">
          <CreditText meta={m} />
        </span>
      ))}
    </p>
  );
}

function Go({ entry }: { entry: IssueEntry }) {
  if (!entry.link) return null;
  return (
    <p className="pg-go-row">
      <a href={entry.link.href} className="pg-go" data-opens={entry.link.opens}>
        <span>{entry.link.label}</span>
        <span className="pg-go-arrow" aria-hidden>
          →
        </span>
      </a>
      {entry.link.opens === 'current-app' && <span className="pg-go-note">Opens the current app</span>}
    </p>
  );
}

function Words({ entry, level = 'h2', heading }: { entry: IssueEntry; level?: 'h1' | 'h2'; heading?: RefObject<HTMLHeadingElement | null> }) {
  const H = level;
  const title = entry.slot === 'lead' ? highlight(entry.title, 'Daigo') : entry.title;
  return (
    <div className="pg-words">
      <p className="pg-kicker">{entry.kicker}</p>
      <H id={`pg-h-${entry.id}`} className={level === 'h1' ? 'pg-lead-title' : 'pg-title'} ref={heading} tabIndex={heading ? -1 : undefined}>
        {title}
      </H>
      <p className="pg-dek">{entry.dek}</p>
      <Go entry={entry} />
    </div>
  );
}

function highlight(text: string, word: string): ReactNode {
  const i = text.indexOf(word);
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <span className="pg-accent">{word}</span>
      {text.slice(i + word.length)}
    </>
  );
}

function Home({ heading }: { heading: RefObject<HTMLHeadingElement | null> }) {
  const entries = liveEntries(ISSUE_ONE, Date.now());
  const lead = entries.find((e) => e.slot === 'lead')!;
  const rest = entries.filter((e) => e.slot !== 'lead');
  return (
    <article className="pg-issue" data-issue={ISSUE_ONE.number} aria-labelledby={`pg-h-${lead.id}`}>
      <section className="pg-lead" aria-labelledby={`pg-h-${lead.id}`} data-slot="lead" data-entry={lead.id}>
        <Photo image={lead.images[0]} ratio="4 / 5" sizes="(min-width: 900px) 64vw, 100vw" priority className="pg-lead-photo" />
        <div className="pg-lead-band">
          <p className="pg-issue-label">
            <span>Issue One</span> <span>{ISSUE_ONE.title}</span>
          </p>
          <Words entry={lead} level="h1" heading={heading} />
          <Credits images={lead.images} />
        </div>
      </section>

      <section className="pg-intro" aria-labelledby="pg-h-intro">
        <h2 id="pg-h-intro" className="pg-intro-title">
          In the mix
        </h2>
        <p>{ISSUE_ONE.intro}</p>
      </section>

      {rest.map((e) => (
        <Entry key={e.id} entry={e} />
      ))}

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
    </article>
  );
}

function Entry({ entry }: { entry: IssueEntry }) {
  const common = { 'aria-labelledby': `pg-h-${entry.id}`, 'data-slot': entry.slot, 'data-entry': entry.id };
  switch (entry.slot) {
    case 'pair':
      return (
        <section className="pg-block pg-pair" {...common}>
          <div className="pg-pair-prints">
            <Photo image={entry.images[0]} ratio="3 / 4" sizes="(min-width: 900px) 26vw, 48vw" className="pg-print pg-tilt-l" />
            <Photo image={entry.images[1]} ratio="4 / 5" sizes="(min-width: 900px) 22vw, 44vw" className="pg-print pg-tilt-r pg-drop" />
          </div>
          <Credits images={entry.images} />
          <Words entry={entry} />
        </section>
      );
    case 'listening':
      return (
        <section className="pg-block pg-listening" {...common}>
          <div className="pg-listening-objects">
            <div className="pg-card" aria-hidden>
              <span className="pg-card-side">{LISTENING_CARD.side}</span>
              <span className="pg-card-grooves" />
              <span className="pg-card-artist">{LISTENING_CARD.artist}</span>
              <span className="pg-card-with">{LISTENING_CARD.with}</span>
              <span className="pg-card-work">{LISTENING_CARD.work}</span>
              <span className="pg-card-note">{LISTENING_CARD.note}</span>
            </div>
            <Photo image={entry.images[0]} ratio="2 / 3" sizes="260px" className="pg-print pg-small pg-tilt-r" />
          </div>
          <Credits images={entry.images} />
          <Words entry={entry} />
        </section>
      );
    case 'objects':
      return (
        <section className="pg-block pg-objects" {...common}>
          <Words entry={entry} />
          <div className="pg-objects-prints">
            <Photo image={entry.images[0]} ratio="4 / 3" sizes="(min-width: 900px) 30vw, 72vw" className="pg-print pg-white pg-tilt-r" />
            <Photo image={entry.images[1]} ratio="4 / 3" sizes="(min-width: 900px) 24vw, 60vw" className="pg-print pg-white pg-tilt-l pg-drop" />
          </div>
          <Credits images={entry.images} />
        </section>
      );
    case 'interruption':
      return (
        <section className="pg-block pg-interruption" {...common}>
          <div className="pg-wide-wrap">
            <Photo image={entry.images[0]} ratio="16 / 9" sizes="(min-width: 900px) 58vw, 100vw" className="pg-wide" />
            <Credits images={entry.images} />
          </div>
          <Words entry={entry} />
        </section>
      );
    case 'bridge':
      return (
        <section className="pg-block pg-bridge" {...common}>
          <div className="pg-bridge-objects">
            <Photo image={entry.images[0]} ratio="3 / 2" sizes="(min-width: 900px) 34vw, 86vw" className="pg-print pg-tilt-l" />
            <div className="pg-ticket" aria-label="Tampa Gaming Dojo, at a glance" role="group">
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
              </dl>
              <p className="pg-ticket-check">{DOJO_TICKET.check}</p>
            </div>
          </div>
          <Credits images={entry.images} />
          <Words entry={entry} />
        </section>
      );
    case 'interlude':
      return (
        <section className="pg-block pg-interlude" {...common}>
          <Photo image={entry.images[0]} ratio="3 / 4" sizes="(min-width: 900px) 14vw, 36vw" className="pg-print pg-white pg-object" />
          <div className="pg-words-wrap">
            <Words entry={entry} />
            <Credits images={entry.images} />
          </div>
        </section>
      );
    default:
      return null;
  }
}

function Interim({ tab, heading }: { tab: Exclude<Tab, 'home'>; heading: RefObject<HTMLHeadingElement | null> }) {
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
