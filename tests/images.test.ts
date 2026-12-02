import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { IMAGES, imageFor, imageLabel } from '../src/data/images.ts';
import { LICENSE_URLS, PERMITTED_IMAGE_LICENSES } from '../src/data/imageLicenses.ts';
import { CREDITS } from '../scripts/images/credits.ts';

test('image registry: unique ids, free licenses, Commons sources, honest venue labels', () => {
  const ids = new Set<string>();
  for (const i of IMAGES) {
    assert.ok(!ids.has(i.id), `duplicate ${i.id}`);
    ids.add(i.id);
    assert.match(i.download, /^https:\/\/upload\.wikimedia\.org\//, `${i.id} download`);
    assert.match(i.sourceUrl, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/, `${i.id} source`);
    assert.ok(i.alt.length > 15 && i.credit.length > 1, `${i.id} needs alt text and credit`);
    if (i.kind === 'venue') assert.ok(i.place, `${i.id}: venue photos must name the place`);
    assert.ok(['subject', 'contextual', 'venue', 'illustrative'].includes(i.kind), `${i.id}: unknown kind ${i.kind}`);
    if (i.basedOn !== undefined) assert.match(i.basedOn, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/, `${i.id} basedOn`);
  }
});

test('venue photos are never used as a generic stand-in', () => {
  for (const v of IMAGES.filter((i) => i.kind === 'venue')) {
    const viaTags = imageFor('some-unrelated-subject', v.tags);
    assert.notEqual(viaTags?.id, v.id, `${v.id} matched by tag`);
  }
});

test('IMAGE_CREDITS.md is up to date with the registry', () => {
  assert.equal(readFileSync('IMAGE_CREDITS.md', 'utf8'), CREDITS, 'run: npx tsx scripts/images/credits.ts');
});

// ─── Visual Discovery I: subject and contextual imagery ─────────────────────────────
const SUBJECTISH = IMAGES.filter((i) => i.kind === 'subject' || i.kind === 'contextual');

test('subject and contextual photos say what they show and are never matched implicitly', () => {
  assert.ok(SUBJECTISH.length > 0);
  for (const i of SUBJECTISH) {
    assert.ok(i.depicts && i.depicts.length > 20, `${i.id} needs depicts`);
    assert.equal(i.place, undefined, `${i.id}: not a venue`);
    assert.deepEqual(i.subjects, [], `${i.id}: explicit use only (no subjects)`);
    assert.deepEqual(i.tags, [], `${i.id}: explicit use only (no tags)`);
  }
  // No generic tag can bring one up, whatever words it shares with the photo or the entry.
  const words = ['madlib', 'jazz', 'producers', 'sampling', 'vinyl', 'arcade', 'game centers', 'japan', 'tokyo', 'nakagin', 'architecture', 'metabolism', 'capsule', 'music', 'retro'];
  for (const w of words) {
    const m = imageFor('some-unrelated-subject', [w]);
    assert.ok(!m || m.kind === 'illustrative', `tag "${w}" matched ${m?.id} (${m?.kind})`);
  }
  // Drop item and discovery ids don't match them either: only an explicit image id does.
  for (const id of ['madlib-shades-of-blue', 'japanese-game-centers', 'nakagin-capsule-tower', 'jazz-kissa']) assert.ok(!SUBJECTISH.includes(imageFor(id)!), id);
  for (const i of SUBJECTISH) assert.equal(imageFor(i.id)?.id, i.id);
});

test('captions: subject, example, venue and illustrative wording', () => {
  assert.equal(imageLabel({ kind: 'subject', depicts: 'X at Y, 2014' }), 'Photo: X at Y, 2014');
  assert.equal(imageLabel({ kind: 'contextual', depicts: 'An arcade in Tokyo, 2024' }), 'Example: An arcade in Tokyo, 2024');
  // Existing behaviour, unchanged.
  for (const v of IMAGES.filter((i) => i.kind === 'venue')) assert.equal(imageLabel(v), `Photo: ${v.place}`);
  for (const m of IMAGES.filter((i) => i.kind === 'illustrative')) assert.equal(imageLabel(m), 'Illustrative photo');
  // Missing description never invents one.
  assert.equal(imageLabel({ kind: 'subject' }), 'Illustrative photo');
  // Every licence links to its deed.
  for (const l of PERMITTED_IMAGE_LICENSES) assert.match(LICENSE_URLS[l], /^https:\/\//, l);
});

test('the integrated Visual Discovery I images, exactly as verified (2026-12-02)', () => {
  const get = (id: string) => IMAGES.find((i) => i.id === id)!;
  const madlib = get('img-madlib-echoplex-2014');
  assert.deepEqual([madlib.kind, madlib.credit, madlib.license, madlib.sourceUrl, madlib.basedOn], ['subject', 'Carl Pocket', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:MadlibMarch2014Echo_(cropped).jpg', 'https://commons.wikimedia.org/wiki/File:MadlibMarch2014Echo.jpg']);
  assert.equal(madlib.download, 'https://upload.wikimedia.org/wikipedia/commons/b/bd/MadlibMarch2014Echo_%28cropped%29.jpg');
  assert.match(madlib.depicts!, /2014/);
  assert.doesNotMatch(madlib.depicts!, /2003|Shades of Blue|Blue Note|recording/i, 'a 2014 concert photo, not the 2003 album sessions');
  const mikado = get('img-mikado-takadanobaba-2024');
  assert.deepEqual([mikado.kind, mikado.credit, mikado.license, mikado.sourceUrl], ['contextual', 'Asanagi', 'CC0', 'https://commons.wikimedia.org/wiki/File:Takadanobaba_Game_Center_Mikado_front_2024-09-05.jpg']);
  assert.equal(mikado.download, 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Takadanobaba_Game_Center_Mikado_front_2024-09-05.jpg');
  assert.match(mikado.depicts!, /Game Center Mikado/);
  const nakagin = get('img-nakagin-tower-2018');
  assert.deepEqual([nakagin.kind, nakagin.credit, nakagin.license, nakagin.sourceUrl, nakagin.basedOn], ['subject', 'Kakidai', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:2018_Nakagin_Capsule_Tower_02_cropped.jpg', 'https://commons.wikimedia.org/wiki/File:2018_Nakagin_Capsule_Tower_02.jpg']);
  assert.equal(nakagin.download, 'https://upload.wikimedia.org/wikipedia/commons/b/bc/2018_Nakagin_Capsule_Tower_02_cropped.jpg');
  assert.match(nakagin.depicts!, /2018/);
  assert.match(nakagin.depicts!, /dismantled in 2022/, 'historical: the tower no longer stands');
  // Omitted after verification (a dominant facade mural): Chigusa is not registered.
  assert.ok(!IMAGES.some((i) => /%E3%81%A1%E3%81%90%E3%81%95|ちぐさ|chigusa/i.test(i.sourceUrl + i.download + i.id)), 'Chigusa omitted');
  assert.equal(SUBJECTISH.length, 3, 'no other subject or contextual photo was added');
});

test('no automatic expansion: only the approved entries name an image', () => {
  const items = readdirSync('content/drop/editions').flatMap((f) => JSON.parse(readFileSync(`content/drop/editions/${f}`, 'utf8')).items as { id: string; image?: string }[]);
  assert.deepEqual(items.filter((i) => i.image).map((i) => [i.id, i.image]), [['madlib-shades-of-blue', 'img-madlib-echoplex-2014']]);
  const records = readdirSync('content/discoveries').filter((f) => f.endsWith('.json')).map((f) => JSON.parse(readFileSync(`content/discoveries/${f}`, 'utf8')) as { id: string; status: string; image?: string });
  assert.deepEqual(records.filter((r) => r.image).map((r) => [r.id, r.image]).sort(), [['japanese-game-centers', 'img-mikado-takadanobaba-2024'], ['nakagin-capsule-tower', 'img-nakagin-tower-2018']]);
  // Publication status is untouched: still ten ready and one draft.
  assert.deepEqual(records.map((r) => r.status).sort(), [...Array(10).fill('ready'), 'draft'].sort());
});
