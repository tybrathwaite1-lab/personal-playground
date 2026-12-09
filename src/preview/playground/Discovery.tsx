import { useId, useState, type RefObject } from 'react';
import { SaveButton } from '../../components/ui';
import { isSafeUrl } from '../../utils/helpers';
import type { DropItem } from '../../types/drop';
import { byId, CreditText, DesignedObject, ListeningCard, Photo } from './parts';
import { canKeep, constellation, discoveryHref, hasMore, keepInput, kickerOf, objectFor, placeOf, referenceOf, visualFor, type Discovery as D, type DiscoveryGraph, type Place, type Star } from './world';

/** Product shots on white (public-domain studio photographs): shown whole, as objects. */
const WHITE = new Set(['img-dreamcast-console', 'img-dreamcast-controller-vmu']);
/** A discovery with a designed object instead of a photograph. */
const CARDS: Partial<Record<string, () => JSX.Element>> = { 'nujabes-champloo': ListeningCard };

const SKY: Record<Place, { title: string; note: (backOnly: boolean) => string }> = {
  crossroads: { title: 'Paths from here', note: () => 'Several threads leave from here. Pick a star.' },
  paths: { title: 'Paths from here', note: () => 'Two threads leave from here.' },
  quiet: { title: 'A quiet corner', note: (backOnly) => (backOnly ? 'The only thread here is the one you followed in.' : 'One thread leads on from here.') },
  alone: { title: 'A quiet corner', note: () => 'Nothing else connects here. It stands on its own.' },
};

/**
 * One discovery in the connected world: what it is (a Weekly Drop discovery, or a smaller
 * thread object such as an artist or a console), optional depth (Look closer), the Living
 * Constellation around it, and the way back. Every connection shown is an authored claim, with
 * its own note; documented and editorial ones look different, quietly.
 */
export function DiscoveryView({
  discovery: d,
  world,
  trail,
  visited,
  heading,
}: {
  discovery: D;
  world: DiscoveryGraph;
  /** The simplified trail, oldest first, ending with this discovery. */
  trail: readonly string[];
  /** Discoveries seen in this visit (in memory only). */
  visited: ReadonlySet<string>;
  heading: RefObject<HTMLHeadingElement>;
}) {
  const stars = constellation(world, d.id);
  const place = placeOf(stars.length);
  const before = trail.slice(0, -1).map((id) => world.get(id)).filter((x): x is D => Boolean(x));
  const previous = before[before.length - 1];
  const origin = before[0];
  const backOnly = stars.length === 1 && stars[0].discovery.id === previous?.id;
  return (
    <article className={`pg-disc pg-disc-${d.kind}`} data-discovery={d.id} data-kind={d.kind} data-place={place} aria-labelledby="pg-h-disc">
      <Trail before={before} />
      {/* Keyed by discovery: each one starts with Look closer collapsed. */}
      <Head key={d.id} d={d} heading={heading} />
      <section className="pg-sky-wrap" aria-labelledby="pg-h-sky" data-place={place}>
        <div className="pg-sky-text">
          <h2 id="pg-h-sky" className="pg-sky-title">
            {SKY[place].title}
          </h2>
          <p className="pg-sky-note">{SKY[place].note(backOnly)}</p>
        </div>
        <Sky key={d.id} centre={d} stars={stars} visited={visited} />
        {stars.length > 0 && <Threads centre={d} stars={stars} />}
      </section>
      <nav className="pg-back" aria-label="Turn back">
        <ul>
          {previous && (
            <li>
              <a href={discoveryHref(previous.id)} className="pg-go" data-back="previous">
                <span className="pg-go-arrow" aria-hidden>
                  ←
                </span>
                <span>Back to {previous.title}</span>
              </a>
            </li>
          )}
          {origin && origin.id !== previous?.id && (
            <li>
              <a href={discoveryHref(origin.id)} className="pg-go" data-back="origin">
                <span className="pg-go-arrow" aria-hidden>
                  ↩
                </span>
                <span>Where you started: {origin.title}</span>
              </a>
            </li>
          )}
          <li>
            <a href="#/preview/playground" className="pg-go" data-back="home">
              <span>Home</span>
            </a>
          </li>
        </ul>
      </nav>
    </article>
  );
}

