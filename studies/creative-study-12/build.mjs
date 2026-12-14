// Creative Study 12, "The Living Playground": builds the private preview from one source.
//
//   node studies/creative-study-12/build.mjs <out-dir>   → <out-dir>/study-12.html
//
// The file is self-contained: the approved OFL fonts (src/styles/fonts) and approved editorial photos
// (public/images/editorial, credits from src/data/images.ts) are inlined. The sky is built from the validated
// content in content/, every star stamped with the date it becomes public, so the page itself decides what is
// visible on the visitor's date. Nothing here is part of the app build, its routes, its storage or its data.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CHECKED, STUDY_NODES, STUDY_EDGES, COLLECTIBLES, EDITIONS } from './src/study-graph.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, '..', '..');
const out = resolve(process.argv[2] ?? join(here, 'dist'));
const read = (p) => readFileSync(join(repo, p), 'utf8');
const json = (p) => JSON.parse(read(p));

// ── The sky, from validated content ──────────────────────────────────────────────────────────────────
const TYPE = { person: 'Person', artist: 'Artist', film: 'Film', game: 'Game', studio: 'Studio or label', hardware: 'Hardware', anime: 'Anime', manga: 'Manga', designer: 'Designer', brand: 'Brand', project: 'Project', website: 'Website' };
const label = (u) => (/wikipedia\.org/.test(u) ? 'Wikipedia' : new URL(u).hostname.replace(/^www\./, ''));
const nodes = new Map();
const raw = [];
for (const f of readdirSync(join(repo, 'content/discoveries')).filter((f) => f.endsWith('.json'))) {
  const d = json(`content/discoveries/${f}`);
  if (d.status !== 'published' || !d.publishDate) continue; // ready and draft records are not public on any date
  nodes.set(d.id, { id: d.id, title: d.title, kind: 'Discovery', subject: d.subject, year: d.year ?? '', summary: d.context, url: d.destination.url, urlLabel: d.destination.label, from: d.publishDate });
  for (const r of d.related ?? []) raw.push({ from: d.id, ...r });
}
for (const n of json('content/drop/nodes.json')) {
  nodes.set(n.id, { id: n.id, title: n.title, kind: TYPE[n.type] ?? n.type, year: n.year ?? '', summary: n.summary, url: n.url, urlLabel: n.url ? label(n.url) : '', from: '' });
  for (const r of n.related ?? []) raw.push({ from: n.id, ...r });
}
const editions = [];
for (const f of readdirSync(join(repo, 'content/drop/editions')).filter((f) => f.endsWith('.json')).sort()) {
  const e = json(`content/drop/editions/${f}`);
  if (e.status === 'draft') continue; // production's rule (src/utils/dropValidate.ts): not draft, and its date has come
  const key = String(e.issue).padStart(3, '0');
  editions.push({ issue: e.issue, key, slug: e.slug, title: e.title, theme: e.theme, intro: e.intro, featured: e.featured, from: e.publishDate, cover: EDITIONS[key]?.cover ?? null, line: EDITIONS[key]?.line ?? '',
    items: e.items.map((it) => ({ id: it.id, column: it.column, format: it.format, title: it.title, dek: it.dek, body: it.body, why: it.why ?? '', sources: it.sources ?? [] })) });
  for (const it of e.items) {
    const src = (it.sources ?? [])[0];
    nodes.set(it.id, { id: it.id, title: it.title, kind: `Weekly Drop No. ${String(e.issue).padStart(2, '0')}`, year: '', summary: it.dek, url: src?.url ?? '', urlLabel: src?.label ?? '', from: e.publishDate, home: { view: 'home', edition: e.slug, item: it.id } });
    for (const r of it.related ?? []) raw.push({ from: it.id, ...r });
  }
}
for (const n of STUDY_NODES) nodes.set(n.id, { url: '', urlLabel: '', from: '', ...n });
const edges = [];
const seen = new Set();
for (const r of [...raw, ...STUDY_EDGES]) {
  if (!nodes.has(r.from) || !nodes.has(r.to) || r.from === r.to) continue;
  if (!['fact', 'editorial'].includes(r.basis) || !r.note) throw new Error(`bad link ${r.from} → ${r.to}`);
  const k = [r.from, r.to].sort().join('>');
  if (seen.has(k)) continue;
  seen.add(k);
  edges.push({ a: r.from, b: r.to, rel: r.relation, note: r.note, basis: r.basis });
}
for (const e of STUDY_EDGES) if (!edges.some((x) => (x.a === e.from && x.b === e.to) || (x.a === e.to && x.b === e.from))) throw new Error(`study link ${e.from} → ${e.to} did not resolve`);
for (const id of Object.keys(COLLECTIBLES)) if (!nodes.has(id)) throw new Error(`collectible ${id} is not a node`);
const deg = new Map();
for (const e of edges) for (const id of [e.a, e.b]) deg.set(id, (deg.get(id) ?? 0) + 1);
const stars = [...nodes.values()].filter((n) => deg.has(n.id));

