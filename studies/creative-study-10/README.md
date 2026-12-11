# Creative Study 10 — One world, two ways to wander

Two private, integrated prototypes of Playground for owner evaluation (Assignment 07). Home, Explore and Pulse sit in one world, and the Constellation runs between them. **Version A** and **version B** are identical except for one variable: how you can reach the Constellation.

This is a creative study, not production integration:
- **Isolated.** Built from `main` at `3687717`, outside the app build, routes, navigation, data and Sync.
- **Unmerged by direction.** Studies 08 and 09 (PRs #71 and #73) are untouched; their code is copied here, as Study 08 copied Study 07's.
- **Stores nothing.** The pages keep no data and track nothing.

| File | Purpose |
|---|---|
| `build.mjs` | Builds both previews from one source: `study-10-a.html` and `study-10-b.html`, self-contained (fonts and photos inlined). It also builds the Constellation from `content/`. |
| `src/` | The shell and Home (new), Explore (Study 08) and Pulse (Study 09) with their integration points marked, the Constellation's styles and `study-graph.mjs` (the study's drop, pillar nodes and authored links). |
| `verify.mjs` | 198 checks across both versions at 360, 390, 768 and 1280 px, plus evidence captures. Uses the Playwright already in the repo. |
| `evidence/` | Captures at 390 and 1280 px. |

```sh
node studies/creative-study-10/build.mjs /tmp/s10 && node studies/creative-study-10/verify.mjs /tmp/s10
```

## The A/B variable

| | A — Organic discovery | B — Intentional wandering |
|---|---|---|
| Threads on items (“✦ A thread from here”) | Yes | Yes, identical |
| The thread view (a star, its paths, your path, back to where you were) | Yes | Yes, identical |
| A direct entrance | None. `#wander` falls back to Home. | “✦ Wander the constellation”: at the end of Home, at Explore's exit wall, in Pulse's closing band and at the end of the desktop rail. Never a tab. |
| The whole sky (`#wander`) | — | 78 stars and their threads drawn as a sky. Ten parts are listed as ways in, plus “Start somewhere unexpected”. |

`verify.mjs` checks that each place's markup is identical in A and B once the doorway elements are removed.

## Creative decisions

**One world, separate rooms.**
- **Shared identity:** Playground's Ultraviolet ground (`#19132E`, ink `#F5EAFF`), the approved typefaces and one wordmark.
- **Each place keeps its own expression,** per FOUNDATION §6 ("Curate for resonance, not uniformity"):
  - **Home:** a lamp-lit room of photo prints, written in Newsreader, warmed by the newsstand mustard.
  - **Explore:** Study 08's lit gallery walls.
  - **Pulse:** Study 09's risograph flyers.
  - **The Constellation:** a night sky in orchid.
- **Navigation:** three places, never a fourth. Phones get tabs along the bottom. On desktop they move to a slim rail, and Home settles into two columns (the cover stays put while the drop scrolls), so it can be left open.
- **Each place keeps its own scroll position.** Leaving Explore stops its sound.

**Home: belonging, a personal blog with editorial discipline.**
- **The Weekly Drop for the study, "Side by side":** four mixed-media invitations, each an object (an approved, credited photo), a verb (Watch, Listen, Look, Rediscover), one line and somewhere to go. The full text sits behind "More about it". None of them is an article.
- **One is rediscovered from Weekly Drop No. 03,** following Home's "rediscovery of existing material".
- **The living cover** (Home direction, a proposed concept):
  - The same four features take turns on the cover: Monday *Champion Sound*, Tuesday *Insert coin*, Thursday *Nujabes*, Friday *Evo Moment #37*.
  - Wednesday and the weekend show the whole drop at once.
  - It uses the visitor's own weekday. Nothing is locked to a day, there's no countdown and no autoplay.
  - The study panel (outside the experience) previews any day.
