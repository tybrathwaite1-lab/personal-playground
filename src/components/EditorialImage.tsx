import { useState, type ReactNode } from 'react';
import { LICENSE_URLS } from '../data/imageLicenses';
import { imageFor, imageLabel, type EditorialImageMeta } from '../data/images';

/**
 * Editorial photograph with a fixed aspect ratio (no layout shift), lazy loading,
 * responsive WebP sources, honest captions (what the photo shows: the subject itself, an
 * example of it, a local venue, or an illustrative mood photo) and a typographic fallback when
 * an image is missing or fails to load. With `hideWhenMissing` (an image an entry names
 * explicitly), nothing is shown instead: no placeholder and no substitute photo.
 */
export function EditorialImage({
  subject,
  fallbackTags = [],
  ratio = '3/2',
  className = '',
  caption = true,
  priority = false,
  fallback,
  hideWhenMissing = false,
}: {
  subject: string;
  fallbackTags?: string[];
  ratio?: '3/2' | '4/5' | '16/9' | '1/1' | '21/9';
  className?: string;
  caption?: boolean;
  priority?: boolean;
  /** Shown instead of the default placeholder when there is no image or it fails to load. */
  fallback?: ReactNode;
  /** Show nothing (no placeholder, no tag-matched substitute) if the image is missing or fails to load. */
  hideWhenMissing?: boolean;
}) {
  const meta = imageFor(subject, hideWhenMissing ? [] : fallbackTags);
  const [failed, setFailed] = useState(false);
  const base = `${import.meta.env.BASE_URL}images/editorial/`;

  if ((!meta || failed) && hideWhenMissing) return null;
  if (!meta || failed) return fallback ? <figure className={className}>{fallback}</figure> : <Fallback ratio={ratio} className={className} label={subject} />;

  return (
    <figure className={className}>
      <div className="relative overflow-hidden border border-line bg-ink2" style={{ aspectRatio: ratio.replace('/', ' / ') }}>
        <img
          src={`${base}${meta.id}-1200.webp`}
          srcSet={`${base}${meta.id}-600.webp 600w, ${base}${meta.id}-1200.webp 1200w`}
          sizes="(min-width: 1024px) 40vw, 100vw"
          alt={meta.alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover [filter:saturate(0.82)_contrast(1.04)]"
          style={{ objectPosition: meta.focus ?? 'center' }}
        />
        {!caption && (
          <span className="pointer-events-none absolute bottom-0 right-0 max-w-full truncate bg-ink/75 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-paper/80">
            {meta.kind === 'venue' && meta.place ? `${meta.place} · ` : meta.depicts && (meta.kind === 'subject' || meta.kind === 'contextual') ? `${meta.depicts} · ` : ''}
            {meta.credit} · {meta.license}
          </span>
        )}
      </div>
      {caption && <Credit meta={meta} />}
    </figure>
  );
}

export function Credit({ meta }: { meta: EditorialImageMeta }) {
  return (
    <figcaption className="mt-1.5 flex flex-wrap gap-x-2 font-mono text-[10px] uppercase tracking-wider text-muted">
      <span>{imageLabel(meta)}</span>
      <span aria-hidden>·</span>
      <span>
        <a href={meta.sourceUrl} target="_blank" rel="noreferrer" className="hover:text-paper">
          {meta.credit}
        </a>{' '}
        /{' '}
        <a href={LICENSE_URLS[meta.license]} target="_blank" rel="noreferrer" className="hover:text-fg">
          {meta.license}
        </a>{' '}
        / Wikimedia Commons
      </span>
    </figcaption>
  );
}

function Fallback({ ratio, className, label }: { ratio: string; className: string; label: string }) {
  return (
    <div
      className={`stripe relative flex items-end overflow-hidden border border-line bg-ink2 p-3 ${className}`}
      style={{ aspectRatio: ratio.replace('/', ' / ') }}
      role="presentation"
    >
      <span className="font-jp text-xs tracking-[0.4em] text-muted" lang="ja" aria-hidden>
        遊び場
      </span>
      <span className="sr-only">{label}</span>
    </div>
  );
}
