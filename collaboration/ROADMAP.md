# Roadmap

Prioritised outcomes and milestone scope. Rules for using it are in [PROTOCOL](PROTOCOL.md); the current baseline and active objective are in [STATUS](STATUS.md). A priority here is not implementation authorisation: each objective still needs its own brief and owner approval.

**Reconciled:** 2026-12-03, against `main` at `e3e8c23` (PR #60), independently verified.

## Now

**No active implementation objective.** The next decision gate is the owner's ratification of the December 18 showcase scope below, then the first brief.

## December 18 showcase checkpoint (proposed, pending owner ratification)

An **internal** showcase checkpoint, not a public launch. **Proposed feature freeze: December 11.** After the freeze, only fixes, content corrections and showcase preparation.

### P0 outcomes (proposed)
- Stable existing functionality.
- A coherent, accessible discovery journey.
- Intentional editorial imagery and visual identity.
- At least one meaningful cultural-to-real-world discovery journey.
- Desktop and mobile usability.
- A clear, repeatable showcase experience.

### P1 candidates (proposed)
- Visual Discovery II.
- Related-discovery thumbnails.
- Additional verified editorial imagery.
- Small composition and navigation refinements.

### P2 (proposed; held in the [Idea Vault](IDEA_VAULT.md))
- The Living Constellation (PR 4).
- Further Living Cover development (PR 5).
- Expanded personalisation.
- Creator-authorised imagery workflows.
- Multi-user architecture.
- Non-essential engineering initiatives.

Approved creative direction (Creative Blueprint V2, including §18) and the technical dependencies in [ARCHITECTURE_ASSESSMENT_V2](ARCHITECTURE_ASSESSMENT_V2.md) are preserved. These priorities authorise nothing on their own.

### What exists today, by surface
The distinction matters for the showcase, because the discovery journey is not publicly integrated.

| Surface | Where | What it is |
|---|---|---|
| **Public, in navigation** | Home, Discover (Discovery Engine), Plan an Outing, Pulse, Local Playground, the Weekly Drop, Digital, My Collection | The existing product pillars. The Drop now carries Visual Discovery I imagery (Madlib, issue 3). Shell atmospheres (Studio, Quiet Room, Underground) apply here. |
| **Unlisted preview** (public to anyone with the URL, not linked, `noindex` best effort) | `#/preview/living` | The discovery experience (PR 3): ten `ready` records from `public/data/preview/living.json`, "Follow a thread" connections, photos for game centers and Nakagin. |
| **Hidden preview** | `#/preview/make-it-yours`, `#/styleguide` | The Make It Yours prototype; the style guide. |
| **Not published** | `public/data/discoveries.json` | Holds 0 records. Nothing has been promoted. |

### Conflicts and decisions for the owner
1. **The discovery journey is a preview, not part of the product.** "A coherent discovery journey" can be shown from the unlisted preview URL without any production change. Making it part of the public product (Home or navigation, or publishing records to `discoveries.json`) is a *promotion*. The approved sequence puts promotion after visitor testing, and each promotion step needs explicit approval. **Decision:** is the showcase journey the unlisted preview (no promotion), or is promotion in scope before December 11?
2. **No cultural-to-real-world journey exists yet.** Discovery records link to external destinations (sites, recordings, archives); none links to a local experience, Pulse event or outing. The discovery graph has no node for those: its kinds are Drop items, thread nodes and standalone records, and the thread nodes' `event` type describes cultural events, not local listings. Blueprint §18 approves this direction for "eventually", not as a feature. Meeting this P0 outcome needs new scope: at minimum a content link from one discovery to an existing local surface, possibly a model change. **Decision:** what does "meaningful" mean for the showcase (a curated link, a shared tag, a new relation type), and is that the first brief?
3. **Moving the Living Constellation to P2 changes the approved sequence.** The architecture assessment's critical path runs PR 3 → PR 4 (constellation) → PR 5 (cover) → visitor testing → promotion, and DECISIONS (2026-12-02) put PR 4 on hold until the visual improvements are evaluated. Making it P2 defers it past the showcase. Visitor testing (the gate before any promotion) would then happen without it, or the order would need to change. **Decision:** ratify the change, and say whether visitor testing still precedes the showcase or follows it.
4. **That sequence was followed but never recorded as approved.** PRs 1–3 were each authorised individually; DECISIONS has no entry approving the assessment's sequence as a whole. **Decision:** record the sequence (as amended by item 3) as approved, or leave sequencing to the showcase priorities.
5. **"Stable existing functionality" has known gaps** that are not defects in this work but could surface in a showcase: the SPAA Pulse source has returned HTTP 403 since 2026-11-18 (listings carried over and expiring); real-device mobile, offline and Sync verification (PP-010) is outstanding; total layout shift during page load reaches about 0.18 on some pages. **Decision:** which, if any, are P0 for the showcase.
6. **Schedule.** About six working days (December 4–11) to the proposed freeze, with one active objective at a time. P0 items 1 and 2 above are the likely critical path; P1 items should be expected to slip.
7. **Sprint 02 ("The Newsstand Effect") was never formally closed.** Its shipped work is listed below; its next step (the thin Explore hub before a navigation switch) was never authorised and is now in the Idea Vault. **Decision:** close Sprint 02 as superseded.

## Completed (verified)

| Milestone | Work | Merged |
|---|---|---|
| **Sprint 01: Make discovery dependable** (closed 2026-11-17) | PP-001 sessions (#14), PP-002 pricing (#16), PP-008 Sync safeguards (#18), PP-003 proximity (#21), PP-004 outing budget and timing (#22), close-out smoke check (#20); research and editorial deliverables for PP-005 (#13, #15) and PP-009 (#19, #23) | Production verified at `68186d8` |
| **Screenshot review** | Verification harness (#25), safe screenshot publisher (#26) | Live since `c0f07b0` |
| **Sprint 02: The Newsstand Effect** (shipped work) | PR 0a reproducible builds, PP-011 (#27); PR 1 tokens and typography (#28); PR 2 graphic primitives and style guide (#29) | `b8b39bc` |
| **M1 security and reproducibility** (closed) | #31, #32 | `483ae64` |
| **M2 test harness** (closed) | M2-1 to M2-7 and the personal-data URL fix (#34–#41) | `4c6d9be` |
| **Reliability closeout R1–R4** (complete) | #42–#45 | `49136fa` |
| **Creative slices** | Slice 01 Living Cover art (#47); Slice 02 Make It Yours (#48, #49); Slice 03 Phases 3.1–3.3 (#50–#52) | `8f3c41e` |
| **Creative direction** | Creative direction v1 (#53); Blueprint V2 and architecture assessment (#54) | `3e50d10` |
| **Discovery experience** | D-N thread-node URL hardening (#55); PR 1 discovery foundation (#56); PR 2 editorial content foundation (#57); PR 3 discovery experience, unlisted preview (#58) | `2936d98` |
| **Visual Discovery I: authentic imagery** | Subject and contextual image kinds; Madlib, Game Center Mikado, Nakagin; Chigusa omitted after rights review (#59); late-image test fix (#60) | `e3e8c23` |

## Deferred and on hold

Everything not committed above is in the [Idea Vault](IDEA_VAULT.md), including Visual Discovery II, PR 4–6, Slice 03 Phases 3.4–3.6, the thin Explore hub and navigation switch, browser-based PR previews and creator-authorised imagery.

The open backlog issues stay open and unprioritised: PP-005 #6 (sources), PP-006 #7 (strict editorial validation), PP-007 #8 (recurring calendars), PP-009 #10 (remaining editorial checks) and PP-010 #11 (real-device mobile, offline and Sync review).

Standing principles: prioritise confirmed security and data-integrity defects; no new backend or direct AI orchestration without a demonstrated need.
