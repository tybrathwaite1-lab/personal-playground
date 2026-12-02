/** Regenerates IMAGE_CREDITS.md from src/data/images.ts. Usage: npx tsx scripts/images/credits.ts */
import { writeFileSync } from 'node:fs';
import { IMAGES, imageLabel } from '../../src/data/images.ts';

import { LICENSE_URLS as LICENSE_URL } from '../../src/data/imageLicenses.ts';
const cell = (s: string) => s.replace(/\|/g, '\\|');
const row = (i: (typeof IMAGES)[number]) =>
  `| ${cell(i.alt)} | ${cell(i.credit)} | [${i.license}](${LICENSE_URL[i.license]}) | [Commons file page](${i.sourceUrl}) |`;

const subjectRow = (i: (typeof IMAGES)[number]) =>
  `| ${cell(imageLabel(i))} | ${cell(i.credit)} | [${i.license}](${LICENSE_URL[i.license]}) | [Commons file page](${i.sourceUrl})${i.basedOn ? `, cropped by a Commons contributor from [the original](${i.basedOn})` : ''} |`;

const subjects = IMAGES.filter((i) => i.kind === 'subject' || i.kind === 'contextual');
const venues = IMAGES.filter((i) => i.kind === 'venue');
const mood = IMAGES.filter((i) => i.kind === 'illustrative');

export const CREDITS = `# Image credits

Every photograph in Personal Playground is free-licensed and comes from **Wikimedia Commons**. Photos are downloaded and converted to WebP during the build (\`scripts/images/fetch.ts\`) and served from the app itself. This file is generated from \`src/data/images.ts\` by \`npx tsx scripts/images/credits.ts\`.

Changes made: resized to 600 and 1200 px wide (never enlarged), converted to WebP, and shown with a slight desaturation filter and a crop to the layout's aspect ratio in the app. These resized copies are adaptations: CC BY-SA photos and their copies remain under their original license (share-alike), and each caption names the photographer, links the licence and links the Commons file page.

## Subject and example photos

The person, work or place an entry is about (**"Photo: …"**), or an authentic example of its subject (**"Example: …"**). Each is shown only where an entry names it, never as a substitute for anything else. The caption says what and when the photo shows.

| Caption | Photographer | License | Source |
|---|---|---|---|
${subjects.map(subjectRow).join('\n')}

## Photos of actual local places

These are labelled in the app as **"Photo: <place>"** wherever they appear. Each place was identified from its Commons file page.

| Image | Photographer | License | Source |
|---|---|---|---|
${venues.map(row).join('\n')}

## Illustrative photos

Mood photos labelled **"Illustrative photo"** in the app. None of them claims to show a specific local venue.

| Image | Photographer | License | Source |
|---|---|---|---|
${mood.map(row).join('\n')}

## Adding an image

1. Find a candidate on Wikimedia Commons (or run the image scout: push to the \`image-scout\` branch with search terms in \`scripts/images/briefs.txt\`; contact sheets land on \`image-scout-results\`).
2. Check the license is CC0, public domain, CC BY or CC BY-SA (no NC/ND), and the photo doesn't mainly reproduce someone else's artwork.
3. Add an entry to \`src/data/images.ts\` with the original file URL, the Commons page, the credit, license, alt text and the subjects/tags it illustrates. Use \`kind: 'venue'\` and \`place\` only for a photo of that exact local place. A photo of the actual person, work or place an entry is about is \`kind: 'subject'\`, and an authentic example of its subject is \`kind: 'contextual'\`; both need \`depicts\` (what the photo shows, where and when), have no subjects or tags, and are used only through an entry's explicit \`image\`. Check the underlying rights too: artworks, murals or posters that dominate the frame.
4. Run \`npx tsx scripts/images/credits.ts\` to update this file. The next build fetches and converts the image.
`;

if (process.argv[1]?.endsWith('credits.ts')) {
  writeFileSync('IMAGE_CREDITS.md', CREDITS);
  console.log(`IMAGE_CREDITS.md: ${subjects.length} subject/example + ${venues.length} venue + ${mood.length} illustrative photos`);
}