// Regions: communities by greedy modularity (deterministic), each named after its most connected star.
const adj = new Map(stars.map((n) => [n.id, new Set()]));
for (const e of edges) { adj.get(e.a).add(e.b); adj.get(e.b).add(e.a); }
const m2 = [...adj.values()].reduce((s, x) => s + x.size, 0);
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
const region = new Map();
const AURORA = ['#5FE3C0', '#7FA8FF', '#C39AFF', '#FF83B7', '#83E3F1', '#F4C632', '#9BE37A', '#FF9F6B', '#B8C4FF', '#E8A0FF', '#6FD3FF', '#FFC6E0', '#A7F0D8', '#D7B8FF'];
const parts = groups.map((g) => [...g].sort((x, y) => adj.get(y).size - adj.get(x).size || (x < y ? -1 : 1)))
  .sort((p, q) => q.length - p.length || (p[0] < q[0] ? -1 : 1))
  .map((ids, k) => { for (const id of ids) region.set(id, k); return { name: nodes.get(ids[0]).title, hub: ids[0], ids, colour: AURORA[k % AURORA.length] }; });

// A deterministic layout: regions placed on a loose spiral, stars force-directed within the whole sky.
let seed = 12;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const anchor = parts.map((p, k) => { const a = k * 2.399963, r = 0.1 + 0.42 * Math.sqrt(k / parts.length); return [0.5 + Math.cos(a) * r, 0.5 + Math.sin(a) * r * 0.78]; });
const pos = new Map(stars.map((n) => { const [ax, ay] = anchor[region.get(n.id)]; return [n.id, [ax + (rand() - 0.5) * 0.08, ay + (rand() - 0.5) * 0.08]]; }));
const ids = stars.map((n) => n.id);
for (let it = 0; it < 500; it++) {
  const t = 0.02 * (1 - it / 500) + 0.0008;
  const d = new Map(ids.map((id) => [id, [0, 0]]));
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) {
    const [x1, y1] = pos.get(ids[i]), [x2, y2] = pos.get(ids[j]);
    let dx = x1 - x2, dy = y1 - y2; const dist = Math.max(Math.hypot(dx, dy), 0.004); const f = 0.00034 / (dist * dist);
    dx /= dist; dy /= dist; d.get(ids[i])[0] += dx * f; d.get(ids[i])[1] += dy * f; d.get(ids[j])[0] -= dx * f; d.get(ids[j])[1] -= dy * f;
  }
  for (const e of edges) {
    const [x1, y1] = pos.get(e.a), [x2, y2] = pos.get(e.b); const dx = x1 - x2, dy = y1 - y2; const dist = Math.hypot(dx, dy) || 0.01; const f = (dist - 0.075) * 0.07;
    d.get(e.a)[0] -= dx / dist * f; d.get(e.a)[1] -= dy / dist * f; d.get(e.b)[0] += dx / dist * f; d.get(e.b)[1] += dy / dist * f;
  }
  for (const id of ids) { const [ax, ay] = anchor[region.get(id)]; const p = pos.get(id), v = d.get(id); v[0] += (ax - p[0]) * 0.012; v[1] += (ay - p[1]) * 0.012; const m = Math.hypot(v[0], v[1]) || 1; p[0] += v[0] / m * Math.min(m, t); p[1] += v[1] / m * Math.min(m, t); }
}
const xs = ids.map((id) => pos.get(id)[0]), ys = ids.map((id) => pos.get(id)[1]);
const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
const W = 1600, H = 1100;
for (const n of stars) { const [x, y] = pos.get(n.id); n.x = Math.round(80 + (W - 160) * (x - x0) / (x1 - x0 || 1)); n.y = Math.round(80 + (H - 160) * (y - y0) / (y1 - y0 || 1)); n.region = region.get(n.id); n.deg = deg.get(n.id); }