- **Handwritten notes:** two only, in the margin, never explaining a choice ("for a long drive, or a long night").
- **Peripheral glimpses:** two small doors near the end, "Meanwhile": the radio in Explore and one flyer on the Pulse board.
- **The close:** "That's this week's drop. It changes when there's a reason to." There's nothing to finish.

**Explore and Pulse: preserved, not redesigned.**
- **Explore** is Study 08's exhibition: five rooms, six encounters, interludes, stories, the Rooms plan, sound only on a tap and the exit wall.
- **Pulse** is Study 09's board: the radar, flyers in time bands, details sheets and "Narrow it down".
- **Only these changed:** the mount, a few ids, back-link targets and the routing hooks, all marked "Study 10" in `src/`. Pulse's masthead also gains a visible "Study content, checked 9 December 2026" label.

**The Constellation: connective tissue, not a destination** (FOUNDATION §5).
- **Built from validated content,** as of 11 December 2026:
  - published Discovery records only;
  - the Drop's thread nodes;
  - every Weekly Drop item that production would show (not draft, publish date passed);
  - their own `related` links.

  A link to anything unpublished is left out. The result is **78 stars and 84 threads: 66 documented, 18 editorial.**
- **The study adds seven pillar items and seven links** (`src/study-graph.mjs`):
  - six editorial pairings, each beginning "Our pairing";
  - one documented link: the Pulse ArtWalk flyer is the same monthly night as Weekly Drop No. 01's "Second Saturday, After Dark".
- **Threads appear on some items only:**
  - Home: two of four features.
  - Explore: four of six exhibits. The numbers station and the poster stand alone.
  - Pulse: three of eleven flyers.
- **The thread view** follows production's vocabulary:
  - a star with the threads leaving it: solid lines for documented links, dashed for editorial ones;
  - "Paths from here" in words, each labelled *Documented* or *Our association*;
  - "Find it in Home / Explore / Pulse";
  - the source link;
  - "Your path" while wandering.
- **Back** returns to the exact place, scroll position and focus you left from. While you wander, the tab you came from stays current.

## Content, media and provenance

- **Home photos:** four approved images from the production registry (`src/data/images.ts`), with captions describing the photograph, not the entry:
  - Daigo Umehara at Evo 2011;
  - Madlib at the Echoplex, 2014;
  - Game Center Mikado, 2024 (an "Example" photo);
  - Shing02 at b.p.m., 2011.

  Credits and licences come from the registry (CC BY-SA 2.0, CC BY-SA 2.0, CC0 and CC BY 2.0). The files are production's own WebP copies.
- **Home text:** each feature's facts are its validated record's own text, and destinations are the records' verified links. The invitation lines and the two margin notes are new editorial voice, not facts.
- **Explore:** Study 08's original illustrations and live-synthesised sound; nothing is reproduced. Its sources were checked on 9 December 2026.
- **Pulse:** Study 09's real listings, checked on 9 December 2026. Flyers whose dates have passed say "has happened", using the viewer's own date. The board is not kept current.
- **The Constellation:** every summary and link note is validated record text, apart from the study's seven labelled links.

## Limitations

- **The Pulse board is dated.** It is a hand-checked snapshot from 9 December 2026, as in Study 09.
- **The living cover's day comes from the visitor's device clock.** The week's drop is fixed content; there's no rotation infrastructure.
- **The whole sky is a picture.** The drawing is decorative (hidden from assistive technology, its stars not in the tab order). Its parts list is the accessible, complete way to every star. Labels are small on phones.
- **Parts of the sky are computed** (greedy modularity, deterministic) and named after their most connected star. They are not editorial groupings.
- **Testing limits:**
  - No real-device test by Claude.
  - Audio is checked by state, not by ear.
  - Study 08's notes still apply: iPhone silent mode, and dialog focus containment in the Pulse sheet and the Rooms plan.
- **Not built, by the brief:** personalisation, an archive or previous editions, the Shoebox and refresh infrastructure. Nothing here changes production routes, Sync, workflows or quality gates.
