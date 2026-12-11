// Creative Study 07: builds self-contained copies of study.html for viewing outside the repo.
// The approved, self-hosted OFL fonts (src/styles/fonts) are inlined as data URIs, and the
// default view is set (a or b). Nothing here is part of the app build.
//
//   node studies/creative-study-07/build.mjs <out-dir>
//   → <out-dir>/explore-study-a.html, <out-dir>/explore-study-b.html
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(process.argv[2] ?? join(here, 'dist'));
const src = readFileSync(join(here, 'study.html'), 'utf8');

const inlined = src.replace(/url\('\.\.\/\.\.\/(src\/styles\/fonts\/[a-z0-9/-]+\.woff2)'\)/g, (_, rel) => {
  const data = readFileSync(join(here, '..', '..', rel)).toString('base64');
  return `url(data:font/woff2;base64,${data})`;
});
if (inlined.includes("url('../../")) throw new Error('a font reference was not inlined');

mkdirSync(out, { recursive: true });
for (const v of ['a', 'b']) {
  const html = inlined
    .replace('data-default="a"', `data-default="${v}"`)
    .replace('<title>Explore study</title>', `<title>Explore study ${v.toUpperCase()}</title>`);
  writeFileSync(join(out, `explore-study-${v}.html`), html);
  console.log(`${join(out, `explore-study-${v}.html`)}  ${(html.length / 1024).toFixed(0)} KB`);
}
