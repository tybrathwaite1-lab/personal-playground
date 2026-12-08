import type { ReactNode } from 'react';
import { LICENSE_URLS } from '../../data/imageLicenses';
import { IMAGES, imageLabel, type EditorialImageMeta } from '../../data/images';
import { LISTENING_CARD, type IssueImage } from './issue';

/** Shared pieces of the Playground preview: photographs, their credits and the listening card. */

export const byId = (id: string): EditorialImageMeta | undefined => IMAGES.find((i) => i.id === id);
const BASE = `${import.meta.env.BASE_URL}images/editorial/`;

/**
 * A photograph from the registry, by explicit id only, in a fixed aspect box (no layout shift;
 * the ratio comes from the composition's CSS). The 1200 px file only where the slot is large;
 * `smallOnly` images use the 600 px file at most. On Home, credits are given per object
 * (Credits); a discovery captions its photograph directly (`caption`).
 */
export function Photo({ image, sizes, priority = false, className = '', caption }: { image: IssueImage; sizes: string; priority?: boolean; className?: string; caption?: ReactNode }) {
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
      {caption && <figcaption className="pg-credit pg-caption">{caption}</figcaption>}
    </figure>
  );
}

/** What the photograph shows, who took it and its licence: the same honest wording as the app. */
export function CreditText({ meta }: { meta: EditorialImageMeta }) {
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
export function Credits({ images, className = '' }: { images: IssueImage[]; className?: string }) {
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

/** Nujabes's record, as a designed object (a listening card), not a photograph. */
export function ListeningCard() {
  return (
    <div className="pg-card" aria-hidden>
      <span className="pg-card-side">{LISTENING_CARD.side}</span>
      <span className="pg-card-grooves" />
      <span className="pg-card-artist">{LISTENING_CARD.artist}</span>
      <span className="pg-card-with">{LISTENING_CARD.with}</span>
      <span className="pg-card-work">{LISTENING_CARD.work}</span>
      <span className="pg-card-note">{LISTENING_CARD.note}</span>
    </div>
  );
}
