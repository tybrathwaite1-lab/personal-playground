/**
 * Standalone discoveries for the Playground preview (Assignment 04, PR A): one read of the
 * public discoveries.json, the file the build already writes with only published records
 * (scripts/discoveries/build.ts). It is the preview's only network read besides the Weekly
 * Drop's own file (through useDrop), and it is read-only: nothing is stored, sent or tracked.
 * The records are checked again on arrival (parsePublicDiscoveries); if the file is missing or
 * malformed, the preview carries on with the Weekly Drop world alone.
 */
import { useEffect, useMemo, useState } from 'react';
import { parsePublicDiscoveries, type DiscoveryRecord } from './world';

/** The public standalone file, relative to the app's base. */
export const PUBLIC_FILE = 'data/discoveries.json';

export type PublicDiscoveries = { state: 'loading' } | { state: 'ready'; records: readonly DiscoveryRecord[] } | { state: 'unavailable' };

/** The published standalone records as of `today` (New York), loaded once per visit to the preview. */
export function usePublicDiscoveries(today: string): PublicDiscoveries {
  const [raw, setRaw] = useState<{ state: 'loading' } | { state: 'loaded'; json: unknown } | { state: 'unavailable' }>({ state: 'loading' });
  useEffect(() => {
    let live = true;
    fetch(`${import.meta.env.BASE_URL}${PUBLIC_FILE}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((json: unknown) => live && setRaw({ state: 'loaded', json }))
      .catch(() => live && setRaw({ state: 'unavailable' }));
    return () => {
      live = false;
    };
  }, []);
  return useMemo<PublicDiscoveries>(() => {
    if (raw.state !== 'loaded') return raw;
    const records = parsePublicDiscoveries(raw.json, today);
    return records ? { state: 'ready', records } : { state: 'unavailable' };
  }, [raw, today]);
}
