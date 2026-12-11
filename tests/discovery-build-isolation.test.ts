/**
 * Assignment 06, PR A: discovery build isolation.
 *
 * Root cause of the intermittent deploy failure after PR #72 (run 48393598011, attempt 1):
 * tests/discovery-preview.test.ts and tests/discovery-records.test.ts both ran
 * scripts/discoveries/build.ts, which always wrote the same files under public/data, and
 * npm test runs test files concurrently in separate processes. writeFileSync truncates before it
 * writes, so one test could read the other's half-written (empty) file, or a file built for a
 * different date. The builder now takes --out-dir; every test gives it a fresh temporary directory.
 *
 * These tests prove that concurrent builds cannot interfere, that tests never touch the real
 * generated files, that the default output path is unchanged, and that no test can run the
 * builder against the shared default again.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFile, execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

const root = fileURLToPath(new URL('..', import.meta.url));
const BUILD = join(root, 'scripts/discoveries/build.ts');
// An absolute loader URL, so the build also runs from a working directory outside the repository.
const TSX = pathToFileURL(join(root, 'node_modules/tsx/dist/loader.mjs')).href;
const args = (day: string, extra: string[] = []) => ['--import', TSX, BUILD, '--strict', '--today', day, ...extra];
const execFileAsync = promisify(execFile);
const read = (dir: string) => [readFileSync(join(dir, 'discoveries.json'), 'utf8'), readFileSync(join(dir, 'preview/living.json'), 'utf8')];

// The real generated files: absent, or their exact bytes and modification time.
const REAL = ['public/data/discoveries.json', 'public/data/preview/living.json'];
const fingerprint = () =>
  REAL.map((f) => {
    const p = join(root, f);
    return existsSync(p) ? `${f} ${createHash('sha256').update(readFileSync(p)).digest('hex')} ${statSync(p).mtimeMs}` : `${f} absent`;
  });

const temp = (prefix: string) => mkdtempSync(join(tmpdir(), prefix));
// npm test passes its tsconfig to child processes as a relative path; outside the repository it
// must be absolute.
const outside = (cwd: string) => ({ cwd, stdio: 'pipe' as const, env: { ...process.env, TSX_TSCONFIG_PATH: join(root, 'tsconfig.app.json') } });

test('concurrent builds into separate directories never interfere, and never touch the real public/data files', async () => {
  const before = fingerprint();
  // Dates that produce different files, with two builds of the same date racing each other.
  const days = ['2026-12-08', '2026-12-11', '2027-01-01', '2026-12-08', '2026-12-11', '2027-01-01'];
  const dirs = days.map(() => temp('pp-discovery-isolation-'));
  const refDirs = [...new Set(days)].map(() => temp('pp-discovery-reference-'));
  try {
    // References, built one at a time.
    const reference = new Map<string, string[]>();
    [...new Set(days)].forEach((day, i) => {
      execFileSync(process.execPath, args(day, ['--out-dir', refDirs[i]]), { cwd: root, stdio: 'pipe' });
      reference.set(day, read(refDirs[i]));
    });
    assert.notEqual(reference.get('2026-12-08')![0], reference.get('2027-01-01')![0], 'the dates really produce different files');

    // Six builds at once, three rounds.
    for (let round = 0; round < 3; round++) {
      await Promise.all(days.map((day, i) => execFileAsync(process.execPath, args(day, ['--out-dir', dirs[i]]), { cwd: root })));
      days.forEach((day, i) => {
        const [pub, prev] = read(dirs[i]);
        assert.equal((JSON.parse(pub) as { asOf: string }).asOf, day, `round ${round}, build ${i}: its own date`);
        assert.deepEqual([pub, prev], reference.get(day), `round ${round}, build ${i}: identical to the sequential build for ${day}`);
      });
    }
  } finally {
    for (const d of [...dirs, ...refDirs]) rmSync(d, { recursive: true, force: true });
  }
  assert.deepEqual(fingerprint(), before, 'the real public/data files are untouched');
});

test('the default output is still public/data, with the same bytes --out-dir writes for the same inputs', () => {
  // A separate working directory that sees the real content, so the default path can be
  // exercised without writing the repository's own public/data.
  const cwd = temp('pp-discovery-default-');
  try {
    symlinkSync(join(root, 'content'), join(cwd, 'content'), 'dir');
    execFileSync(process.execPath, args('2026-12-08'), outside(cwd));
    const byDefault = read(join(cwd, 'public/data'));
    execFileSync(process.execPath, args('2026-12-08', ['--out-dir', 'elsewhere']), outside(cwd));
    assert.deepEqual(read(join(cwd, 'elsewhere')), byDefault);
    assert.deepEqual(readdirSync(join(cwd, 'public/data')).sort(), ['discoveries.json', 'preview']);
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
});

test('--out-dir without a directory is refused and writes nothing', () => {
  const cwd = temp('pp-discovery-refused-');
  try {
    symlinkSync(join(root, 'content'), join(cwd, 'content'), 'dir');
    for (const extra of [['--out-dir'], ['--out-dir', '--strict']]) {
      assert.throws(
        () => execFileSync(process.execPath, [...args('2026-12-08'), ...extra], outside(cwd)),
        (e: { status?: number; stdout?: Buffer }) => e.status === 1 && /--out-dir needs a directory/.test(String(e.stdout)),
      );
    }
    assert.equal(existsSync(join(cwd, 'public')), false);
    assert.equal(existsSync(join(cwd, '--strict')), false);
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
});

test('every test that runs the discovery build from the repository gives it its own --out-dir', () => {
  // A run from the repository root without --out-dir would write the real public/data files and
  // share them with every other test process. (Runs from a temporary working directory, above,
  // exercise the default path safely.)
  const dir = join(root, 'tests');
  const files = readdirSync(dir, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.test.ts'));
  const runs = files.flatMap((f) =>
    readFileSync(join(dir, f), 'utf8')
      .split('\n')
      .filter((line) => /execFile(Sync|Async)?\(/.test(line) && /cwd: root\b/.test(line) && /scripts\/discoveries\/build\.ts|\bBUILD\b|\bargs\(/.test(line))
      .map((line) => ({ f, line })),
  );
  assert.ok(runs.some((r) => r.f === 'discovery-preview.test.ts') && runs.some((r) => r.f === 'discovery-records.test.ts'), 'the known build tests are found');
  for (const { f, line } of runs) assert.match(line, /--out-dir/, `${f} runs the discovery build without --out-dir: ${line.trim()}`);
});
