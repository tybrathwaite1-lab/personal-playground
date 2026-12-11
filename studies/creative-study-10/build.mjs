// Creative Study 10, "One world, two ways to wander": builds the two private previews from one source.
//
//   node studies/creative-study-10/build.mjs <out-dir>   → <out-dir>/study-10-a.html, <out-dir>/study-10-b.html
//
// Both files are self-contained: the approved OFL fonts (src/styles/fonts) and the approved editorial photos
// (public/images/editorial, credits from src/data/images.ts) are inlined. The Constellation is built here from
// the validated content in content/ as of STUDY_DATE, plus the study's own additions (src/study-graph.mjs).
// Nothing here is part of the app build, its routes or its data. A and B differ only in the variant flag.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { STUDY_DATE, STUDY_NODES, STUDY_EDGES, DROP } from './src/study-graph.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, '..', '..');
const out = resolve(process.argv[2] ?? join(here, 'dist'));
const read = (p) => readFileSync(join(repo, p), 'utf8');
const json = (p) => JSON.parse(read(p));

// ── The Constellation, from validated content ────────────────────────────────────────────────────────
const TYPE = { person: 'Person', artist: 'Artist', film: 'Film', game: 'Game', studio: 'Studio or label', hardware: 'Hardware', anime: 'Anime', manga: 'Manga', designer: 'Designer', brand: 'Brand', project: 'Project', website: 'Website' };
const label = (u) => (/wikipedia\.org/.test(u) ? 'Wikipedia' : new URL(u).hostname.replace(/^www\./, ''));
/** @type {Map<string, any>} */
const nodes = new Map();
const raw = [];
for (const f of readdirSync(join(repo, 'content/discoveries')).filter((f) => f.endsWith('.json'))) {
  const d = json(`content/discoveries/${f}`);
  if (d.status !== 'published' || !(d.publishDate <= STUDY_DATE)) continue; // only what is public on the study date
  nodes.set(d.id, { id: d.id, title: d.title, kind: 'Discovery', subject: d.subject, year: d.year ?? '', summary: d.context, url: d.destination.url, urlLabel: d.destination.label });
  for (const r of d.related ?? []) raw.push({ from: d.id, ...r });
}
for (const n of json('content/drop/nodes.json')) {
  nodes.set(n.id, { id: n.id, title: n.title, kind: TYPE[n.type] ?? n.type, year: n.year ?? '', summary: n.summary, url: n.url, urlLabel: n.url ? label(n.url) : '' });
  for (const r of n.related ?? []) raw.push({ from: n.id, ...r });
}
for (const f of readdirSync(join(repo, 'content/drop/editions')).filter((f) => f.endsWith('.json')).sort()) {
  const e = json(`content/drop/editions/${f}`);
  if (e.status === 'draft' || !(e.publishDate <= STUDY_DATE)) continue; // production's rule (src/utils/dropValidate.ts)
  for (const it of e.items) {
    const src = (it.sources ?? [])[0];
    nodes.set(it.id, { id: it.id, title: it.title, kind: `Weekly Drop No. ${String(e.issue).padStart(2, '0')}, ${e.title}`, year: it.year ?? '', summary: it.dek, url: src?.url ?? '', urlLabel: src?.label ?? '' });
    for (const r of it.related ?? []) raw.push({ from: it.id, ...r });
  }
}
for (const n of STUDY_NODES) nodes.set(n.id, { ...n, url: '', urlLabel: '' });
for (const f of DROP.features) {
  const n = nodes.get(f.id);
  if (!n) throw new Error(`Drop feature ${f.id} is not validated, published content`);
  n.home = { view: 'home', feature: f.id };
}
const edges = [];
const seen = new Set();
for (const r of [...raw, ...STUDY_EDGES]) {
  if (!nodes.has(r.from) || !nodes.has(r.to) || r.from === r.to) continue; // a link to something not published on the study date is left out
  if (!['fact', 'editorial'].includes(r.basis) || !r.note) throw new Error(`bad link ${r.from} → ${r.to}`);
  const k = `${r.from}>${r.to}`;
  if (seen.has(k)) continue;
  seen.add(k);
  edges.push({ a: r.from, b: r.to, rel: r.relation, note: r.note, basis: r.basis });
}
for (const e of STUDY_EDGES) if (!edges.some((x) => x.a === e.from && x.b === e.to)) throw new Error(`study link ${e.from} → ${e.to} did not resolve`);
// Only connected items are stars; a lone record is still enjoyed where it lives.
const deg = new Map();
for (const e of edges) for (const id of [e.a, e.b]) deg.set(id, (deg.get(id) ?? 0) + 1);
const stars = [...nodes.values()].filter((n) => deg.has(n.id));

