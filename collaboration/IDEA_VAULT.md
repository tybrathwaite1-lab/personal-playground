# Idea Vault

Deferred ideas, kept so they aren't lost. **Nothing here is committed work or implementation authorisation.** An idea moves out only when the owner approves it as scope and it gets a brief ([PROTOCOL](PROTOCOL.md), delivery rules 2–4); it then appears in [ROADMAP](ROADMAP.md) and leaves this file (a line under "Moved out" records where it went).

New ideas from any collaborator, including ones raised during implementation or review, are added here by default: a short name, where it came from, and what it would need. Showcase priorities (ROADMAP, ratified 2026-12-03) are noted where they apply.

Seeded 2026-12-03 from DECISIONS, HANDOFF, ROADMAP, STATUS and the architecture assessment, as of `main` at `e3e8c23`.

## Discovery experience

| Idea | Origin | What it would need | Showcase |
|---|---|---|---|
| **Living Constellation** (PR 4): visual association map around a discovery | Blueprint V2; [assessment](ARCHITECTURE_ASSESSMENT_V2.md) PR 4; on hold (DECISIONS 2026-12-02) | Decisions D-G (limits, visited marking) and D-K (`sessionStorage` trail) | P2: deferred (ratified 2026-12-03) |
| **Living Cover** (PR 5): the cover as a composition of discoveries | [Living Cover Spec v1](LIVING_COVER_SPEC_V1.md); assessment PR 5 | Decision D-H (`CoverIssue` model, cadence, ownership). 2026-12-07: one curated issue (Issue One) is step 2 of the revised sequence (ROADMAP), pending its own brief; **ongoing cadence stays deferred here** | Superseded by the 2026-12-07 sequence |
| **Collection and My Finds** (PR 6), including "Keep this" | Assessment PR 6; DECISIONS 2026-11-25 (not built in PR 3) | Decision D-I (naming, relabelling "Discoveries") | — |
| **"Look closer"** (a deeper observation per discovery) | DECISIONS 2026-11-25 | A content field and authored copy; no record has one | — |
| **More cultural-to-real-world connections** beyond the first curated journey: further invitations, local → cultural links, Pulse events or outings as destinations | Blueprint V2 §18 ("eventually"); Curiosity to Experience (2026-12-03) built the first | Each new journey is new scope (owner approval); no automated matching | — |
| **Promotion** of the discovery experience: Home lead, navigation, publishing to `discoveries.json` | Assessment §3; D-J (pillar arrangement) | Visitor testing first; explicit approval for each step | — |
| **Independent visitor testing** of the preview | Assessment §3 | Testers, a script, and the preview URL | May proceed before the showcase, without PR 4/5 (ratified 2026-12-03) |
| `sessionStorage` trail continuity across reloads | Assessment (off the critical path); D-K | — | — |
| Entry-size report for discovery content | Assessment (off the critical path) | — | — |

## Visual identity and imagery

