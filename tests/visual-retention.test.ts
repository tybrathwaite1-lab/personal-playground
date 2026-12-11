/**
 * Assignment 06 PR B: rolling retention for the visual-results archive (pure policy functions in
 * scripts/visual/publish/policy.mjs). The end-to-end behaviour is in visual-publish-e2e.test.ts.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  LIMITS,
  PRESERVED_ARCHIVE,
  checkOutputLimits,
  peeledTag,
  planRetention,
  possiblyHistorical,
  retentionOrder,
  type RetentionItem,
} from '../scripts/visual/publish/policy.mjs';

const LIM = { maxFolders: 40, maxResultFiles: 16000, maxResultBytes: 1024 * 1024 * 1024 };
const item = (i: number, patch: Partial<RetentionItem> = {}): RetentionItem => ({
  folder: `f${String(i).padStart(3, '0')}-${'a'.repeat(12)}`,
  publishedAt: new Date(Date.UTC(2026, 10, 1) + i * 3600_000).toISOString().replace(/\.\d{3}Z$/, 'Z'),
  runId: String(1000 + i),
  files: 127,
  bytes: 19_000_000,
  protected: false,
  ...patch,
});
const NO_OVERHEAD = { files: 0, bytes: 0 };

test('approved constants: output and import limits, and the exact preserved archive', () => {
  assert.equal(LIMITS.maxFolders, 40);
  assert.equal(LIMITS.maxImportFolders, 41);
  assert.equal(LIMITS.maxImportFolders, LIMITS.maxFolders + 1, 'import tolerates exactly the legacy one-folder overflow');
  assert.equal(LIMITS.maxResultFiles, 16000);
  assert.equal(LIMITS.maxResultBytes, 1073741824);
  // Existing per-file and per-artifact safeguards are unchanged.
  assert.equal(LIMITS.maxEntries, 400);
  assert.equal(LIMITS.maxFileBytes, 8 * 1024 * 1024);
  assert.equal(LIMITS.maxTotalBytes, 120 * 1024 * 1024);
  assert.equal(LIMITS.maxReportBytes, 2 * 1024 * 1024);
  assert.equal(LIMITS.maxZipBytes, 80 * 1024 * 1024);
  assert.deepEqual({ ...PRESERVED_ARCHIVE }, {
    ref: 'refs/tags/visual-results-archive/2026-12-11',
    commit: '104c17faea7c031680f46f26c65c87afb8a777e5',
    publishedThrough: '2026-12-09T02:57:09Z',
  });
  assert.ok(Object.isFrozen(PRESERVED_ARCHIVE));
});

test('folder-count retention: 41 → 40 (today\'s recovery) and 40 + a new folder → 40, never 41', () => {
  const recovery = planRetention([...Array.from({ length: 40 }, (_, i) => item(i)), item(99, { protected: true })], NO_OVERHEAD, LIM);
  assert.deepEqual(recovery.evict, [item(0).folder], 'the oldest is evicted');
  assert.equal(recovery.totals.folders, 40);
  const atLimit = planRetention([...Array.from({ length: 40 }, (_, i) => item(i)), item(50, { protected: true })], NO_OVERHEAD, LIM);
  assert.equal(atLimit.keep.length, 40);
  // Within every limit: nothing is evicted.
  assert.deepEqual(planRetention(Array.from({ length: 40 }, (_, i) => item(i)), NO_OVERHEAD, LIM).evict, []);
});

test('protected folders (default branch, publishing branch) are never evicted, even when oldest', () => {
  const items = [item(0, { protected: true }), ...Array.from({ length: 39 }, (_, i) => item(i + 1)), item(60, { protected: true })];
  const p = planRetention(items, NO_OVERHEAD, LIM);
  assert.deepEqual(p.evict, [item(1).folder]);
  assert.ok(p.keep.includes(item(0).folder) && p.keep.includes(item(60).folder));
});

test('file-count-driven retention: few folders, too many files → oldest evicted until within the file limit', () => {
  const items = Array.from({ length: 6 }, (_, i) => item(i, { files: 3000 }));
  const p = planRetention(items, { files: 1, bytes: 0 }, LIM);
  // 6 × 3000 + 1 = 18001 > 16000; one eviction → 15001.
  assert.deepEqual(p.evict, [item(0).folder]);
  assert.equal(p.totals.files, 15001);
  assert.equal(p.totals.folders, 5);
});

test('byte-driven retention: the folder cap does not bound bytes; oldest evicted until within the byte limit', () => {
  const big = 300 * 1024 * 1024;
  const items = Array.from({ length: 5 }, (_, i) => item(i, { bytes: big }));
  const p = planRetention(items, { files: 1, bytes: 5000 }, LIM);
  assert.deepEqual(p.evict, [item(0).folder, item(1).folder], '5 × 300 MiB → 3 × 300 MiB (900 MiB + README) ≤ 1 GiB');
  assert.ok(p.totals.bytes <= LIM.maxResultBytes);
});

test('protected folders alone over any limit fail closed', () => {
  assert.throws(() => planRetention([item(0, { protected: true, files: 16001 })], NO_OVERHEAD, LIM), /protected folders alone exceed .*16001 files > 16000/);
  assert.throws(() => planRetention([item(0, { protected: true, bytes: LIM.maxResultBytes }), item(1)], { files: 1, bytes: 1 }, LIM), /protected folders alone exceed .*bytes/);
  assert.throws(() => planRetention([item(0, { protected: true }), item(1, { protected: true })], NO_OVERHEAD, { ...LIM, maxFolders: 1 }), /protected folders alone exceed .*2 folders > 1/);
  assert.throws(() => planRetention([item(0), item(0)], NO_OVERHEAD, LIM), /duplicate folder/);
  assert.throws(() => planRetention([item(0, { bytes: -1 })], NO_OVERHEAD, LIM), /bad size/);
});

test('deterministic eviction order: publication instant, then numeric run id, then folder name; input order is irrelevant', () => {
  const t = '2026-12-01T00:00:00Z';
  const a = item(1, { publishedAt: t, runId: '10', folder: 'b-aaaaaaaaaaaa' });
  const b = item(2, { publishedAt: t, runId: '9', folder: 'z-aaaaaaaaaaaa' });
  const c = item(3, { publishedAt: t, runId: '10', folder: 'a-aaaaaaaaaaaa' });
  const d = item(4, { publishedAt: '2026-12-01T00:30:00+01:00', runId: '99' }); // 23:30Z the day before: oldest
  assert.deepEqual([a, b, c, d].sort(retentionOrder).map((x) => x.folder), [d.folder, b.folder, c.folder, a.folder]);
  const lim = { ...LIM, maxFolders: 2 };
  const once = planRetention([a, b, c, d], NO_OVERHEAD, lim);
  for (const order of [[d, c, b, a], [b, d, a, c], [c, a, d, b]]) assert.deepEqual(planRetention(order, NO_OVERHEAD, lim).evict, once.evict);
  assert.deepEqual(once.evict, [d.folder, b.folder]);
  assert.throws(() => retentionOrder(item(1, { publishedAt: 'yesterday' }), a), /unusable timestamp/);
});

test('invariant over random archives: output always within limits, evictions are the oldest unprotected, and minimal', () => {
  let seed = 42;
  const rnd = (n: number) => {
    seed = (seed * 1103515245 + 12345) >>> 0;
    return (seed >>> 8) % n;
  };
  const lim = { maxFolders: 12, maxResultFiles: 2000, maxResultBytes: 50_000 };
  for (let k = 0; k < 500; k++) {
    const n = 1 + rnd(30);
    const items = Array.from({ length: n }, (_, i) => item(i, { publishedAt: new Date(Date.UTC(2026, 0, 1) + rnd(1e6) * 1000).toISOString(), runId: String(rnd(1e6)), files: 1 + rnd(300), bytes: rnd(8000), protected: rnd(10) === 0 }));
    const overhead = { files: 1, bytes: rnd(500) };
    let p;
    try {
      p = planRetention(items, overhead, lim);
    } catch (e) {
      // Only when the protected folders alone are over a limit.
      const prot = items.filter((x) => x.protected);
      const t = { folders: prot.length, files: overhead.files + prot.reduce((a, x) => a + x.files, 0), bytes: overhead.bytes + prot.reduce((a, x) => a + x.bytes, 0) };
      assert.ok(t.folders > lim.maxFolders || t.files > lim.maxResultFiles || t.bytes > lim.maxResultBytes, String(e));
      continue;
    }
    const kept = items.filter((x) => p.keep.includes(x.folder));
    assert.ok(kept.length <= lim.maxFolders && overhead.files + kept.reduce((a, x) => a + x.files, 0) <= lim.maxResultFiles && overhead.bytes + kept.reduce((a, x) => a + x.bytes, 0) <= lim.maxResultBytes);
    assert.ok(items.filter((x) => x.protected).every((x) => p.keep.includes(x.folder)), 'protected kept');
    const order = items.filter((x) => !x.protected).sort(retentionOrder).map((x) => x.folder);
    assert.deepEqual(p.evict, order.slice(0, p.evict.length), 'oldest first');
    if (p.evict.length) {
      // Minimal: without the last eviction the output would still be over a limit.
      const back = [...kept, items.find((x) => x.folder === p.evict.at(-1))!];
      const over = back.length > lim.maxFolders || overhead.files + back.reduce((a, x) => a + x.files, 0) > lim.maxResultFiles || overhead.bytes + back.reduce((a, x) => a + x.bytes, 0) > lim.maxResultBytes;
      assert.ok(over, 'no unnecessary eviction');
    }
  }
});

test('checkOutputLimits names every exceeded limit', () => {
  checkOutputLimits({ folders: 40, files: 16000, bytes: 1073741824 }, LIM);
  assert.throws(() => checkOutputLimits({ folders: 41, files: 16001, bytes: 1073741825 }, LIM), /41 folders > 40, 16001 files > 16000, 1073741825 bytes > 1073741824\); nothing was pushed/);
});

test('peeledTag: an annotated tag peels to its commit; absent → null; lightweight, malformed or unexpected output is refused', () => {
  const ref = PRESERVED_ARCHIVE.ref;
  const tag = 'a'.repeat(40);
  const commit = PRESERVED_ARCHIVE.commit;
  assert.deepEqual(peeledTag(`${tag}\t${ref}\n${commit}\t${ref}^{}\n`, ref), { tag, commit });
  assert.equal(peeledTag('', ref), null);
  assert.throws(() => peeledTag(`${commit}\t${ref}\n`, ref), /not an annotated tag/);
  assert.throws(() => peeledTag(`${commit}\t${ref}^{}\n`, ref), /not an annotated tag/);
  assert.throws(() => peeledTag(`${tag}\t${ref}\n${tag}\t${ref}^{}\n`, ref), /not an annotated tag/);
  assert.throws(() => peeledTag(`${tag}\trefs/tags/other\n`, ref), /unexpected ls-remote output/);
  assert.throws(() => peeledTag(`nothex\t${ref}\n`, ref), /unexpected ls-remote output/);
  assert.throws(() => peeledTag(`${tag}\t${ref}\n${tag}\t${ref}\n`, ref), /unexpected ls-remote output/);
});

test('possiblyHistorical: by publication instant against the preserved snapshot, not by folder name', () => {
  const meta = (publishedAt: string) => ({ branch: 'main', folder: 'main-0123456789ab', sha: 'a'.repeat(40), runId: '1', publishedAt });
  assert.equal(possiblyHistorical(meta('2026-12-09T02:57:09Z')), true, 'the newest preserved folder');
  assert.equal(possiblyHistorical(meta('2026-11-18T19:29:53Z')), true);
  assert.equal(possiblyHistorical(meta('2026-12-09T02:57:10Z')), false, 'a later capture, even in the same folder, is routine');
  assert.equal(possiblyHistorical(meta('2026-12-09T03:57:09+01:00')), true, 'offsets are compared as instants');
  assert.equal(possiblyHistorical(meta('2026-12-11T18:00:00Z'), { ...PRESERVED_ARCHIVE, publishedThrough: '2026-12-31T00:00:00Z' }), true);
});