// Parts of the sky for B's free wandering: communities by greedy modularity (deterministic), each named
// after its most connected star. Most of the sky is one connected web, so components would be one part.
const adj = new Map(stars.map((n) => [n.id, new Set()]));
for (const e of edges) { adj.get(e.a).add(e.b); adj.get(e.b).add(e.a); }
const m2 = 2 * [...adj.values()].reduce((s, x) => s + x.size, 0) / 2;
let groups = stars.map((n) => new Set([n.id]));
const links = (g, h) => { let k = 0; for (const x of g) for (const y of adj.get(x)) if (h.has(y)) k++; return k; };
const dsum = (g) => [...g].reduce((s, x) => s + adj.get(x).size, 0);
for (;;) {
  let best = null;
  for (let i = 0; i < groups.length; i++) for (let j = i + 1; j < groups.length; j++) {
    const l = links(groups[i], groups[j]); if (!l) continue;
    const dq = 2 * (l / m2 - (dsum(groups[i]) * dsum(groups[j])) / (m2 * m2));
    if (dq > 1e-9 && (!best || dq > best.dq + 1e-12)) best = { i, j, dq };
  }
  if (!best) break;
  groups[best.i] = new Set([...groups[best.i], ...groups[best.j]]); groups.splice(best.j, 1);
}
const comp = new Map();
const parts = groups.map((g) => [...g].sort((x, y) => adj.get(y).size - adj.get(x).size || (x < y ? -1 : 1)))
  .sort((p, q) => q.length - p.length || (p[0] < q[0] ? -1 : 1))
  .map((ids, k) => { for (const id of ids) comp.set(id, k); return { name: `Around ${nodes.get(ids[0]).title}`, ids }; });

// A deterministic sky layout (force-directed, seeded), only for B's free-wandering view.
let seed = 7;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const pos = new Map(stars.map((n) => [n.id, [rand(), rand()]]));
const ids = stars.map((n) => n.id);
for (let it = 0; it < 400; it++) {
  const t = 0.06 * (1 - it / 400) + 0.002;
  const d = new Map(ids.map((id) => [id, [0, 0]]));
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) {
    const [x1, y1] = pos.get(ids[i]), [x2, y2] = pos.get(ids[j]);
    let dx = x1 - x2, dy = y1 - y2; const dist = Math.max(Math.hypot(dx, dy), 0.01); const f = 0.0016 / (dist * dist);
    dx /= dist; dy /= dist; d.get(ids[i])[0] += dx * f; d.get(ids[i])[1] += dy * f; d.get(ids[j])[0] -= dx * f; d.get(ids[j])[1] -= dy * f;
  }
  for (const e of edges) {
    const [x1, y1] = pos.get(e.a), [x2, y2] = pos.get(e.b); const dx = x1 - x2, dy = y1 - y2; const dist = Math.hypot(dx, dy) || 0.01; const f = dist * dist / 0.012;
    d.get(e.a)[0] -= dx / dist * f * 0.01; d.get(e.a)[1] -= dy / dist * f * 0.01; d.get(e.b)[0] += dx / dist * f * 0.01; d.get(e.b)[1] += dy / dist * f * 0.01;
  }
  for (const id of ids) { const p = pos.get(id), v = d.get(id), m = Math.hypot(v[0], v[1]) || 1; p[0] += v[0] / m * Math.min(m, t) + (0.5 - p[0]) * 0.004; p[1] += v[1] / m * Math.min(m, t) + (0.5 - p[1]) * 0.004; }
}
const xs = ids.map((id) => pos.get(id)[0]), ys = ids.map((id) => pos.get(id)[1]);
const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
for (const n of stars) { const [x, y] = pos.get(n.id); n.sky = [+(0.04 + 0.92 * (x - x0) / (x1 - x0 || 1)).toFixed(4), +(0.06 + 0.88 * (y - y0) / (y1 - y0 || 1)).toFixed(4)]; n.part = comp.get(n.id); }

