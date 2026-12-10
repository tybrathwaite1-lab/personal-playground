# Roadmap

Prioritised outcomes and milestone scope. Rules for using it are in [PROTOCOL](PROTOCOL.md); the current baseline and active objective are in [STATUS](STATUS.md). A priority here is not implementation authorisation: each objective still needs its own brief and owner approval.

**Reconciled:** 2026-12-10, against `main` at `e46482d` (PR #72). Creative Study 06 was approved as the benchmark, with the revised delivery approach, by the owner on 2026-12-07 (DECISIONS 2026-12-07).

## Next phase (proposed sequence, Assignment 05, 2026-12-10)

The project's foundation is now [FOUNDATION](FOUNDATION.md). The proposed sequence below is **not an approved implementation commitment**; each step needs its own brief and owner approval:

1. Complete and independently review the documentation closeout (Assignment 05).
2. Address engineering reliability through a separately approved assignment ([STATUS](STATUS.md#engineering-debt), debt A and B).
3. Hold an integration workshop covering navigation, cohesion, Home presentation and shared content architecture.
4. Define a bounded production implementation plan.
5. Implement and independently review approved increments.
6. Evaluate through natural owner usage.
7. Prepare for a small trusted-user evaluation and additional distinct Playground profiles.

**Scale.** A low-cost passion project. The goal is a highly functional proof of concept, then a small number of distinct builds that show the experience can reflect different individuals, not a commercial-scale platform.

**Relation to the earlier sequence.** If the owner approves it, this sequence would replace the revised implementation sequence below as the plan of record. That sequence's completed steps are kept as history.

## Now

**Phase: creative integration against [Creative Study 06](references/creative-study-06/README.md).**

**No active objective: personal usage and observation** (owner, 2026-12-08). Completed so far: Assignment 04 PR B (`867bd82`, PR #68) and PR A (`8313d8e`, PR #67); step 3's first slice, Assignment 03 (`fd0073a`, PR #66); step 2, Assignment 02 (`2d1e405`, PR #65); and step 1, Assignment 01 (`293d435`, PR #64).

**Explore's creative direction is approved** (DECISIONS 2026-12-09):
- Explore — Freedom, "a living cultural exhibition".
- [Creative Study 08](references/explore-study-08/README.md) is its primary creative reference.
- Step 3 below ("Connected Discovery and Explore experiences") now has that reference for its Explore half.
- Refresh cadence and production architecture are undecided. Integration needs its own brief.

### Revised implementation sequence (approved direction; each step needs its own brief and approval)
1. Benchmark preservation and imagery feasibility (Assignment 01).
2. Ultraviolet shell, navigation and Living Cover entrance (Issue One), at a preview route.
3. Connected Discovery and Explore experiences.
4. Go out and My finds integration.
5. Cohesion, desktop adaptation and real-device testing.
6. Independent tester evaluation (unprompted exploration first).
7. Separate production promotion approval.

The Art of Wandering (Creative Build 02) is complete: merged as `f3079c1` and verified in production. Curiosity to Experience (Creative Build 01) is complete: merged as `83e94f7`. See STATUS.

**Schedule (2026-12-07):** December 18 is a progress checkpoint, not a delivery deadline. The December 11 freeze is replaced by an outcome-based freeze; quality over dates.

## December 18 showcase checkpoint (ratified 2026-12-03; schedule superseded 2026-12-07)

*As of 2026-12-07, December 18 is a progress checkpoint and the freeze is outcome-based (above). The outcomes below are kept for reference.*

An **internal** showcase using the **unlisted discovery preview**; not a public launch, and **no public promotion**. **Feature freeze: December 11.** After the freeze, only fixes, content corrections and showcase preparation. Ratified by the owner on 2026-12-03 (DECISIONS); showcase priorities supersede the previously proposed PR sequence, while technical dependencies and safeguards are preserved.

### P0 outcomes
- Stable existing functionality.
- A coherent, accessible discovery journey (in the unlisted preview).
- Intentional editorial imagery and visual identity.
- At least one meaningful cultural-to-real-world discovery journey: **done** (Curiosity to Experience, #62).
- Desktop and mobile usability, including **real-device mobile usability verification**. Broader offline and Sync verification (PP-010) remains outstanding and is not P0.
- A clear, repeatable showcase experience.
- **Visitor testing** may proceed before the showcase, without the Living Constellation or further Living Cover work.

### P1 candidates
- Visual Discovery II: **capacity-dependent**.
- Related-discovery thumbnails.
- Additional verified editorial imagery.
- Small composition and navigation refinements.

### P2 (deferred; held in the [Idea Vault](IDEA_VAULT.md))
- The Living Constellation (PR 4): deferred.
- Further Living Cover development (PR 5): deferred.
- Expanded personalisation.
- Creator-authorised imagery workflows.
- Multi-user architecture.
- Non-essential engineering initiatives, including the SPAA source and total layout-shift investigations (deferred unless material defects emerge).

Approved creative direction (Creative Blueprint V2, including §18, refined by the principles recorded in DECISIONS 2026-12-03) and the technical dependencies in [ARCHITECTURE_ASSESSMENT_V2](ARCHITECTURE_ASSESSMENT_V2.md) are preserved. These priorities authorise nothing on their own.

### What exists today, by surface
The distinction matters for the showcase, because the discovery journey is not publicly integrated.

| Surface | Where | What it is |
|---|---|---|
| **Public, in navigation** | Home, Discover (Discovery Engine), Plan an Outing, Pulse, Local Playground, the Weekly Drop, Digital, My Collection | The existing product pillars. The Drop now carries Visual Discovery I imagery (Madlib, issue 3). Shell atmospheres (Studio, Quiet Room, Underground) apply here. |
| **Unlisted preview** (public to anyone with the URL, not linked, `noindex` best effort) | `#/preview/living` | The discovery experience (PR 3): ten `ready` records from `public/data/preview/living.json`, "Follow a thread" connections, photos for game centers and Nakagin. Curiosity to Experience (#62) adds one "Beyond the screen" invitation from game centers to a curated place on Local Playground; the link goes from the preview to the public Local page, never the other way. |
| **Hidden preview** | `#/preview/make-it-yours`, `#/styleguide` | The Make It Yours prototype; the style guide. |
| **Not published** | `public/data/discoveries.json` | Holds 0 records. Nothing has been promoted. |

### Decisions on the conflicts raised in PR #61 (ratified 2026-12-03)

| Raised in PR #61 | Owner decision |
|---|---|
| 1. Preview or promotion | The showcase uses the unlisted preview. No public promotion. |
| 2. No cultural-to-real-world journey | One curated journey is the next creative objective (Curiosity to Experience, done in #62). |
| 3. Living Constellation at P2 changes the sequence | Living Constellation and further Living Cover work are deferred. Visitor testing may proceed without them, before the showcase. |
| 4. The sequence was never recorded as approved | Showcase priorities supersede the previously proposed PR sequence; technical dependencies and safeguards are preserved. |
| 5. Known gaps | Real-device mobile usability verification is P0. Broader offline and Sync verification remains outstanding. The SPAA source and total layout-shift investigations are deferred unless material defects emerge. |
| 6. Schedule | December 11 freeze and December 18 internal showcase stand. Visual Discovery II is capacity-dependent. |
| 7. Sprint 02 | Closed as superseded; unfinished ideas are preserved in the Idea Vault. |

Existing GitHub issues remain authoritative for their backlog items; there is no duplicate tracking system.

## Completed (verified)

| Milestone | Work | Merged |
|---|---|---|
| **Sprint 01: Make discovery dependable** (closed 2026-11-17) | PP-001 sessions (#14), PP-002 pricing (#16), PP-008 Sync safeguards (#18), PP-003 proximity (#21), PP-004 outing budget and timing (#22), close-out smoke check (#20); research and editorial deliverables for PP-005 (#13, #15) and PP-009 (#19, #23) | Production verified at `68186d8` |
| **Screenshot review** | Verification harness (#25), safe screenshot publisher (#26) | Live since `c0f07b0` |
| **Sprint 02: The Newsstand Effect** (closed as superseded, 2026-12-03) | PR 0a reproducible builds, PP-011 (#27); PR 1 tokens and typography (#28); PR 2 graphic primitives and style guide (#29) | `b8b39bc` |
| **M1 security and reproducibility** (closed) | #31, #32 | `483ae64` |
| **M2 test harness** (closed) | M2-1 to M2-7 and the personal-data URL fix (#34–#41) | `4c6d9be` |
| **Reliability closeout R1–R4** (complete) | #42–#45 | `49136fa` |
| **Creative slices** | Slice 01 Living Cover art (#47); Slice 02 Make It Yours (#48, #49); Slice 03 Phases 3.1–3.3 (#50–#52) | `8f3c41e` |
| **Creative direction** | Creative direction v1 (#53); Blueprint V2 and architecture assessment (#54) | `3e50d10` |
| **Discovery experience** | D-N thread-node URL hardening (#55); PR 1 discovery foundation (#56); PR 2 editorial content foundation (#57); PR 3 discovery experience, unlisted preview (#58) | `2936d98` |
| **Visual Discovery I: authentic imagery** | Subject and contextual image kinds; Madlib, Game Center Mikado, Nakagin; Chigusa omitted after rights review (#59); late-image test fix (#60) | `e3e8c23` |
| **Curiosity to Experience (Creative Build 01)** | One curated journey, Japanese game centers → Lowry Parcade, in the unlisted preview (#62) | `83e94f7` |
| **The Art of Wandering (Creative Build 02)** | Resting cues, quiet metadata, phone orientation, calmer rhythm, forest After hours (#63) | `f3079c1` |
| **Creative Integration, Assignment 01** | Creative Study 06 benchmark record and imagery feasibility, documentation only (#64) | `293d435` |
| **Creative Integration, Assignment 02** | The Cultural Entrance: unlisted Ultraviolet shell and Issue One "Loops & Combos" (#65) | `2d1e405` |
| **Creative Integration, Assignment 03** | The Connected World: discoveries, the Living Constellation and natural endpoints in the unlisted preview (#66) | `fd0073a` |

## Deferred and on hold

Everything not committed above is in the [Idea Vault](IDEA_VAULT.md), including Visual Discovery II, PR 4–6, Slice 03 Phases 3.4–3.6, the thin Explore hub and navigation switch, browser-based PR previews and creator-authorised imagery.

The open backlog issues stay open and unprioritised: PP-005 #6 (sources), PP-006 #7 (strict editorial validation), PP-007 #8 (recurring calendars), PP-009 #10 (remaining editorial checks) and PP-010 #11 (real-device mobile, offline and Sync review).

Standing principles: prioritise confirmed security and data-integrity defects; no new backend or direct AI orchestration without a demonstrated need.
