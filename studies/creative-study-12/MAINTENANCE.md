# Keeping the Living Playground fresh

A short guide for whoever looks after the preview week to week. Nothing here generates content at runtime: the page changes by date, and people change the content.

## What changes by itself

The page reads the visitor's date and decides three things.

- **Home.** It shows the newest Weekly Drop edition that isn't a draft and whose `publishDate` has arrived. This is production's rule in `src/utils/dropValidate.ts`. Scheduled editions take over on their date with no deploy, and the previous one moves to the shelf.
- **The sky.** Each star carries the date it becomes public: the edition date for Drop items, and `publishDate` for Discovery records. Stars and paths appear on that date. Positions are fixed at build time, so new stars land where they will always be and nothing else moves.
- **Pulse.** Listings with a `start` (and optional `end`) move from *Coming up* to *This weekend* to *Tonight*. They leave the board once their last day has passed. A strung-together evening disappears as soon as any of its stops has ended.

## Weekly: about 20 minutes

1. **Pulse.** Open `src/pulse.js`.
   - Delete listings that have ended.
   - Add new ones from primary or official sources, keeping the board at 12–18 listings.
   - Every listing needs `when`, `title`, `note`, `place` (an address or a venue name that maps search can find), `reach`, `energy`, `company`, `budget`, `cost`, `details` and at least one source.
   - Write `null` for any detail the source doesn't publish. The page then tells visitors to check before they go. Never guess a price or a time.
   - Update `CHECKED` in `src/study-graph.mjs` to the day you checked.
2. **Evenings.** Rework `PLANS` in `src/pulse.js` so each evening uses only listings that are still on the board. Don't claim distances or travel times that you haven't checked.
3. **Home.** Make sure the next edition in `content/drop/editions/` is `scheduled`, has a date, and passes `npm run validate`. Give it a cover hour in `EDITIONS` in `src/study-graph.mjs`: `panels` (sunset), `homepages` (after midnight), `capsule` (morning) or `shopfront` (grey afternoon). Add one line about what the block looks like that week.
4. **Rebuild and check:**

   ```
   node studies/creative-study-12/build.mjs <out>
   node studies/creative-study-12/verify.mjs <out>/study-12.html
   ```

   Use the date buttons in **Preview tools** to see the coming week before it arrives.

## Occasionally

- **New collectibles.** Add an entry to `COLLECTIBLES` and a face to `FACE` in `src/collect.js`. A face is a kicker, one line and one action. Use only approved images from `src/data/images.ts`. Original drawings are fine; say they are illustrations.
- **New links in the sky.** Add them to `STUDY_EDGES`. Use `fact` only when a source says so. Editorial links start "Our pairing" and are drawn dashed.
- **Facts.** Collectible facts and sources live next to their node in `STUDY_NODES`. Re-check them when you touch them.

## Rules that keep it honest

- Don't add any runtime AI, scraping or remote fetching. Everything is in the built file.
- Don't add counters, streaks, badges or progress bars. Gold paths are the only record of where someone has been.
- Visitor history stays in this browser, under its own key (`pp-preview-living:v1`). It never touches Sync or Playground's own storage.
