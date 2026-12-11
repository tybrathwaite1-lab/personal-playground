# Creative Study 09 — The Invitation (Pulse)

One isolated, mobile-first prototype of **Pulse — Possibility**: "a living cultural radar that makes the world feel worth stepping into." Its promise is *give me something worth doing*. This is creative research, not production integration.

- **Isolation.** Built from `main` at `e46482d`, outside the app build, routes, navigation, data and the existing planner.
- **Studies 07 and 08 untouched:** PRs #70 and #71.

| File | Purpose |
|---|---|
| `study.html` | The prototype. Open it from a static server at the repo root, so the approved fonts in `src/styles/fonts` resolve. |
| `build.mjs` | Writes a self-contained copy with the fonts inlined, used for the owner's private preview. |
| `verify.mjs` | Interaction, accessibility and layout checks with screenshots, using the Playwright already in the repo. |
| `evidence/` | 390 px and 1280 px captures: the first screen, the full board and an open invitation. |

```sh
node studies/creative-study-09/build.mjs /tmp/s09 && node studies/creative-study-09/verify.mjs /tmp/s09
```

## Creative rationale

- **A noticeboard read like a radar.** Pulse borrows from neighbourhood noticeboards, event flyers and record-store walls, held in a clear structure:
  - a radar of everything on the board (rings for *when*, colours for *how far*);
  - then flyers, grouped by the visitor's natural question: *Tonight*, *This weekend*, *Wherever you are*, *Something to look forward to*, *Whenever you like*.
  - It ends with "That's the board for now". There is no feed.
- **Possibilities before questions.** The first screen shows the radar and a named invitation; tonight's flyer is one scroll away. Nothing asks the visitor anything first.
- **A human editorial voice.** Each flyer carries a short note in the voice of a friend with good taste. For example, from the brief: "You don't need to be into boats to enjoy this one." It doesn't explain an algorithm, simulate a personal message, push urgency or force a link to the visitor's interests.
- **Ordinary next to niche.** A farmers' market, shuffleboard night and a boat parade sit beside EVO Japan and the Game Awards, at equal weight.
- **Nothing assumed.** Participation, expertise and spending are never assumed. Details say when something is free, when beginners are shown how, and when you don't need to compete.
- **Anticipation without pressure.** Future events show a quiet "52 days from the 9th". There are no countdown clocks, scarcity cues or "ending soon".
- **Optional refinement, never a gate.** "Narrow it down" starts closed. Its chips (Free, From home, Around people, Low energy) **dim** what doesn't fit rather than removing it, and "Show everything" restores the board.
- **Distinct, but still Playground.**
  - Home is editorial (Belonging); Explore is a dark gallery (Freedom).
  - Pulse is a lit noticeboard: flyers in risograph colours (sun yellow, pink, cyan, orchid with black ink) over the Ultraviolet night ground, with date stamps in Unbounded, flyer titles in Red Hat Display and the human note in Newsreader.
- **Lessons carried forward from Studies 07 and 08:**
  - expression without chaos: flyers are aligned, with no arbitrary rotation;
  - clear hierarchy: one big tonight flyer, then a day-by-day weekend board;
  - each band has its own form (a big flyer, a day board, a pair of tickets, a look-ahead with distances, small sleeves) rather than a uniform archive.
- **Honest about time.** The board is a snapshot, "Pinned up Wednesday 9 December". It speaks relative to that day. A flyer viewed after its date is marked "has happened" rather than silently passing as current.

## Editorial inventory

| Invitation | When | Reach | Relevance | Notes |
|---|---|---|---|---|
| Walk the waterfront lights | **Tonight** (nightly to 1 Jan) | Local | Atmosphere; ordinary | Hours and cost are not published, and the flyer says so |
| The Game Awards, live | Thu 10 Dec, 7:30 pm ET | **From home, global broadcast** | Direct (games) | Free on YouTube; also Disney+ |
| Friday night shuffleboard | **This weekend**, Fri 7–10 pm | Local | Unexpected but approachable; **ordinary social** | $10 for non-members (Tampa Bay 28) |
| Saturday Morning Market | Sat 9 am–2 pm | Local | Ordinary social | Free entry |
| Boats in lights on the bay | Sat 6:30 pm | Local | Atmosphere; ordinary | Free; the brief's example line |
| Second Saturday ArtWalk | Sat 5–9 pm | Local | Adjacent (art) | Price not published |
| The Geminids | Sun night 13–14 Dec | **From home, anywhere** | Unexpected; atmosphere | Free; useful wherever local happenings are thin |
| Pirates on Bayshore Boulevard (Gasparilla) | **Weeks ahead**, 30 Jan 2027 | Regional (Tampa) | Ordinary spectacle | Cost not published |
| EVO Japan, Tokyo | **Months ahead**, 29 Apr–1 May 2027 | **Worth travelling for** | Direct (fighting games) | Passes from ¥5,000; spectators welcome |
| An hour in Sunken Gardens | **Any time** | Local | Atmosphere (low energy) | $18 adults |
| Flip through records at Daddy Kool | **Any time** | Local | Direct (records, sampling) | Hours not published; address as of April 2025 |