// ── Approved photos ─────────────────────────────────────────────────────────────────────────────────
const registry = read('src/data/images.ts');
const IMG = {};
for (const id of new Set(Object.values(COLLECTIBLES).flatMap((c) => c.images ?? []))) {
  const at = registry.indexOf(`id: '${id}'`);
  if (at < 0) throw new Error(`${id} is not in the approved image registry`);
  const block = registry.slice(at, registry.indexOf('\n  },', at));
  const field = (k) => (new RegExp(`\\b${k}: '((?:[^'\\\\]|\\\\.)*)'`).exec(block)?.[1] ?? '').replace(/\\'/g, "'");
  const b64 = (w) => `data:image/webp;base64,${readFileSync(join(repo, `public/images/editorial/${id}-${w}.webp`)).toString('base64')}`;
  IMG[id] = { depicts: field('depicts'), credit: field('credit'), license: field('license'), alt: field('alt'), source: field('sourceUrl'), s600: b64(600), s1200: b64(1200) };
}

const DATA = { checked: CHECKED, size: [W, H], nodes: Object.fromEntries(stars.map((n) => [n.id, n])), edges, regions: parts.map(({ name, hub, ids, colour }) => ({ name, hub, ids, colour })), collect: COLLECTIBLES, images: IMG, editions };

// ── CSS scoped per place ─────────────────────────────────────────────────────────────────────────────
const split = (s) => { const o = []; let depth = 0, cur = ''; for (const c of s) { if (c === '(' || c === '[') depth++; if (c === ')' || c === ']') depth--; if (c === ',' && !depth) { o.push(cur); cur = ''; } else cur += c; } o.push(cur); return o.map((x) => x.trim()).filter(Boolean); };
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
const css = [src('shell.css'), scope(src('home.css'), '#v-home'), scope(src('explore.css'), '#v-explore'), scope(src('glow.css'), '#v-explore'), scope(src('pulse.css'), '#v-pulse'), scope(src('sky.css'), '#v-sky'), src('layers.css')].join('\n');
const js = ['store.js', 'stir.js', 'collect.js', 'home.js', 'explore.js', 'pulse.js', 'sky.js', 'shoebox.js', 'shell.js'].map(src).join('\n');
const fonts = src('fonts.css').replace(/url\('\.\.\/\.\.\/(src\/styles\/fonts\/[a-z0-9/-]+\.woff2)'\)/g, (_, rel) => `url(data:font/woff2;base64,${readFileSync(join(repo, rel)).toString('base64')})`);
if (fonts.includes("url('../../")) throw new Error('a font reference was not inlined');

mkdirSync(out, { recursive: true });
const html = src('shell.html')
  .replace('/*FONTS*/', () => fonts)
  .replace('/*CSS*/', () => css)
  .replace('/*DATA*/', () => `window.PG=${JSON.stringify(DATA).replace(/</g, '\\u003c')};`)
  .replace('/*JS*/', () => js);
const file = join(out, 'study-12.html');
writeFileSync(file, html);
console.log(`${file}  ${(html.length / 1024).toFixed(0)} KB`);
console.log(`Sky: ${stars.length} stars (all dates), ${edges.length} threads (${edges.filter((e) => e.basis === 'fact').length} documented, ${edges.filter((e) => e.basis === 'editorial').length} editorial), ${parts.length} regions; ${editions.length} editions`);
