# Pulse: the creative reference (Creative Study 09)

**What this is.** The record of Pulse's creative direction and of **Creative Study 09, "The Invitation"**, which the owner evaluated as a successful creative direction (DECISIONS 2026-12-10). The pillar's statement is in [FOUNDATION](../../FOUNDATION.md) §4.

**What this is not.**
- It is not production-ready implementation approval. Integration needs its own brief.
- The study's exact colours are not necessarily final.

## The study

| | |
|---|---|
| Pull request | #73, **open and unmerged by direction**, kept as a reference. Do not merge or delete it. |
| Reviewed head | `05e79d72ba17982f78357c1721f0abec739b6e97`, branch `creative/study-09-pulse` (base `e46482d`) |
| Files | `studies/creative-study-09/` on that branch: `study.html`, `README.md` (rationale, editorial inventory, sources checked 2026-12-09, limitations), `build.mjs`, `verify.mjs`, `evidence/` |
| CI at that head | Check 48401399003, Visual check 48401398489, Style guide evidence 48401399426: all passed |
| Verification | 141 checks at 360–1280 px, including computed WCAG AA contrast, keyboard operation and return position. No real-device test by Claude. |

**What it is.** A finite noticeboard of real possibilities around St. Petersburg and beyond, as of 9 December 2026:
- a radar: rings for when, colours for reach;
- flyer-style invitations in time bands, each with a short human note and practical details;
- an optional, dimming "Narrow it down";
- a clear end.

## Owner evaluation (2026-12-10)

- The atmosphere felt distinctive and stylish.
- Interactivity was engaging without becoming overwhelming.
- Flyers gave the right amount of detail.
- Visitors could read, dismiss or leave for more information.
- Pulse felt like its own experience within Playground.
- Recommendations balanced established interests with unfamiliar possibilities.
- The mix of free and paid experiences was appreciated.
- Variety was considered particularly important.
- The overall creative direction was successful; the exact colours are not necessarily final.

## Pulse editorial principles — *Approved direction*

- Pulse is a cultural radar, not a calendar.
- Discovery comes first; planning is available when wanted.
- Local experiences are important, but geography should not define the limits of possibility.
- Include at-home experiences and global cultural awareness.
- Ordinary experiences can be as worthwhile as extraordinary ones.
- A visitor does not need expertise or deep interest to enjoy an experience.
- Participation should feel approachable.
- Offer spontaneity and anticipation.
- Provide practical information without overwhelming the invitation.
- Interaction should be proportional to intention.

**Variety** is considered across:
- cost;
- commitment;
- familiarity;
- social atmosphere;
- energy;
- geography;
- timing.

These are editorial considerations, **not mandatory quotas**.

## Relation to existing Pulse capabilities

The production **Local Pulse** (`#/pulse`) and **Plan an Outing** (`#/plan`) are unchanged. The planner's future production role remains undecided. Earlier direction (Blueprint V2 §18) preserved existing local discovery, Pulse and outing capabilities, and that still holds.

## Unresolved

- **Sourcing.** No automated sourcing architecture exists for this direction. The study was hand-checked, and one existing Pulse source returns HTTP 403.
- **Freshness and expiry.** A hand-checked board goes stale within days.
- **Accessibility, from review:**
  - dialog focus containment in the details sheet;
  - contrast of dimmed flyers;
  - radar animation behaviour, which stops under reduced motion in the study.
- **Source quality and verification standards** for events.
- **Optional planning:** how and whether the planner relates to Pulse.
- **Production architecture:** routes, data, integration with Home and Explore.