These are editorial considerations, not rigid categories or quotas. The visible sections are about time, because that is the question a visitor with no plans asks.

## Sources and verification (all checked on 9 December 2026)

- **Waterfront lights:** St. Pete Parks & Recreation, Holiday Events; A. J. Warren's downtown holiday guide.
- **Game Awards:** Gematsu event listing (10 December, 7:30–11 pm ET, Peacock Theater, YouTube and Disney+); GamingBolt (date).
- **Shuffleboard:**
  - Visit St. Pete/Clearwater (Fridays 7–10 pm, 559 Mirror Lake Dr N, staff set you up);
  - Tampa Bay 28 ($10 non-member, alcohol allowed but no glass, all ages, since 1924). Its page description calls the night "free", which conflicts with its article body; the flyer uses the body's $10;
  - Christian Science Monitor ("the Wimbledon of shuffleboard").
- **Saturday Morning Market:** Visit St. Pete/Clearwater (9 am–2 pm October to May, Al Lang Stadium lot, free admission, parking). One weekend round-up says 9 am–1 pm, which is the summer hours; the flyer follows the official listing.
- **ArtWalk, weekend context:** I Love the Burg weekend round-up (updated 8 December).
- **Boat parade:** Visit St. Pete/Clearwater (12 December, 6:30 pm from St. Pete Municipal Marina, viewing spots, free, parking).
- **Geminids:** Space.com (peak overnight 13–14 December, 9 pm to about 2 am, a thin crescent moon, up to 150 an hour, NASA's 40–50 to the naked eye).
- **Gasparilla:** the official Gasparilla Pirate Fest site (Pirate Fest 30 January 2027; Children's Gasparilla 23 January).
- **EVO Japan:**
  - Saiganak's ticket and registration announcement (dates, Tokyo Big Sight East 4–6, pass prices and windows, tickets from 4 December, player registration closing 15 March);
  - Gematsu (game lineup).
- **Sunken Gardens:** the official "Plan your visit" page (hours and admission).
- **Daddy Kool Records:**
  - FloridaRAMA (address, April 2025; page modified March 2026);
  - St Pete Catalyst (2021: at The Factory; in St. Pete since 1999).

  Current hours could not be confirmed, so the flyer says "Not published. Check before you go."

**Rules followed.** No invented event, detail, availability or image. A detail missing from a source is shown as *Not published. Check before you go.*, never guessed. Every listing links its sources and states the verification date.

## Media provenance

- No images and no third-party media.
- The radar and flyer heads are original CSS and SVG, coloured with the approved palette and set in the approved self-hosted OFL fonts.
- The halftone texture is a CSS dot pattern.

## Verification

`verify.mjs` runs 141 checks at 360, 390, 768 and 1280 px, plus reduced motion:
- no sideways scroll;
- possibilities visible on the first screen with no questions asked; the refinement starts closed;
- touch targets at least 44 px;
- **WCAG AA text contrast** computed for every visible text element on the board and in an open invitation;
- all eleven possibilities on the radar;
- every invitation opens with details and https sources, then returns to the **same scroll position with focus on its flyer**: via Close, Escape and the browser's back button;
- radar dots open their invitations;
- keyboard: focusing a dot updates the caption, and Enter opens it with focus in the details;
- "Free" dims without removing anything, and "Show everything" restores the board;
- the radar sweep stops under reduced motion;
- no script errors.

## Known limitations

- **Real-device testing has not been done.** The checks ran in headless Chromium and the artifact viewer; the owner's phone is the real-device test.
- **A snapshot, not a living feed.** Dates are relative to 9 December 2026. Hand-checked content goes stale within days, which is the sourcing question left open below.
- **No calendar export or saving.** Neither was in scope; the study stores nothing.
- **The radar is a gentle animation.** It stops under reduced motion. Its caption has a fixed height, so it never moves the page.
- **St. Petersburg and the owner's interests are the editorial context.** Another visitor's board would need its own curation.

## Unresolved decisions (for the owner and the next brief)

- **Sourcing:** automated sourcing architecture was out of scope. Keeping a board like this current is the central production question: editorial cadence, the existing Pulse sources (one returns HTTP 403), and verification.
- **The planner:** its future role stays undecided. This study doesn't use it.
- **Personal context:** whether refinements (budget, company, energy, distance) persist or stay per visit. They are per visit here, and nothing is stored.
- **Reach beyond St. Petersburg:** how a visitor elsewhere gets a local board, or a board weighted to from-home and global possibilities.
- **Relations with Home and Explore:** for example, when a Discovery or an Explore room links to something worth doing.