| Idea | Origin | What it would need | Showcase |
|---|---|---|---|
| **Visual Discovery II**: related-discovery thumbnails, a small thumbnail variant, broader layout changes | DECISIONS 2026-12-02 | A brief; thumbnails depend on subject imagery existing for related records | P1, capacity-dependent (ratified 2026-12-03) |
| **Additional subject imagery**, after scouting and rights review | DECISIONS 2026-12-02 | Per-image Commons re-verification, as in [VISUAL_DISCOVERY_I](VISUAL_DISCOVERY_I.md) | P1 |
| A mural-free crop of Chigusa, or another jazz kissa candidate | PR #59 (omission approved; jazz kissa stays type-only) | Rights review of the crop or candidate | — |
| Nakagin's 2500 px original instead of the 927 px crop | PR #59 | Rights review of the original | — |
| Edgerton's *Milk Drop Coronet*; the 1963 Edgerton portrait | Deferred in DECISIONS 2026-12-02 | *Milk Drop Coronet* is public domain in the US only; a policy decision | — |
| Strandbeest photographs | Deferred in DECISIONS 2026-12-02 | The sculptures are Theo Jansen's copyrighted work; permission | — |
| Other Mikado or Nakagin photographs | Deferred in DECISIONS 2026-12-02 | Review | — |
| **Creator-authorised imagery workflow** | DECISIONS 2026-12-02 ("promising future policy") | A permission policy, records and outreach; outreach and spending need approval | P2 |
| A tighter WebP quality setting for large phone images (Mikado's 600 px file is 84 KB) | PR #59 | Measurement | — |
| Investigate total layout shift during page load (up to about 0.18; not caused by images) | PR #59 evidence | A read-only investigation first; deferred unless material defects emerge (ratified 2026-12-03) | — |
| A real run of the hardened image-scout workflow | STATUS (M1) | Owner authorisation; `image-scout-results` is preserved at `71efe69` | — |

## Personalisation, shell and navigation

| Idea | Origin | What it would need | Showcase |
|---|---|---|---|
| **Slice 03 Phases 3.4–3.6**: homepage compositions, controls, interest-guided discovery | DECISIONS 2026-11-24 (on hold since then) | Re-scoping against the discovery sequence | — |
| **Expanded personalisation** | Blueprint V2; Slice 02/03 direction | Scope; Sync and privacy review | P2 |
| **Multi-user architecture** (Playgrounds with their own personalities) | Blueprint V2 §18 (ownership and curation) | Architecture assessment; backend implications | P2 |
| The thin Explore hub, before any navigation switch | DECISIONS 2026-11-17/18 (Sprint 02, closed as superseded 2026-12-03) | A brief | — |
| Browser-based PR previews | DECISIONS 2026-11-18 (approved in principle, deferred) | Hosting approach without new spending | — |

## Wandering and orientation (from the Creative Build 02 audit, 2026-12-03; deferred)

| Idea | Origin | What it would need | Showcase |
|---|---|---|---|
| **Shared "Keep wandering" endings**: two or three onward links at the end of Local, Pulse, Digital and the Living preview | Experience audit F4 | Copy approval; links only, no recommendation logic | — |
| **Discover and Plan filter restructuring**: results first, the filter form behind a one-line summary | Experience audit F6 | Interaction design and an accessibility review | — |
| **Control-system unification**: the Field Guide `.btn` / `.chip` / `.card` and the surface-aware `.ui-*` controls | Experience audit F2 | A migration plan; broad visual change | — |
| **Broader atmosphere propagation**: time of day beyond Home's cover, band and top rule (e.g. section headers) | Experience audit F5 | Creative direction; tested surface pairs | — |
| Naming: two systems are both called "atmosphere" (time of day vs the looks) | Experience audit F5 | Docs and code naming only | — |
| Desktop navigation prominence (11 px mono labels; 7 of 11 sections in the bar) | Experience audit F3 | Design | — |
| A route from the Living preview back into the app's sections (today only the wordmark) | Experience audit F7 | Small; preview only | — |
| Quieter page openers on section pages (catalogue numbering such as `03A`, repeated Japanese subtitles) | Experience audit F6 | Owner decision: these are identity elements and are kept for now | — |
| Feedback buttons' 32 px height (below the 44 px target used elsewhere) | Experience audit, Drop | Layout check on Drop and Pulse | — |

## Future ideas outside the roadmap (Assignment 05, 2026-12-10)

### The Shoebox (working name only)

**Origin.** The owner described periodically returning to an old Tumblr account and finding posts that unexpectedly evoke who they were, where they were and what mattered to them. The significance of those posts often emerged years after they were made. The founder's reflection ([FOUNDATION](FOUNDATION.md) §2) represents the spirit of this idea.

**Working principles:**

> Ephemeral by nature, permanent by choice. The world evolves. The visitor decides what stays.

> Build for the present. Leave room for the past to become meaningful.

**What it might be.** It may eventually let visitors preserve meaningful fragments of their Playground experience, possibly including context, not only isolated content.

**What it is not:**
- It is not a fourth pillar.
- It is not an approved roadmap feature, and no engineering resources are committed.
- No name, placement, storage model or preservation mechanism is final.
- No manufactured nostalgia, compulsory reflection or retrospective notifications.
- No collecting scores, rarity mechanics or completion requirements.

**Relation to existing ideas:** separate from My Finds and the Collection (Blueprint V2 §09), and from any existing saving feature.

### Home proposals

| Idea | Origin | What it would need | Status |
|---|---|---|---|
| **The Weekly Drop as a small, individually curated collection** (music, art, videos, games, stories, connections; not always an article) | [Home direction](references/home-direction/README.md) | An integration workshop and brief; per-visitor curation without identical selections | Proposed concept |
| **A rotating living cover** (emphasis changes within one collection through the week) | [Home direction](references/home-direction/README.md) | Decisions on feature count, cadence, scheduling, presentation and architecture | Proposed concept |

## Explore (from Creative Studies 07 and 08, 2026-12-09; not yet briefed)

| Idea | Origin | What it would need | Status |
|---|---|---|---|
| **Explore production integration** (the exhibition as a place in Playground) | [Explore reference](references/explore-study-08/README.md); DECISIONS 2026-12-09 | A brief; decisions on production architecture and refresh cadence (both undecided) | Direction approved; not authorised |
| **Exhibition refresh model** (periodic, partial; never a feed) | Approved principle, 2026-12-09 | Cadence; what retires and whether it stays findable; how "new" is shown without urgency; relation to `publishDate` | Undecided |
| **Reusable encounter types** (look closely, listen, play a pattern, extend, step through) versus bespoke rooms | Explore reference: sustainable editorial production | A production-architecture decision | Undecided |
| **Explore accessibility and mobile-audio standards** (non-audio equivalents, a stop-all control, wall-colour contrast tests, iOS silent-switch cue) | Explore reference: implementation considerations | Part of any integration brief | Recorded |
| **Explore media policy** (original, synthesised or licence-verified media only; demonstrations labelled; history by link) | Studies 07–08 practice | Owner confirmation as policy in the integration brief | Recorded |

## Creative integration (from Creative Study 06, 2026-12-07; deferred)

| Idea | Origin | What it would need | Status |
|---|---|---|---|
| **Third-party media embeds** (tap-to-load official players) for recognisable album, game and anime artwork | Creative Study 06 integration assessment | A privacy and performance decision; a test that nothing loads before the tap | Deferred (owner, 2026-12-07) |
| **Commissioned artwork** | As above | Spending approval; resemblance checks (DECISIONS 2026-11-17 item 6) | Deferred (owner, 2026-12-07) |
| **Ongoing Living Cover cadence** after Issue One | As above; D-H | Editorial ownership and cadence decision | Deferred (owner, 2026-12-07) |
| **Daydream and After Hours as full atmospheres** (character, not recolouring) | [Creative Study 06](references/creative-study-06/README.md) | Full compositions from ChatGPT; naming against the time-of-day "After hours" | Unresolved creative deliverable |
| **A saved kind for standalone discoveries** (B6) | Assessment B6 | A Sync contract change: explicit separate approval | Not approved (no Sync changes, 2026-12-07) |
| Anime imagery beyond writing and connections | [Imagery feasibility](research/CULTURAL_IMAGERY_FEASIBILITY.md) | Rights-holder permission or embeds (both deferred) | — |
| Graffiti imagery | As above | Per-photo artist-rights review (no freedom of panorama for 2D works in the US or Japan); Drop issue 7's date | — |

## Cohesion pass (non-blocking refinements from PR #65 review, 2026-12-08; deferred)

Recorded at creative acceptance of `2a2223a`; for the later cohesion pass (step 5 of the sequence), not separate scope.

| Refinement | Origin | What it would need |
|---|---|---|
| Quieter photo attribution under the entrance (five credit lines on phones) | PR #65 revision handoff | A design for compact but honest credits, keeping every photo credited |
| A more cinematic desktop lead (Daigo is a square print, traded for overlapping neighbours) | PR #65 revision | Composition study against the After Hours × Studio wall reference |
| Madlib reads small on phones (tucked under DOOM) | PR #65 revision | Stack proportions |
| Daigo's original is 3:2; phone portrait crops render the 1200 px file at about 1.4× on 2× screens | PR #65 | A portrait-friendly source or crop policy; no pipeline-wide change |
| "Opens the current app" notes wrap in the narrow entrance column at 360 px | PR #65 revision captures | Copy or placement |
| The Dojo ticket: owner photography of Lowry Parcade could join or replace the designed ticket | Owner, 2026-12-07 | Owner photos (EXIF/GPS stripped, DECISIONS 2026-11-17) |
| Explore, Go out and My finds are simple interim pages | PR #65 (by design) | Steps 3–4 of the sequence |
| The After Hours × Studio wall desktop reference file has not been received | Assignment 02 | The reference, then a comparison |
| Real-device and stranger testing of the preview | Acceptance criteria | Testers and devices (step 5–6) |
| **Owner phone test of Assignment 02:** some asymmetric composition feels forced; the Dreamcast placement leaves awkward negative space; grouped photo credits read as a disconnected block; content feels somewhat surface-level | Owner, 2026-12-08 (DECISIONS) | Cohesion pass on Home (no broad redesign before it). Discoveries already caption each photograph on its print. |
| Lion still opens the older Living preview (Daigo opens Evo Moment #37 in the connected world since Assignment 04 PR B) | Assignment 03 decision 1; Assignment 04 decisions 4–5 | A subject-accurate place for Lion and jazz kissa in the world |
| The trail after the browser's Back continues in arrival order rather than mirroring the history stack | Assignment 03 (engineering decision, for review) | A view from the creative review; per-entry trails would need history state, which this slice deliberately leaves untouched |
| Star labels are clamped to three lines in the sky (long Drop titles such as Jet Set Radio's); the full title is in the list below | Assignment 03 captures at 360 px | Short display titles for stars would be an editorial field (a content-model change) |
| Thread objects (artists, series, consoles) have only a one-line summary | Owner "surface-level" concern; Assignment 03 decision 3 | An editorial depth pass |
| Explore as a destination is still an interim page; the connected world is reached from Home's objects | Assignment 03 scope | Step 3 continued: an Explore entrance to the world |
| **Deferred refinements from the PR #66 review** (recorded, not implemented): more editorial depth for thread-only discoveries; constellation prominence and relationship presentation on longer discovery pages; a more restrained explanatory footer; real-device creative evaluation; the remaining Assignment 02 cohesion issues | ChatGPT review of PR #66, 2026-12-08 | A later cohesion and editorial-depth pass |
| Jazz kissa and Peter Cat have no subject-accurate entry point (Lion is a classical-music kissa, so linking it would mislead) | Assignment 04 decision 5; **deferred in PR B** (jazz kissa stays `ready`, Peter Cat not written) | A genuine entry point: a jazz-kissa object on Home, or a documented connection from a published discovery |
| Fan Ho's Hong Kong keeps no connection (the Shaw Brothers link to *The 36th Chamber* was removed as too indirect) | Assignment 04 decision 6 | A stronger, specific connection in future curation |
| The *Enter the Wu-Tang (36 Chambers)* title attribution is not definitively settled | Assignment 04 planning review; worded as a reading in PR B | A primary source (an RZA interview) could firm it up |
| Assignment 04's new records have no photographs (type and designed objects only) | PR B (no new images) | Individual approval of each image candidate |
| The discovery link checker has not run against the new records (no network in the build environment); all 39 source URLs were read manually instead (accepted, owner 2026-12-08) | PR B | A run of `npm run links:discoveries` where network is available |

## Reliability and data (non-essential engineering)

These are recorded here so they aren't lost; confirmed security or data-integrity defects are never deferred here (PROTOCOL rule 7).

| Idea | Origin | Notes |
|---|---|---|
| **Intermittent figure shift on the Weekly Drop (Quiet Room, 390 px)** in the strict style guide | PR #65, run 47987644250 attempt 1 (2026-12-08): 1 finding, figure shift 0.06 (threshold 0.01) | Not reproduced: attempt 2 and three dispatched runs on the same head (48082133496, 48083916668, 48085887058) measured 0, as did the 8 strict runs before it. The page-level CLS of that state varies between runs (0, 0.018, 0.03), so a timing-dependent shift above the figure (fonts or data) can occasionally move it. The final captures of both attempts are byte-identical. Evidence package `pr65-styleguide-attempt1-evidence.zip` (SHA-256 `cbbb30b1…ecbf5`), kept by the owner. A read-only investigation of what shifts before the figure; the threshold stays. |
| **Visual results publication refused: "visual-results has too many folders"** | Post-merge of `867bd82` (runs 48223248517, 48223817562), 2026-12-08 | 41 folders against `LIMITS.maxFolders` 40; the guard runs before retention drops folders of deleted branches. Options for the owner: prune stale folders from `visual-results`, delete merged feature branches, or revise the publisher (security-reviewed, `scripts/visual/publish/`). |
| Contact the St. Petersburg Arts Alliance about the HTTP 403 | STATUS (since 2026-11-18) | Access restrictions are not circumvented. Deferred unless material defects emerge (ratified 2026-12-03). |
| A pending valid backup stays offered after a malformed file is chosen (low-priority UX ambiguity) | M2-6 | — |
| Sprint 01 follow-ups: cited venue coordinates, excluding non-event listings, tombstone expiry, planner refinements, branch cleanup | HANDOFF (Sprint 01) | — |
| The React Sync hook's stale-state guard has code review only | STATUS | Covered by PP-010 real-device work. |

## Content corrections (deferred)

| Correction | Origin | Notes |
|---|---|---|
| **Lowry Parcade's Local Playground description is stale** (`pl-lowry-parcade` in `src/data/places.ts`, production content) | Dojo re-verification, PR #65 (2026-12-08) | It still lists 3rd Strike among recent games and calls the Dojo monthly. Lowry Parcade's event pages (checked 2026-12-08): Sundays 1–7 pm in most months but not all (2026: Feb, Mar, May, Jun, Sep, Oct, Dec); the latest edition (6 Dec) ran Tekken 8, Ultra Street Fighter 4 and Street Fighter 6; $5 dojo fee + $10 entry. A small content PR with re-verification; not changed in PR #65 (scope). |

## Moved out

- **2026-12-03: one curated cultural-to-real-world journey** (from "Cultural-to-real-world connections", Blueprint V2 §18) became the active objective, Curiosity to Experience (Creative Build 01): Japanese game centers → Lowry Parcade. See ROADMAP and DECISIONS. Further journeys stay above.
