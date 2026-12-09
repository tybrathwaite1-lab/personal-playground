// Creative Study 08: writes a self-contained copy of study.html with the approved, self-hosted
// OFL fonts (src/styles/fonts) inlined, for the owner's private preview. Not part of the app build.
//
//   node studies/creative-study-08/build.mjs <out-dir>   → <out-dir>/explore-exhibition.html
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(process.argv[2] ?? join(here, 'dist'));
const html = readFileSync(join(here, 'study.html'), 'utf8').replace(/url\('\.\.\/\.\.\/(src\/styles\/fonts\/[a-z0-9/-]+\.woff2)'\)/g, (_, rel) =>
  `url(data:font/woff2;base64,${readFileSync(join(here, '..', '..', rel)).toString('base64')})`);
if (html.includes("url('../../")) throw new Error('a font reference was not inlined');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'explore-exhibition.html'), html);
console.log(`${join(out, 'explore-exhibition.html')}  ${(html.length / 1024).toFixed(0)} KB`);