/** The way you came, simplified: Home, then each discovery since (the current one is the page). */
function Trail({ before }: { before: readonly D[] }) {
  // Long trails keep their start and the last two steps; the rest is folded, not lost (Back still works).
  const shown = before.length > 3 ? [before[0], null, ...before.slice(-2)] : before;
  return (
    <nav className="pg-trail" aria-label="Your path">
      <ol>
        <li>
          <a href="#/preview/playground">Home</a>
        </li>
        {shown.map((x, i) =>
          x ? (
            <li key={x.id}>
              <a href={discoveryHref(x.id)}>{x.title}</a>
            </li>
          ) : (
            <li key={`fold-${i}`} aria-hidden className="pg-trail-fold">
              …
            </li>
          ),
        )}
      </ol>
    </nav>
  );
}

function Head({ d, heading }: { d: D; heading: RefObject<HTMLHeadingElement> }) {
  const [open, setOpen] = useState(false);
  const more = useId();
  const visual = visualFor(d);
  const meta = visual ? byId(visual.id) : undefined;
  const Card = CARDS[d.id];
  const template = meta || Card ? null : objectFor(d);
  const ref = referenceOf(d);
  const kicker = kickerOf(d);
  const year = d.kind === 'thread-node' ? d.year : undefined;
  const hasVisual = Boolean(meta || Card || template);
  return (
    <header className={`pg-disc-head${hasVisual ? '' : ' pg-disc-type'}`} data-visual={meta ? 'photo' : Card || template ? 'object' : 'type'} data-object={template ?? undefined}>
      {meta && visual && (
        <Photo
          image={visual}
          sizes="(min-width: 900px) 34vw, 86vw"
          priority
          className={`pg-print pg-disc-print${WHITE.has(meta.id) ? ' pg-white' : ''}${visual.smallOnly ? ' pg-small' : ''}`}
          caption={<CreditText meta={meta} />}
        />
      )}
      {!meta && Card && (
        <div className="pg-disc-object">
          <Card />
        </div>
      )}
      {template && (
        <div className="pg-disc-object">
          <DesignedObject template={template} title={d.title} by={d.creators[0]} year={d.year} />
        </div>
      )}
      <div className="pg-disc-intro">
        {kicker && (
          <p className="pg-kicker">
            {kicker}
            {year && <span className="pg-disc-year"> · {year}</span>}
          </p>
        )}
        <h1 id="pg-h-disc" ref={heading} tabIndex={-1} className="pg-disc-title">
          {d.title}
        </h1>
        <p className="pg-disc-context">{d.context}</p>
        {(canKeep(d) || hasMore(d) || ref) && (
          <div className="pg-disc-actions">
            {canKeep(d) && <Keep d={d} />}
            {hasMore(d) && (
              <button type="button" className="pg-closer" aria-expanded={open} aria-controls={more} onClick={() => setOpen((o) => !o)}>
                {open ? 'Show less' : 'Look closer'}
              </button>
            )}
            {ref && isSafeUrl(ref.href) && (
              <a href={ref.href} target="_blank" rel="noopener noreferrer" className="pg-ref" data-reference="">
                {ref.label}
                <span aria-hidden>{'\u00a0↗'}</span>
              </a>
            )}
          </div>
        )}
        {hasMore(d) && (
          <div id={more} className="pg-more" hidden={!open} data-more="">
            {d.kind === 'drop-item' && (d.record as DropItem).body.map((p, i) => <p key={i}>{p}</p>)}
            {d.kind !== 'standalone' && d.creators.length > 0 && <p className="pg-more-who">With {list(d.creators)}.</p>}
            {d.kind === 'standalone' && (d.credits?.length ?? 0) > 0 && (
              <>
                <h2 className="pg-more-title">Credits</h2>
                <ul className="pg-more-credits" data-credits-list="">
                  {d.credits!.map((c) => (
                    <li key={`${c.name}-${c.role}`}>
                      {c.name}
                      <span className="pg-more-role">, {c.role}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {d.kind === 'standalone' && d.destination && isSafeUrl(d.destination.url) && (
              <p className="pg-more-go">
                <a href={d.destination.url} target="_blank" rel="noopener noreferrer" className="pg-go" data-destination="">
                  <span>Go to {d.destination.label}</span>
                  <span className="pg-go-arrow" aria-hidden>
                    ↗
                  </span>
                </a>
              </p>
            )}
            {d.sources.length > 0 && (
              <>
                <h2 className="pg-more-title">Sources</h2>
                <ul className="pg-more-sources">
                  {d.sources
                    .filter((s) => isSafeUrl(s.url))
                    .map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer">
                        {s.label}
                      </a>
                    </li>
                    ))}
                </ul>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  );
}

/** Save, through the app's own save button and collection (the Weekly Drop's saved kind). */
function Keep({ d }: { d: D }) {
  const k = keepInput(d);
  return (
    <span className="pg-keep" data-keep="">
      <SaveButton kind={k.kind} refId={k.refId} title={k.title} subtitle={k.subtitle} url={k.url} onSurface />
    </span>
  );
}

const list = (xs: readonly string[]) => (xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const side = (x: number) => (x < 40 ? 'l' : x > 60 ? 'r' : 'c');
const vert = (y: number) => (y < 50 ? 'up' : 'down');

/**
 * The Living Constellation: the current discovery at the centre and the discoveries connected
 * to it around it. Each star is a link; the lines are decoration (documented lines are solid,
 * editorial associations dotted). Placement is fixed for a discovery, so it is recognisable
 * when you return.
 */
function Sky({ centre, stars, visited }: { centre: D; stars: readonly Star[]; visited: ReadonlySet<string> }) {
  return (
    <div className="pg-sky" data-count={stars.length}>
      <div className="pg-sky-field">
        <svg className="pg-sky-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden focusable="false">
          {stars.map((s) => (
            <line key={s.discovery.id} x1="50" y1="50" x2={s.x} y2={s.y} data-basis={s.basis} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <span className="pg-star pg-star-centre pg-star-c pg-star-down" style={{ left: '50%', top: '50%' }} aria-hidden>
          <span className="pg-star-dot" />
          <span className="pg-star-label">{centre.title}</span>
        </span>
        {stars.length > 0 && (
          <ul className="pg-stars" aria-label="Connected discoveries">
            {stars.map((s, i) => (
              <li key={s.discovery.id}>
                <a
                  href={discoveryHref(s.discovery.id)}
                  className={`pg-star pg-star-${side(s.x)} pg-star-${vert(s.y)}`}
                  style={{ left: `${s.x}%`, top: `${s.y}%`, animationDelay: `${120 + i * 70}ms` }}
                  data-star={s.discovery.id}
                  data-basis={s.basis}
                  data-seen={visited.has(s.discovery.id) ? '' : undefined}
                  aria-describedby={`pg-t-${s.discovery.id}`}
                >
                  <span className="pg-star-dot" aria-hidden />
                  <span className="pg-star-label">{s.discovery.title}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/** The same connections in words: each one's own note, and whether it is documented or our association. */
function Threads({ centre, stars }: { centre: D; stars: readonly Star[] }) {
  return (
    <ul className="pg-threads" aria-label={`How these connect to ${centre.title}`}>
      {stars.map((s) => (
        <li key={s.discovery.id} data-thread={s.discovery.id} data-basis={s.basis}>
          <a href={discoveryHref(s.discovery.id)} className="pg-thread-link">
            {s.discovery.title}
          </a>
          <span id={`pg-t-${s.discovery.id}`} className="pg-thread-note">
            {s.claim.note}
            <span className="pg-basis"> {s.basis === 'fact' ? 'Documented' : 'Editorial association'}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