// ── Approved photos: credits and licences from the production registry, files from public/ ─────────────
const registry = read('src/data/images.ts');
const IMG = {};
for (const id of new Set(DROP.features.map((f) => f.image))) {
  const at = registry.indexOf(`id: '${id}'`);
  if (at < 0) throw new Error(`${id} is not in the approved image registry`);
  const block = registry.slice(at, registry.indexOf('\n  },', at));
  const field = (k) => (new RegExp(`\\b${k}: '((?:[^'\\\\]|\\\\.)*)'`).exec(block)?.[1] ?? '').replace(/\\'/g, "'");
  const b64 = (w) => `data:image/webp;base64,${readFileSync(join(repo, `public/images/editorial/${id}-${w}.webp`)).toString('base64')}`;
  IMG[id] = { kind: field('kind'), depicts: field('depicts'), credit: field('credit'), license: field('license'), alt: field('alt'), source: field('sourceUrl'), focus: field('focus') || '50% 50%', s600: b64(600), s1200: b64(1200) };
}

const DATA = { date: STUDY_DATE, drop: DROP, nodes: Object.fromEntries(stars.map((n) => [n.id, n]).concat(DROP.features.map((f) => [f.id, nodes.get(f.id)]))), edges, parts: parts.map((p) => ({ name: p.name, ids: p.ids })), images: IMG };

// ── CSS: each pillar's styles scoped to its own view ─────────────────────────────────────────────────
const split = (s) => { const out = []; let depth = 0, cur = ''; for (const c of s) { if (c === '(' || c === '[') depth++; if (c === ')' || c === ']') depth--; if (c === ',' && !depth) { out.push(cur); cur = ''; } else cur += c; } out.push(cur); return out.map((x) => x.trim()).filter(Boolean); };
function scope(css, S) {
  let res = '', i = 0;
  const skip = /(?:\s|\/\*[\s\S]*?\*\/)*/y;
  while (true) {
    skip.lastIndex = i; skip.exec(css); i = skip.lastIndex;
    if (i >= css.length) break;
    const open = css.indexOf('{', i); const head = css.slice(i, open).trim();
    let depth = 1, j = open + 1; while (depth) { if (css[j] === '{') depth++; else if (css[j] === '}') depth--; j++; }
    const body = css.slice(open + 1, j - 1);
    if (/^@(media|supports)/.test(head)) res += `${head}{${scope(body, S)}}\n`;
    else if (head.startsWith('@')) res += `${head}{${body}}\n`;
    else res += `${split(head).map((s) => (s === 'S' ? S : s.startsWith('body.') ? s : `${S} ${s}`)).join(',')}{${body}}\n`;
    i = j;
  }
  return res;
}
const src = (f) => readFileSync(join(here, 'src', f), 'utf8');
const css = [src('shell.css'), scope(src('home.css'), '#v-home'), scope(src('explore.css'), '#v-explore'), scope(src('pulse.css'), '#v-pulse'), scope(src('constellation.css'), '.sky-view')].join('\n');
const js = [src('home.js'), src('explore.js'), src('pulse.js'), src('shell.js')].join('\n');
const fonts = src('fonts.css').replace(/url\('\.\.\/\.\.\/(src\/styles\/fonts\/[a-z0-9/-]+\.woff2)'\)/g, (_, rel) => `url(data:font/woff2;base64,${readFileSync(join(repo, rel)).toString('base64')})`);
if (fonts.includes("url('../../")) throw new Error('a font reference was not inlined');

mkdirSync(out, { recursive: true });
for (const v of ['A', 'B']) {
  const html = src('shell.html')
    .replace('/*FONTS*/', () => fonts)
    .replace('/*CSS*/', () => css)
    .replace('/*DATA*/', () => `window.STUDY=${JSON.stringify({ ...DATA, variant: v }).replace(/</g, '\\u003c')};`)
    .replace('/*JS*/', () => js)
    .replaceAll('{{VARIANT}}', v)
    .replaceAll('{{VARIANT_NAME}}', v === 'A' ? 'Organic discovery' : 'Intentional wandering');
  const file = join(out, `study-10-${v.toLowerCase()}.html`);
  writeFileSync(file, html);
  console.log(`${file}  ${(html.length / 1024).toFixed(0)} KB`);
}
console.log(`Constellation: ${stars.length} stars, ${edges.length} threads (${edges.filter((e) => e.basis === 'fact').length} documented, ${edges.filter((e) => e.basis === 'editorial').length} editorial), ${parts.length} parts of the sky`);
