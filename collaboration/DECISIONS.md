# Decision log

## 2026-11-17 — Workshop initialization (proposed for owner review)
- Use existing public application repository as asynchronous coordination surface; documents hold persistent context, GitHub issues track work. Keep private information outside it.
- Keep ChatGPT as strategy/editorial/QA lead and Claude as engineering lead, owner retains approval. No direct API-to-API orchestration.
- Preserve the React/static GitHub Pages architecture and optional private sync; strengthen rather than rebuild.
- Prioritize local discovery reliability and breadth while retaining all three pillars. No productivity mechanics.
- Use branch and PR workflow; no direct main edits. Existing EDITORIAL.md remains publishing authority.
- Keep initial scope documentation-only; open tasks after owner approval. Sprint 01 priorities derived from preliminary audit, subject to revalidation against current main.

## 2026-11-17 — Owner decisions on Sprint 01 engineering findings
- **Fix PP-008 (sync privacy) next**, ahead of PP-003/PP-004. Raised to P1 priority; no active exposure (owner confirmed the sync repository is private).
- **PP-002:** a single dollar amount in a listing with no admission/other cue counts as the price.
- **PP-001:** accepted that merging duplicate listings now keeps the smallest source id, so a merged event's id may change once (a saved Pulse event can lose its link in that one case).
- **PP-008:** approved syncing settings as one entry per field (`settings:<name>`) instead of a single `settings` entry, as part of the sync fix. Old sync files upgrade automatically; devices on the old version keep working.

## 2026-11-17 — Sprint 01 closure
- **ChatGPT approved and the owner merged** all Sprint 01 engineering work: #14 (PP-001), #16 (PP-002), #18 (PP-008), #17 (docs), #20 (close-out and smoke check), #21 (PP-003) and #22 (PP-004, merge `68186d8`). Issues #2, #3, #4, #5 and #9 are closed.
- **Production verified at `68186d8`**, by the post-deploy smoke check and `version.json`.
- **Accepted limitations:** the limitations listed in HANDOFF.md ("Sprint 01 closeout") were accepted with these approvals. None are blocking; each stays a candidate for future work.
- **Sprint 02 priorities** will be agreed jointly by the owner, ChatGPT and Claude before any implementation starts. The open backlog and Sprint 01 follow-ups are recorded unranked.

## 2026-11-17 — Sprint 02 "The Newsstand Effect": owner decisions on the technical assessment
Context: Claude's read-only assessment of the approved creative direction (shared with ChatGPT for independent review). Implementation scope beyond item 1 still follows ChatGPT's review.
1. **Visual verification harness approved.** Browser screenshots plus layout and accessibility checks in CI. Dev-only `playwright-core` and `@axe-core/playwright`. Results are published to a dedicated `visual-results` branch, which needs `contents: write` in that workflow's publish job only. Built as its own PR; merge remains the owner's call.
2. **Fonts:** add one handwriting/annotation face; keep Anton for display (skewed with CSS where needed).
3. **Primary navigation:** Home, Explore, Plan, Pulse, Collection. Everything else stays reachable through the Contents menu, and no existing route is removed. Explore is a thin hub over Discover, Local and Digital. **No search in Sprint 02.**
4. **Japanese labels:** removed from navigation and section names; rare, relevant editorial use allowed.
5. **Rollout:** the new homepage ships first at a preview route and replaces Home only after the owner's real-device review (PP-010).
6. **Illustrations:** ChatGPT directs the art. AI-assisted illustration is acceptable for artwork only, never for anything presented as a real photograph. It's credited as such (e.g. "Illustration (AI-assisted)") and checked for resemblance to existing characters, logos or game sprites. Real places use real, licensed or owner-supplied photos (EXIF/GPS stripped).
7. **Practical pages** (Plan, Collection, Settings and the rest of the Toolkit) stay on the restrained dark ink surface.

## 2026-11-17 — PR #25 review: screenshot publishing withdrawn pending re-approval
- ChatGPT's review (P1) is correct: the owner approved publishing screenshots "to a dedicated branch", but the publish job ran branch-controlled code with `contents: write`, which GitHub grants **repository-wide**. Writing only to `visual-results` was a convention in a script, not a permission boundary.
- The harness is now **read-only**: screenshots and reports are an Actions artifact (14 days) plus a step summary. No job in this workflow can write to the repository.
- A safer publishing design (a `workflow_run` publisher that only ever runs reviewed code from `main` and treats the artifact as data) is proposed in HANDOFF.md. **It requires the owner's explicit re-approval** and a separate review before anything is built.
- The `visual-results` branch created by earlier runs holds only synthetic-fixture screenshots of the current app. It can be deleted at the owner's discretion.

## 2026-11-17 — Safe screenshot publishing (owner: option B)
- The owner approved building a safer screenshot publisher as a **separate, independently reviewed PR** (stacked on #25), kept apart from the design-foundation work. Long-term goal: Claude and ChatGPT can each evaluate visual work with minimal manual coordination by the owner.
- Requirements:
  - privileged code runs only from reviewed default-branch code;
  - artifacts are untrusted data;
  - validate provenance, file types, paths, sizes and counts;
  - reject symlinks, traversal and malformed artifacts;
  - least privilege; never execute artifact contents;
  - synthetic fixtures and public app content only;
  - security regression tests; documented residual risks; branch-protection recommendations.
- **No merge** until ChatGPT's independent security review and the owner's final approval. Design and residual risks: `collaboration/security/visual-publishing.md`.

## 2026-11-18 — Safe screenshot publisher, revision 2 (ChatGPT security review of `fc7000f`)
- **Screenshots are untrusted review material.** Branch code (app, build, package scripts, dependencies) produces them, so the harness-identity check is recorded as a consistency check, not an attestation. Reviewers treat screenshots as claims to verify.
- **Eligibility:** only pushes by an authorized contributor (`AUTHORIZED_ACTORS` in `policy.mjs`, currently the owner's account; changing it is a reviewed change to `main`) to an ordinary development branch are published, and only while that commit is still the branch head. Older runs never replace newer results.
- **Fail closed on the results branch:** the existing `visual-results` content is re-validated on every publish and never checked out. Anything unexpected stops publishing, leaving the branch untouched. As a result, the **legacy `visual-results` branch must be deleted before activation** (it uses the old layout).
- **Before activation, the owner applies the repository settings** in `collaboration/security/visual-publishing.md` (`main` ruleset, read-only default workflow permissions, fork-workflow approval, no Actions secrets) and **deletes the legacy branch**.
- PR #26 stays separate from Sprint 02 work and is retargeted to `main` now that #25 has merged.

## 2026-11-18 — Safe screenshot publisher, revision 3 (ChatGPT re-review of `19b4cfa`)
- **Only complete standard captures are published:** all widths, the 12 app routes, the full keyboard check set and all state records. Partial or diagnostic runs stay artifact-only. **A change to the app's route list must update `STANDARD_ROUTES` in the same PR** (a test enforces this). Older published folders that no longer match are dropped rather than carried forward.
- Synthetic fixtures and credential isolation are **safeguards, not proof** that published imagery contains no personal data. Screenshots remain untrusted review material.

## 2026-11-18 — Sprint 02 authorized; PR #26 verified live
- **Sprint 02 "The Newsstand Effect" is authorized.** Order: PR 0a (PP-011), then PR 1 (accessible tokens and typography), then the approved sequence. The thin functional Explore hub comes before the navigation switch, and the existing homepage stays functional until the owner approves the Newsstand preview.
- **Creative principles** (owner):
  - Consistency in experience; freedom in expression.
  - Creative freedom on the page; predictability in the controls.
  - Bold editorial compositions, expressive color, original artwork and varied edition identities.
  - St. Petersburg is our home, not our entire subject matter.
  - No goals, no quotas: just curiosity.
- **The Issue 09 creative package stays in draft** until its integration phase. No draft editorial content is published.
- **PR #26 live publication verified** by ChatGPT: production `c0f07b0`, publisher run 44343202178, results correctly generated on `visual-results`. Live refusal scenarios are exercised without writing to production results (HANDOFF.md).
- **PP-011 approach:**
  - The lockfile is generated on GitHub's runner (Node 24, npm 11), since Claude can't reach the registry.
  - Workflows use `npm ci` and Node 24.
  - Actions are pinned to full commit SHAs at releases verified to run on node24.
  - **Updating a dependency or action now means updating the lockfile or the pinned SHA in a reviewed PR.**

## 2026-11-18 — Design tokens and type hierarchy (PR #28 review)
- **Approved Newsstand palette** (background / foreground / muted / accent / focus):
  - Cream `#F1E3C6 / #20251F / #53594C / #923219 / #164AB7`
  - Editorial ink `#20251F / #FFF4DB / #C4C8B7 / #F4C632 / #F4C632`
  - Orange `#F47738 / #161A16 / #35231B / #44200D / #20251F`
  - Mustard `#F4C632 / #20251F / #51502B / #70310F / #164AB7`
  - Pink `#E99FB2 / #20251F / #51404A / #762345 / #164AB7`
  - Cobalt `#164AB7 / #FFF4DB / #DCE6FF / #F4C632 / #F4C632`
  - Olive `#A8B56B / #20251F / #394126 / #343D19 / #20251F`
  - Forest `#204E3F / #FFF4DB / #C5D8C7 / #F4C632 / #F4C632`
- **Surfaces:**
  - The Field Guide ink, raised and hunter surfaces are preserved. Editorial ink has its own semantic identity (`surface-editorial`), and the application background is unchanged.
  - Control boundaries use `--control` (≥ 3:1); `--rule` is decorative only.
- **Type hierarchy:** ordinary body 16px; editorial body 17–18px; labels 12–13px; display ≈ 40–56px mobile and 72–112px desktop. Oversized, unusually tight type is for deliberate cover treatments only.
- **Zoom:** rem-based sizing is a design safeguard, not proof of 200% zoom; manual reflow verification remains required.
- **PR 2's handwriting accent:** Caveat Bold, self-hosted via Fontsource with license and transfer-size verification. One handwritten face only, never for essential labels or body copy.

## 2026-11-18 — Graphic primitives and the style guide (PR 2)
- **Decoration and content are separate:** every decorative layer (paper edges, tape, grain, annotations, decorative stamps) renders through one `aria-hidden`, `pointer-events: none` wrapper. Essential text and controls never depend on it.
- **New components use the surface-aware controls and tokens** (`.ui-*`, `text-fg`, `border-control`, …), not fixed Field Guide color utilities.
- **Caveat Bold** (`@fontsource/caveat` 5.3.0, OFL-1.1) is the single handwritten face: decorative only, Latin 700, loaded only with the `Annotation` component.
- **Artwork credits are always explicit** (illustration, AI-assisted illustration, or photo). AI-assisted artwork is never presented as a photograph.
- **Preview routes** (e.g. `#/styleguide`) live outside `ROUTES` and navigation, and are code-split. Their screenshots come from a separate read-only evidence workflow, so the standard screenshot matrix and the publisher's security policy stay unchanged.

## 2026-11-18 — PR 2 accepted; browser-based PR previews (direction only)
- **PR #29 accepted and shipped:** ChatGPT approved it, the owner accepted `2115aca` with zero manual defects, and it was merged as `b8b39bc` and verified in production.
- **Manual acceptance without a local toolchain:** use a GitHub Codespace on the exact PR commit. Confirm the commit with `git rev-parse HEAD`, run the Vite development server (no service worker in development builds), keep the forwarded port **Private**, and never connect Sync.
- **Browser-based PR previews:** a gated Cloudflare Pages upload with Cloudflare Access is **approved in principle, with revisions**, and **deferred**. No infrastructure, secrets, accounts or workflows yet. Requirements before implementation:
  - Verify Access protects the immutable deployment addresses, branch aliases and the root `pages.dev` domain.
  - Reject `_worker.js`, Functions, deployment configuration files, archive traversal and symlinks in uploaded output.
  - Run Wrangler only from a trusted, pinned environment.
  - Reconcile the push-based Check and Visual workflows with preview eligibility, and handle races in workflow completion order.
  - Verify exact-commit artifact provenance and current PR eligibility before publishing.
  - Disable Sync in the underlying implementation, and test that no Sync requests occur.
  - Document that the API token's scope covers the whole Cloudflare account.
  - Evaluate owner-triggered previews as a simpler first iteration.
  - Include the strict style-guide checks in eligibility where applicable.

## 2026-11-18 — M1 maintenance: CI security and reproducibility
- **Least privilege by default:** every workflow sets an explicit read-only default. Write scopes live only on the job that needs them (Pages deploy, the two results publishers), and those jobs run no npm, npx or tsx. `tests/workflow-security.test.ts` enforces this, including job-level overrides.
- **No persisted checkout credentials; tokens only through step-level `env`:** never in `run:` text, URLs, action inputs, or job or workflow env.
- **Write-enabled publication is separated from generation** by an artifact boundary wherever the job also runs third-party code (image scout, as the screenshot publisher already did).
- **Action pins:** `.github/action-pins.json` is the trusted manifest. A pin changes only through a reviewed edit to it, after upstream verification; remote checks report and never update pins.
- **Node 24 via `.nvmrc`** is the single source for CI and local setup.
- **Dependency install scripts are denied by default** (`strict-allow-scripts`). Approving one requires a reviewed `allowScripts` entry with evidence it is needed.
- **The production dependency audit is informational:** an unavailable audit is never treated as clean, and remediation is always a separate reviewed change.
- **Pulse source access restrictions are respected:** a blocked source is reported and carried over until it expires, never worked around.

## 2026-11-19 — Image scout: artifact boundary and retiring the stale branch
- **Untrusted artifacts:** an artifact from a job that ran third-party code is extracted outside the workspace and checked in three fail-closed phases: a checked enumeration; metadata limits before any content read; then signature bytes and JSON syntax. Only allowed files are copied into a clean directory, and only that directory becomes a git repository. Image validation is a signature check, not a full decode, and is documented as such.
- **Retiring the stale branch:** `image-scout` at `cb6b8fe` is an old snapshot of main (0 unique commits) that still carries the pre-M1 privileged workflow. Strategy:
  - The owner deletes **only** `image-scout`; `image-scout-results` stays as the latest scout output.
  - When scouting is next needed, the owner recreates `image-scout` from current `main`, with real briefs.
  - That push is the first real run of the hardened workflow, so it happens only with explicit owner authorization.
  - Claude doesn't delete, push to or recreate either branch.
- **Owner steps to delete only `image-scout`:**
  1. On GitHub, open the repository → **Code** → the branch selector → **View all branches** (or go to `/branches`).
  2. Search for `image-scout`. Two branches will match: `image-scout` and `image-scout-results`.
  3. Confirm the row is exactly `image-scout`, with latest commit `cb6b8fe`.
  4. Click its trash-can icon. Don't touch the `image-scout-results` row.
  5. Check that `image-scout-results` is still listed at `71efe69`, and that the **Actions** tab shows no new "Image scout" run. Deleting a branch isn't expected to start one; if one appears, cancel it and report it.
  - GitHub offers **Restore** right after deletion if the wrong branch was removed.

## 2026-11-24 — Creative direction consolidated: Editorial Strategy v1 and Living Cover Specification v1
- The owner and ChatGPT approved [Editorial Strategy v1](EDITORIAL_STRATEGY_V1.md) ("The library has shelves. Curiosity doesn't.") and [Living Cover Specification v1](LIVING_COVER_SPEC_V1.md) ("One Playground. Many personalities.") as product direction.
- They are direction, not implementation authorisation: Phase 3.4 and any change to application code, data models, ranking, publishing, Sync or workflows still need their own scoped authorisation. Undecided algorithms and privacy policies (for example lead selection, recent-thread continuity) stay undecided.
- `EDITORIAL.md` remains the operational publishing guide for The Weekly Drop; where it differs from Editorial Strategy v1 (listed in HANDOFF, 2026-11-24), the difference is open for an owner decision, not silently reconciled.
- Phase 3.3 (shell atmospheres, PR #52 as `8f3c41e`) verified in production the same day.


## 2026-11-24 — Creative sprint closed: Creative Blueprint V2 is the creative baseline
The exploratory creative sprint is closed: ChatGPT was creative director and independent reviewer, the owner was product owner. The sprint's prototypes explored the magazine, the curiosity shop, the gallery, belonging, a unified experience, the constellation, progressive disclosure, and desktop and mobile layouts.

The owner approved [Creative Blueprint V2, Definitive Edition](CREATIVE_BLUEPRINT_V2.md) as the creative baseline. [Experience Lab 06](references/experience-lab-06/README.md) is its primary interaction reference: reconstructed images and a description, not production requirements.

This is direction, not implementation authorisation. Phase 3.4 and all later feature work are on hold until a revised engineering sequence is approved. The read-only assessment for that is in [ARCHITECTURE_ASSESSMENT_V2](ARCHITECTURE_ASSESSMENT_V2.md).

**Approved creative decisions from the sprint**
- **North Star**, to be preserved in project documentation:
  - *Old internet spirit, modern possibilities.*
  - *Build somewhere worth visiting, not something that demands attention.*
  - *Reveal the connections. Preserve the wonder.*
- **Objective:** somewhere people enjoy visiting, not engagement, time spent, clicks or consumption.
- **Four qualities of one experience** (not modes or destinations): Magazine, Curiosity Shop, Gallery, Hideaway.
- **Three experience pillars:**
  - **The Living Cover**, for anticipation ("What's waiting for me today?");
  - **The Living Constellation**, for association ("What else could this connect to?"), approved as a signature feature;
  - **My Finds**, for attachment ("What has stayed with me?").
  - **The Collection** gives predictable access to the published library.
- **A discovery** is any interesting thing worth sharing, including things not yet categorised. Its page offers:
  - visual presentation where appropriate;
  - concise context;
  - accurate creator and source attribution;
  - access to the original or a primary source;
  - a simple way to keep it;
  - optional deeper observations;
  - meaningful connections.
  Not every element is required.
- **Progressive disclosure:** Enjoy → Associate → Explore → Understand. Each level is optional.
- **Constellation principles:**
  - familiarity is an entrance, not a boundary;
  - connections may cross any subject;
  - connections are never manufactured to add density;
  - documented connections and editorial interpretations must be distinguishable;
  - visitors can explore, expand, recentre and retrace freely;
  - the wider view is optional, and the whole graph is not exposed by default;
  - there are no completion requirements.
- **Deliberately avoided:**
  - infinite feeds and artificial urgency;
  - mandatory onboarding;
  - mood-based categorisation;
  - restrictive personalisation;
  - manufactured connections;
  - unnecessary gamification;
  - literal virtual-space simulations;
  - exposed technical complexity;
  - mediocre content published for volume.
- **The voice is the founder's to begin with,** but the architecture must later support other editorial personalities without a separate app or a hard-coded identity.

**How the blueprint relates to earlier decisions**

Earlier decisions stay in force where compatible. Nothing below is silently reconciled: items marked *needs confirmation* are also listed as open questions in HANDOFF.

| Earlier decision | Blueprint V2 | Effect |
|---|---|---|
| VISION: three pillars, **Go Somewhere** (local), **Do Something**, **Discover Something**. Local discovery in Tampa Bay is a primary use case. | Three *experience* pillars: Cover, Constellation, My Finds. Places are one kind of discovery. Local discovery isn't mentioned. | **Coexists** (confirmed in review, 2026-11-24). The product pillars stay, and the experience pillars sit alongside them. Local discovery, Pulse and the outing tools are preserved; the blueprint doesn't authorise removing them. Their arrangement in navigation after promotion is still open. |
| Editorial Strategy v1, identity: culture magazine, exploratory gallery, personal library | Magazine, Curiosity Shop, Gallery, Hideaway | **Extends** (adds the Curiosity Shop and the Hideaway). |
| Editorial Strategy v1, voice: "confident, curious, expressive, knowledgeable…, occasionally playful" | "curious, confident, knowledgeable, understated and occasionally playful"; "We invite. We don't lecture." | **Clarifies.** "Understated" replaces "expressive" for the writing voice; expressiveness moves to composition. |
| Editorial Strategy v1, balance: about 60/40 archival to current, as guidance. `EDITORIAL.md`: about half archive, a third timeless, some contemporary. | "Balance archival, timeless, contemporary and emerging material without rigid quotas" | **Appears to supersede the 60/40 figure**, and is closer to `EDITORIAL.md`'s categories. *Needs confirmation.* |
| Editorial Strategy v1: open discovery, quality gates, sources, automation path | Same principles (§11) | **Consistent.** |
| Living Cover v1: shared lead; personalisation only in supporting discoveries; lead stable about 5–7 days; layered refresh; no urgency | A shared editorial identity stays recognisable; supporting content may respond to interests; the cover evolves deliberately, "when ready"; it is finite | **Consistent and extends.** Adds a finite cover, content-led composition, and occasional unexpected subjects. The 5–7 day guidance stands unless revised. |
| Living Cover v1: Collection (library), **Saved Discoveries** (personal shelf) | Collection (library), **My Finds** (personal) | **Supersedes the name** "Saved Discoveries" with "My Finds". The app's current **My Collection** is the personal shelf, so naming and navigation are *needs confirmation* (navigation changes need separate authorisation). |
| Living Cover v1: discovery pages with Visit Original, Save and connections | The same, plus *Look closer* and the constellation; "Keep this" for saving | **Extends.** |
| Living Cover v1: returning visitors get subtle continuity; recent-thread continuity needs a privacy decision | "Retrace" the current exploration; no dashboards | **Extends.** Retracing the *current* exploration is approved; persistence beyond it still needs that privacy decision. |
| Living Cover v1 and Slice 03 D3: the original appearance is preserved; atmospheres change presentation only | Same (§10) | **Consistent.** |
| Slice 03 D1–D6 (device-local appearance; separate taxonomy; preserve the default; shell and page consistent; time-of-day atmosphere; Erase later) | Not contradicted | **Stand.** |
| Slice 03 phase plan: 3.4 homepage compositions, 3.5 controls, 3.6 interest-guided discovery (as named in the Phase 3.3 authorisation) | Implementation proceeds incrementally, subject to engineering assessment | **On hold.** It will be replaced by a revised sequence once approved. |
| Slice 02 Make It Yours prototype (look choice, then interests) | "Earlier experiments provide supporting context, not additional mandatory features"; no mandatory onboarding | **Clarifies.** It stays an isolated preview, and any onboarding must be optional. |
| Discovery Engine "Mood" dial and Plan an Outing "Mood" chips, both optional filters (`src/utils/labels.ts`) | "We do not ask visitors to classify their emotional state or define their mood before exploring"; avoid mood-based categorisation | **Preserved for now** (review, 2026-11-24). The existing optional filters stay unchanged. The new experience adds no mood questions or profiling. A future UX review of the existing filters is a separate decision. |

**Review clarifications (ChatGPT, PR #54, 2026-11-24)**
- **The cover.** A cover issue that's identical for everyone is a *first-slice simplification* only.
  - The long-term approach stands: one shared editorial lead, plus supporting discoveries that may be shaped by interests, always leaving room for surprise.
  - Atmospheres change presentation, never selection.
- **Relationships.** Traversal may go both ways, but each relation's authored direction, factual meaning and note are preserved, never implicitly reversed.
  - Reciprocal or differently-worded records between the same pair are independent claims and are kept.
  - Only identical records (same source, target, relation and basis) are duplicates.
- **Hidden preview routes are unlinked, not access-controlled.** Anything in them, including visitor-testing content, must be public-ready and properly licensed.
- **Constellation geometry.** Fixed slots and two rings are initial proposals. Acceptance is about readable labels, accessible relationships, touch targets and mobile use with real titles, not prototype geometry.
- **Publishing gates.** Image rights, verified content and relationship quality are acceptance gates. Link failures get a human decision rather than an indiscriminate automatic block.
- **Security maintenance.** The `ThreadPanel` node-URL hardening is a separate maintenance candidate. It is not a confirmed exploit, since all current URLs are https.

## 2026-11-24 — D-N authorised: thread-node URL hardening (security maintenance)
- The owner authorised D-N as a standalone, preventive maintenance PR. It is not the discovery foundation or Phase 3.4.
- Thread nodes are now validated at build (required fields; https URLs passing `isSafeUrl`), and invalid ones are left out of `drop.json`. `ThreadPanel` renders node links only when `isSafeUrl` passes.
- Link *availability* checks and the content gate (D-D) are unchanged and still open.


## 2026-11-25 — Editorial Room: direction, creator-first policy, Edition 001 shortlist (PR 2)

**Editorial direction: Personal roots, limitless curiosity.**

The Playground has a recognisable editorial perspective without restricting itself to particular subjects, cultures or interests.
- A point of view, not a perimeter.
- The curator should be as open to discovery as the visitor.
- Balance should emerge over time, not be manufactured in every edition.
- Cast a wide scouting net, and select discoveries on their individual merits.
- Connections must be meaningful, never manufactured to satisfy a quota.
- A discovery may stand on its own.
- Categories, geography, historical periods and contemporary representation must not become mandatory editorial quotas. This settles D-L in favour of the blueprint's "balance without rigid quotas": the 60/40 figure in Editorial Strategy v1 is no longer guidance.

**Creator-first policy (approved).**
- Prominent creator recognition and attribution.
- Meaningful pathways to the original work.
- Respect for creator-controlled distribution and usage rights.
- An intention to support and commission independent creators if the project becomes financially sustainable.
- **Not authorised:** any compensation percentage, financial obligation or creator outreach programme.

**Prototype-stage image rule (settles D-A for now).** We are validating the experience, not preparing a commercial launch.
- The existing open-licence safeguards stay. Use only verified, compatible assets, original non-infringing graphics, or deliberately image-free presentation.
- **Never used:** unlicensed artwork, album covers, game screenshots, hotlinked images or copyrighted editorial photography.
- GitHub Pages previews are public even when unlisted. Neither prototype status nor the lack of monetisation overrides these safeguards.
- Missing imagery never keeps an otherwise suitable discovery out.
- **Deferred:** creator outreach, commissions, broader licensing and commercial publication review.

**Engineering decisions in PR 2.**
- **D-B:** option (b). Standalone records live in `content/discoveries/*.json`. They are validated, share one id namespace with Drop items and thread nodes, and join the discovery graph.
- **D-D:** structural link errors fail validation. Whether links work is checked by a report-only command that classifies each link as invalid, permanent, blocked, transient or intentional. A permanent or blocked link needs a recorded `linkReviews` decision before publication. Transient network failures never block CI.
- **D-C, Edition 001's working shortlist:** eleven discoveries, selected by the owner. Twelve was a target, not a requirement.
  - Ten are verified and marked `ready`.
  - SEED Erosion Blocks stays a `draft`: no creator documentation was found.
  - None is published. A publication date is a separate decision.
- **Relationships:** the eight proposed associations are recorded as editorial (interpretive) claims, each authored once. William Onyeabor has none, by design.

**PR 2 revision 1 (independent review, 2026-11-25).**
- **Public data is an explicit allowlist.** Each record is projected field by field, nested objects and arrays included, so editor-only and unknown fields can't ship.
- **Image licences are enforced** against one shared policy list (`src/data/imageLicenses.ts`), which the registry's type also uses. The policy itself is unchanged.
- **Public relations are filtered by availability** on the build date, using the discovery graph's own rule. This is a content publication boundary, not confidentiality.
- **Owner editorial changes:**
  - The jazz kissa ↔ game centers and Nakagin ↔ SEED associations are removed, with no replacements. Six authored relationships remain; five would be available if the ten ready records were published while SEED stays a draft.
  - The Nakagin sentence is approved. Its plural is verified by MoMA (capsule A1305) and SFMOMA (Kurokawa's capsule).
  - Nakagin's destination is now MoMA's collection page for the capsule, because the exhibition has ended.
  - SEED stays a draft.


## 2026-11-25 — PR 3: discovery experience preview

**Preview content mechanism: option A approved by the owner** ([proposal](PR3_PREVIEW_PROPOSAL.md)).
- The ten `ready` Edition 001 records ship in a separate, unlisted file, `public/data/preview/living.json`. Only `#/preview/living` reads it.
- The public file, `discoveries.json`, is unchanged and still holds 0 records. Statuses are unchanged and nothing is published.
- **Amended rule:** `ready` was "never shipped". It is now "never in `discoveries.json`; included in the unlisted preview file".
- Drafts (SEED) and records with unresolved link reviews never ship. The public field allowlist applies, minus `status` and `publishDate`.
- The preview is public to anyone with the URL. That's why only publishable-as-is records may be `ready`.

**Engineering choices in PR 3, for review:**
- **Route:** `#/preview/living?d=<id>`, as the assessment proposed (D-E). Each discovery is a history entry. With no `d`, the page shows the preview's index. Unknown, malformed and unavailable ids share one calm "There's no discovery here" state, so it never reveals whether a draft exists.
- **Relationship labels:** "Documented connection" and "Editorial connection" (changed in review revision 1), in text and distinguished visually. Documented claims are listed first. The section heading is "Follow a thread".
- **Claims read as authored.** Each one is written as a sentence from → to, whichever page it appears on, so it is never reversed.
- **Not built:** "Keep this" (My Finds is PR 6) and "Look closer". No record has a deeper-observation field, and inventing copy would break the content rules. Both remain owner decisions.
- **Image-free by design.** With no licensed image, the title carries the page at full size, with no placeholder. A registry image, when a record names one, leads the page with its credit.

## 2026-12-02 — Visual Discovery I: authentic imagery (owner-approved direction; PR in review)

**Direction recorded:** Creative Blueprint V2 §18 (North Star, creative principles, ownership and curation, cultural and local discovery, kinds of imagery). Earlier principles are preserved.

**Image classification.** The registry (`src/data/images.ts`) now distinguishes:
- `subject`: the actual person, work, object or place, captioned "Photo: <depicts>";
- `contextual`: an authentic example of a broader subject, captioned "Example: <depicts>";
- `venue`: a named local place, captioned "Photo: <place>". Unchanged.
- `illustrative`: the atmospheric kind, captioned "Illustrative photo". Unchanged.

**Rules for subject and contextual photos:**
- They carry `depicts`, which says what the photograph shows, where and when, not what the entry is about.
- They have no subjects or tags, so they're used only where an entry names them explicitly (a Drop item's or a discovery's `image`). Nothing infers them from a tag.
- People and artworks are never registered as venues.
- A discovery's image must be a subject or contextual photo; the validator refuses mood and venue photos.
- An explicit image that is missing or fails to load leaves nothing behind: no placeholder, no tag-matched substitute.

**Captions** now link the licence deed as well as the Commons file page, for every image, with the same visible text.

**Integrated after re-verification:**
- Madlib (subject, Carl Pocket, CC BY-SA 2.0);
- Game Center Mikado for Japanese game centers (contextual, Asanagi, CC0);
- Nakagin Capsule Tower (subject and historical, Kakidai, CC BY-SA 4.0; Japan's freedom of panorama covers buildings).

**Omitted:** Chigusa, for the jazz kissa. A large painted mural by an unidentified artist dominates its upper floors, and Commons' Japan rules allow freedom of panorama for buildings only, not artworks. It isn't cleared confidently, and no substitute was added. Record in [VISUAL_DISCOVERY_I.md](VISUAL_DISCOVERY_I.md).

**Deferred:**
- Edgerton's *Milk Drop Coronet* and the 1963 portrait;
- Strandbeest photographs;
- other Mikado or Nakagin photographs;
- anything permission-based.

Creator-authorised imagery is a promising future policy, not authorised now. The Living Constellation is on hold until the visual improvements are evaluated. Related-discovery thumbnails and a thumbnail variant belong to Visual Discovery II.


## 2026-12-03 — Workshop V: operating agreement, Idea Vault and proposed showcase scope

**Outcome of Visual Discovery I.** PR #59 was merged as `9ea3a00` and PR #60 (a test-only fix for a flaky late-image test) as `e3e8c23`, each by owner authorisation after independent review. The omission of Chigusa is approved: jazz kissa stays type-only. `main` at `e3e8c23` is the verified baseline (STATUS).

**Operating agreement adopted** (full text in [PROTOCOL](PROTOCOL.md)):
- **Roles:**
  - the owner holds vision, taste, priorities, final approval and merge authorisation;
  - ChatGPT holds scope management, delivery coordination, creative direction, implementation briefs and independent review;
  - Claude holds engineering execution, regression testing, evidence and documentation maintenance.
- **One active implementation objective at a time.** Every assignment states an objective, scope, exclusions, acceptance criteria and verification requirements.
- **Ideas and scope:** new ideas go to the [Idea Vault](IDEA_VAULT.md) by default, and new scope needs explicit owner approval.
- **Review findings** are classified as blocking, recommended or deferred. Optional improvements don't block otherwise acceptable work.
- **Safeguards and interruptions:** security, data-integrity, accessibility and functional safeguards are unchanged. Critical defects may interrupt planned work, with justification and owner notification.
- **Spending and merges:** no additional tooling expenditure without approval; no direct writes to main and no unauthorised merges.
- **Handoffs** are copyable Markdown in the conversation. Downloadable files are only for evidence that can't otherwise be communicated or accessed.
- **Sources of truth:**
  - PROTOCOL: rules;
  - ROADMAP: priorities;
  - STATUS: current baseline;
  - HANDOFF: latest checkpoint;
  - DECISIONS: approved decisions;
  - IDEA_VAULT: deferred ideas, not authorisation.

  No duplicate tracking systems.

**Recorded as proposed, pending owner ratification** (ROADMAP):
- December 18 is an internal showcase checkpoint, not a public launch; proposed feature freeze December 11.
- The P0 outcomes, P1 candidates and P2 items listed in ROADMAP. These priorities authorise nothing; approved creative direction and technical dependencies are preserved.

**Raised for the owner** (ROADMAP, "Conflicts and decisions for the owner"):
1. whether the showcase discovery journey is the unlisted preview or includes promotion;
2. what the cultural-to-real-world journey requires, since none exists yet;
3. moving the Living Constellation to P2, which changes the assessed sequence and the place of visitor testing;
4. recording that sequence as approved;
5. which known gaps (SPAA 403, PP-010, page-load layout shift) are showcase P0;
6. schedule;
7. closing Sprint 02 as superseded.

**Interpretation for review:** "avoid duplicate tracking systems" is applied as follows. The existing PP GitHub issues remain the record for those backlog items; new work is tracked in the collaboration files, not in new issues, unless the owner asks.

## 2026-12-03 — Showcase decisions ratified; creative principles; Curiosity to Experience (Creative Build 01, in review)

**Showcase decisions, ratified by the owner** (closeout of PR #61; these resolve the seven questions in that entry):
- December 18 is an internal showcase using the unlisted discovery preview. No public promotion.
- Feature freeze on December 11.
- One curated cultural-to-real-world discovery journey is the next creative objective (now active: Curiosity to Experience).
- The Living Constellation and further Living Cover development are deferred.
- Visitor testing may proceed without them, before the showcase.
- Showcase priorities supersede the previously proposed PR sequence, while preserving technical dependencies and safeguards.
- Real-device mobile usability verification is P0. Broader offline and Sync verification remains outstanding.
- The SPAA source and total layout-shift investigations are deferred unless material defects emerge.
- Visual Discovery II is capacity-dependent.
- Sprint 02 is closed as superseded, with unfinished ideas preserved in the Idea Vault.
- Existing GitHub issues remain authoritative for their backlog items; there is no duplicate tracking system. (This confirms the interpretation recorded in the earlier 2026-12-03 entry.)

**Creative principles** (owner discussion, 2026-12-03; they refine Creative Blueprint V2 and authorise no features):
- Visitor priorities, in order: Discovery → Inspiration → Belonging → Identity.
- The Playground should feel like a familiar personal space that gradually evolves.
- Its long-term purpose is to reflect a person's world: interests, discoveries, experiences and expression.
- The Magazine, Rabbit Hole, Curiosity Shop and Doorway describe natural ways of using the same product, not separate modes or new pages.
- Discovery before customisation; coherence before expansion; permanence without stagnation; inspiration without obligation.

**Curiosity to Experience: decisions made in implementation, for review:**
- **Journey:** Japanese game centers ("Insert coin, find community") → Lowry Parcade & Tavern, home of the Tampa Gaming Dojo, an existing curated, verified place on Local Playground. Chosen over the other curated arcades because the discovery is about the community around the machines, and the Dojo is a recurring local fighting-game community. Jazz kissa, the fallback, was not needed.
- **An editorial association, said plainly.** The note opens "Not a Japanese game center, but a room with some of the same pull", and the page labels it "Editorial connection: a shared spirit, not a shared history." Nothing suggests the arcade reproduces Japanese game-center culture. The note leaves out dates and fees, which change.
- **Verified 2026-12-03 on the venue's own site** (lowryparcade.com):
  - the venue is operating, with events through 29 November 2026 and published hours;
  - the Dojo's monthly tournament ran on 27 September 2026;
  - the next is listed for Sunday 6 December 2026.

  Recorded in the record's `local.source`, `local.verifiedAt` and editorial notes.
- **Data:** an optional `local` field on a standalone discovery record: `{ place, note, source: { label, url }, verifiedAt }`.
  - `place` must be a curated place in `src/data/places.ts` with status `verified`; never a user's own place, never Sync data.
  - The build validates it against the curated list.
  - The field passes through the same explicit allowlists as everything else. The preview file carries it; the public file still ships nothing.
  - The preview's parser drops an unusable invitation whole, keeping the discovery. It applies the validator's limits too (review revision 1): the note within the shared `MAX_LOCAL_NOTE`, and a verification date no later than the preview file's validated `asOf`, never the browser's clock.
- **No new graph node kind, relation type or matching.** The invitation is not a discovery relation; it never enters the discovery graph.
- **Link:** `#/local?place=<id>`, the Local page's existing behaviour, unchanged: the list view, with that card highlighted, opened and scrolled into view. It is an ordinary route change, so Back returns to the discovery.
- **Presentation:** a "Beyond the screen" section after the discovery's own credits, destination and connections. It is quieter than "Visit the original" (a rule, not the accent bar) and uses only existing tokens, so every atmosphere restyles it.
- **Omitted gracefully:** an invitation is left out whole if the place isn't a curated, verified place, or if its note, source or date is unusable.

## 2026-12-03 — Curiosity to Experience merged; The Art of Wandering (Creative Build 02, in review)

**Curiosity to Experience closed:** PR #62 merged as `83e94f7` by owner authorisation, pinned to the reviewed head `7a6e900`. Post-merge CI passed, and production was verified at 1280 and 390 px (STATUS). Kept for later:
- the Lowry Parcade Local card's older verification text (a content correction);
- "This one stands on its own." above the invitation (to evaluate in visitor testing);
- real-device mobile verification, which remains a showcase P0.

**Owner experience findings** (hands-on testing):
- The writing and changing atmospheres are enjoyed, Morning and Afternoon especially.
- The experience feels text-heavy.
- Interactive elements blend into ordinary content.
- It's sometimes unclear where you are or where to go next.
- Night feels dull.
- These issues apply across the Playground, not just the discovery preview.

**Read-only audit (Claude, accepted by independent review):**
- Affordances are often hover-only.
- Metadata and controls share one boxed-caps look.
- On phones, six of eleven sections are shown only as "More".
- Pages end without onward paths.
- After hours made the cover a near-black, nearly colourless surface on a near-black page (1.17:1, saturation 0.09).
- Every page opens on the same template, and Discover and Plan open with forms.

**Approved scope** (narrowed by independent review; owner-authorised):
- Representative surfaces are Home, the Weekly Drop and the Living Discovery preview; shared shell and style effects elsewhere are inspected and documented.
- **Resting interaction cues:** cover lines, direction cards, vibe entries and the Living index.
- **Metadata vs controls:** quiet, unboxed tags; controls stay recognisable; status and warnings stay distinct; no unification of the control systems.
- **Phone orientation:** the current section is identifiable when it has no tab; the menu behaviour and structure are unchanged.
- **Editorial rhythm** on the representative surfaces: hierarchy, spacing and quieter supporting elements, without template redesign or collapsible filters.
- **After hours:** existing approved palette tokens only (forest surface, warm highlights, a contrasting band, a more visible glow); Morning and Afternoon unchanged.

**Deferred** (Idea Vault):
- shared "Keep wandering" endings;
- restructuring the Discover and Plan filters;
- unifying the control systems;
- broader atmosphere propagation;
- additional imagery or content.

**Implementation decisions, for review:**
- **Cues:**
  - Navigation links use the existing arrow (`→` / ArrowRight). Vibe entries use the dice, because a vibe rolls a pick rather than navigating.
  - Cues are decorative (`aria-hidden`), always visible, and only nudge on hover or focus (not under reduced motion). Accessible names are unchanged.
- **Tags:**
  - `.tag` loses its box and gains a small square marker. A tag with its own icon (the Drop's clock, a place status) shows the icon instead.
  - A place's status keeps its words and colour and gains an icon: ✓ Verified, ⚠ Confirm before visiting.
  - The one interactive tag (Field Notes' filter tags) becomes `.tag-button`, keeping a control boundary.
  - The reaction buttons' boundary moves from the decorative rule colour to the tested control colour (≥ 3:1).
- **Phone orientation:**
  - The fifth tab stays "More", a menu button with an unchanged name, state and menu.
  - The section's name appears as plain text beside the wordmark in the top bar ("You are in Local" for assistive technology), and the More button is described by it.
  - Chosen over relabelling the fifth slot, which would have made the menu button look like a direct link.
- **Rhythm:**
  - Home: more space between the sections below the cover.
  - Drop: a hairline-separated action zone in each item, and a rule and more space between items.
  - Living: the index arrows.
  - No copy, catalogue or Japanese identity elements were removed.
- **After hours:**
  - The cover is `forest` and the band `mustard`, both existing tested surfaces.
  - The glow moves into the first screen: mustard from the top corner and orange at the foot.
  - Its strength is capped so that every text pair on the forest cover stays ≥ 4.5:1 across the cover. This is tested from the real CSS.
  - Forest and Afternoon's teal are neighbouring hues. They are told apart by lightness (forest 1.93:1 against the page vs teal 1.46:1), the band (mustard vs cream) and the glow. For creative review.

## 2026-12-07 — The Art of Wandering merged; Creative Study 06 is the benchmark; Creative Integration, Assignment 01

**The Art of Wandering closed:**
- PR #63 merged as `f3079c1` by owner authorisation, pinned to the reviewed head `4e5ae51`; the trees are identical.
- Post-merge deploy and smoke, Visual check, the strict style guide and visual publication passed. Production was verified at 1280 and 390 px (STATUS).

**Operating notes (owner):**
- December 18 is a **progress checkpoint**, not a delivery deadline.
- The December 11 feature freeze is replaced by an **outcome-based freeze**: creative quality takes priority over arbitrary dates.
- The work should stay focused, but there is no rush.

**Read-only assessments:**
1. A creative reconciliation: production presents a set of tools rather than a place; the Living Cover is not yet addressed; there are no technical blockers.
2. A Creative Study 06 integration assessment. ChatGPT accepted it with revisions, and the owner approved the revised delivery approach.

**Creative Study 06 is the primary visual and experiential benchmark** (owner-approved):
- Guiding principle: *Structure underneath. Freedom on the surface. Character everywhere.* Character is the priority, intuitive navigation is non-negotiable, and fun is the measure of success.
- The owner responded positively to:
  - recognisable cultural imagery;
  - Future Nostalgia and Ultraviolet;
  - expressive typography;
  - cinematic, free-flowing compositions;
  - fewer hard lines, repetitive cards and visible grids;
  - persistent mobile navigation;
  - natural exploration between cultural subjects;
  - movement between discovery and real-world activities;
  - the possibility of other people imagining their own Playground.
- It is distinct from the earlier Experience Lab 06 reference.

**Decisions for this phase** (direction; none authorises implementation by itself):
- Original generated reference images stay **outside the public repository**. Annotated, rights-conscious references and written specifications are kept in it ([references/creative-study-06](references/creative-study-06/README.md)).
- **Ultraviolet** is the initial preview appearance. Existing production appearances and functionality are preserved.
- A **self-hosted, openly licensed expressive display font** is approved in principle; the final choice follows visual review.
- The **four-tab navigation pattern** is adopted for the eventual preview. Existing headlines and navigation labels are working copy.
- Begin with **one curated Living Cover issue**. Ongoing editorial cadence is deferred.
- **Scheduled publication boundaries** are preserved.
- **Deferred:** third-party media embeds, creator outreach and commissioned artwork.
- **Persistence:** existing Drop-backed saves may eventually be used, subject to compatibility verification and clear communication of persistence. **No Sync contract changes.**
- No additional spending.

**Revised implementation sequence:**
1. Benchmark preservation and imagery feasibility (Assignment 01, this phase).
2. Ultraviolet shell, navigation and Living Cover entrance.
3. Connected Discovery and Explore experiences.
4. Go out and My finds integration.
5. Cohesion, desktop adaptation and real-device testing.
6. Independent tester evaluation.
7. Separate production promotion approval.

Home moves ahead of Discovery because it is the primary expression of the direction and where the owner felt the greatest disconnect. Temporary transitions into existing production pages are acceptable during development, but are not the intended tester experience. Desktop needs an intentional composition before tester release.

**Verification:**
- All engineering safeguards stay.
- Comparative visual measurements are diagnostic, not acceptance.
- Tester evaluation begins with unprompted exploration before scripted tasks.
- Acceptance uses the Glance, Stranger, Curiosity, Flow, Fun, Return and Ownership tests.
- Passing CI does not establish creative acceptance.

**Assignment 01 authorised:** benchmark preservation and cultural imagery feasibility, as one documentation-only PR. No application source, dependencies, fonts, routes, navigation, content publication, Sync or storage changes. No reference images or unapproved imagery are published or committed. No Living Cover implementation, spending or contact with creators. Do not merge.

## 2026-12-07 — Creative Integration, Assignment 02: The Cultural Entrance (owner approvals)

**Approved by the owner** (relayed by ChatGPT), after the Assignment 02 approval gate:
1. **PR #64** squash-merged, pinned to `62d2d4d` (merged 2026-12-08 as `293d435`; trees identical).
2. **Imagery** (clearance shortlist; evidence in [research §6](research/CULTURAL_IMAGERY_FEASIBILITY.md)):
   - F1 Daigo at Evo 2011: approved, subject to preserved licence-review evidence, accurate identity, attribution, editorial use and share-alike compliance.
   - H1 MF DOOM 2011: approved.
   - H5 Shing02: approved **for small slots only**. No upscaling, no pipeline-wide changes; a designed listening object if the existing infrastructure can't safely accommodate it.
   - H6 Meikyoku Kissa Lion: approved.
   - D1–D3 Dreamcast hardware: approved.
   - F3 Hey arcade: conditionally approved, subject to a documented assessment of incidental third-party artwork; **use the cleared F6 (Mikado) if uncertain**.
   - H4 Madlib and F6 Mikado (already cleared) remain available.
3. **Local imagery:** the designed **Dojo night ticket**. Owner photography can follow later.
4. **Typography:** **Red Hat Display Black Italic** as the expressive display face, **Unbounded** as a restrained graphic accent, IBM Plex Sans for everyday text. Final visual fidelity is subject to browser review.
5. **Desktop direction: After Hours × Studio wall.** An asymmetric, spacious editorial composition: a dominant cinematic Daigo feature, staggered supporting prints, occasional quiet text interludes and a cultural-to-local invitation. Lightweight top navigation on desktop, persistent bottom navigation on mobile. No uniform card grids or enlarged mobile layouts. "A personal cultural room someone might leave open throughout the evening."
6. **Asset acquisition** through the linked computer from verified source pages, with provenance preserved and processing through existing infrastructure. No spending.

**Issue One working theme:** Loops & Combos. Daigo Umehara replaces MF DOOM as the opening feature; MF DOOM remains a supporting discovery. Dreamcast, Madlib, Nujabes and Shing02, Japanese listening culture and the fighting-game-to-local connection are retained.

**Engineering decisions within that scope** (Claude, for review):
- **F3 not used.** The cabinet screens are incidental, but promotional posters with prominent illustrated key art hang above the cabinets, and the pipeline can't crop them out of the stored files. Under the owner's rule, F6 (Mikado) is used instead.
- **The preview's route** is `#/preview/playground?tab=<home|explore|go-out|finds>`. The hash router matches whole paths, so the MANIFEST's provisional sub-paths become a `tab` parameter.
- **The fonts** are self-hosted from the same pinned Fontsource commit as Newsreader (`5a72889`), one file each (14.7 KB and 21.1 KB). They are declared only by the preview's lazy stylesheet.

**Creative revision of PR #65 (2026-12-08), after independent review.** The first version read as a sequence of articles rather than a home base. Revised within the same scope (no new imagery, fonts, dependencies, navigation, Sync, storage or publication changes):
- **Home greets as the Playground:** "Stay curious.", a glance at its breadth, and the issue title as supporting metadata.
- **Entrance wall:** Daigo is featured on a wall with MF DOOM and Madlib and the Dreamcast as neighbours, all within the 390 × 844 first view.
- **Objects are links:** each object and its title are one link (one target, named by the title), with short lines instead of paragraphs. Credits stay separately reachable.
- **Desktop:** the Studio wall, with neighbours sharing rows and much less separation (page height 4,912 → about 3,050 px at 1280).
- **Editorial corrections:**
  - MF DOOM no longer described as never showing his face;
  - no assumed travel time;
  - Dojo facts re-verified against the venue, with a route to upcoming dates;
  - less explanatory copy;
  - a natural ending.

## 2026-12-08 — Creative Integration, Assignment 03: The Connected World

**Authorised by the owner** (brief relayed by ChatGPT), after PR #65 merged as `2d1e405` and was verified in production.

**Creative principles: approved** (they govern every later step; Creative Studies 06–09):
- Character is the priority.
- Intuitive navigation is non-negotiable.
- Fun is a measure of success.
- Reveal the connections. Preserve the wonder.
- Show the magic, not the machinery.
- Curiosity is the interface.

**Approved creative direction, by study:**
- **Study 06** remains the primary visual benchmark.
- **Study 07:** the desktop direction. Expressive spatial composition, especially the After Hours Studio wall: a personal internet space worth leaving open.
- **Study 08:** progressive discovery depth (optional depth, never required) and natural movement between cultural subjects.
- **Study 09:** the **Living Constellation** as a signature experience: a small, local, contextual sky around the current discovery, never a visualisation of the whole library.
- **Natural endpoints** are an explicit requirement: crossroads, quiet corners with one or no further connection, and familiar discoveries met by another path. An endpoint is a place to rest, never an error, a gap or an obligation to continue. No endless recommendations, completion percentages, achievements or streaks. New relationships come only from future curation; no automated relationship generation.

**Provisional (implementation details of this first slice, open to the creative review):**
- star placement;
- line styles;
- labels and copy ("Paths from here", "A quiet corner");
- the trail's presentation;
- the familiarity ring;
- the type-only presentation of thread objects.

**Owner decisions on the read-only assessment (2026-12-08):**
1. **Data source: approved.** Reuse the discovery graph and the public `drop.json`, with the existing New York publication-date logic. No new graph engine, data file, build infrastructure or schema change. Home's Nujabes, Madvillain and Dreamcast objects enter the new experience. Daigo and Lion keep their Living preview destinations for now; the inconsistency is recorded for the cohesion pass. The Nujabes-centred journey is approved.
2. **Relationships: approved as they are.** No new relationships in this assignment; the authored wording and the documented/editorial distinction are preserved. Production Drop thread panels are unchanged. Jazz kissa, game centers and other standalone discoveries can be connected in a separate curation assignment. Natural endpoints are a feature, not a content deficiency.
3. **Saving and Look closer: approved with conditions.**
   - Save uses the existing `drop` saved kind and save path; persistence and Sync round-trip are verified. No Sync schema change and no new saved kinds.
   - No disabled or non-working Save on thread objects.
   - Look closer appears only when there is meaningful additional content, from existing Drop content and sources. No new thread-object copy.
   - A thread object should feel like a small, intentional cultural object, not an article with missing sections. Type-only presentations need deliberate typographic character.
   - The owner's "surface-level" concern stays open for a later editorial depth pass.
4. **Addresses, history and constellation: approved with adjustments.**
   - Addresses are `#/preview/playground?d=<id>`. Every intentional move is a browser history entry, and Back and Forward behave predictably.
   - The in-memory trail is separate from browser history: a revisit may shorten the trail but never rewrites history. There is no persistent exploration tracking. Direct links and reloads work without a trail.
   - At most five stars, only where five meaningful relationships exist; zero to three are valid.
   - The sky is intimate and atmospheric. Stars are directly selectable, with text navigation as well.
   - Relationship explanations are concise, and documented links are told apart from editorial associations without a technical diagram.
   - Familiarity is shown subtly. Placement is deterministic. There are no legends, filters or graph controls, no random rearrangement and no excess animation.
   - Opening the constellation is never required to continue.
   - At an endpoint, the discovery stands on its own, with return navigation and no invented destination.

**Engineering decisions within that scope** (Claude, for review):
- **One graph, one module.** `src/preview/playground/world.ts` is the only Playground module that imports `src/discovery`. It builds the graph from `useDrop()`'s published editions and thread nodes, with today's New York date. Standalone discoveries are not part of this world yet.
- **Stars** are the inner ring of the existing `neighbourhood()`, at depth 1 with an inner limit of 5, in the graph's order (authored order, then incoming).
  - Each star shows one authored note: the centre's own claim if it made one, otherwise the other's.
  - A star takes its basis from the one claim it shows: documented (solid line) or editorial association (dotted line, hollow star). The note, its label and the line always describe the same claim (review of PR #66, revision 1).
- **Look closer starts collapsed on every discovery**, including one returned to with Back: the open state is not carried between discoveries or remembered (review of PR #66, revision 1).
  - Placement is a fixed table per count: a left and a right column with labels at most 30% wide, plus one top-centre position. Labels are clamped to three lines; the full title stays the link's name and appears in the list below.
- **The trail** records the order of arrival (`nextTrail`): arriving at a discovery already on it shortens the trail back to that point; Home starts a new one. It never reads or writes `history`.
  - Behaviour noted for review: after the browser's Back, the trail continues from wherever you are, in arrival order. It is a simplified picture of your path, not a mirror of the history stack.
- **"Familiar" is a faint second ring** on stars seen during this visit (in memory only).
- **Save** is the app's own `SaveButton`, with the same record the Weekly Drop page writes. The preview's footer now says so.
- **Imagery:** only photographs of the subject itself that are already cleared, named explicitly. These are the Issue One photographs of MF DOOM, Madlib, Shing02 (600 px only, ≤ 300 CSS px) and the Dreamcast, plus a Drop item's own image. No illustrative stand-ins: anything else is presented in type. Nujabes uses Issue One's designed listening card.
- **Captions sit on the print**, directly under each photograph, instead of in a grouped credit block. This responds to the owner's feedback on Home and applies here first.
- **Not here:** unknown, malformed and scheduled ids give the same "Nothing by that name here." page.
- **Tests:**
  - Guard tests were updated, not weakened: the discovery-module isolation test, the preview's linkers, the preview's isolation rules (only `useDrop`, only `SaveButton`, only the `drop` kind), url-safety (one new trusted builder and two guarded hrefs), and the scheduled-content test for `?d=` links.
  - The browser harness gained a `touch` option.
  - The strict style guide gained discovery states and a step-by-step journey.

**Owner feedback from the Assignment 02 phone test** (preserved for the cohesion pass; no broad Home redesign in this assignment):
- The Playground is beginning to feel like an application.
- The content feels personally relevant.
- The relationships between subjects are becoming apparent.
- Some asymmetric composition feels forced.
- The Dreamcast placement creates awkward negative space.
- Grouped photo credits read as a disconnected block of text.
- The content feels somewhat surface-level.
- The owner is most interested in the experience after leaving Home.

## 2026-12-08 — Workshop VII, Assignment 04: The Expanding Universe (planning and PR A)

**Planning approved, with binding scope decisions** (owner, relayed by ChatGPT, after two planning reviews):

**Creative principles: approved.**
- Curiosity is the compass. Atmosphere is the reason to stay.
- Every thread must earn its star.
- Interests are starting points, not boundaries.
- Different personal worlds may eventually intersect through shared discoveries.
- Make the playground feel larger without making it feel busier.

**Decisions:**
1. New discoveries are **standalone discovery records**, read by the Playground preview from the existing public `discoveries.json` into the same graph. The production Weekly Drop experience is unchanged, and there is no parallel content architecture.
2. The **five-star cap** stays.
3. A **deterministic curated order for Dreamcast** lives in `world.ts` (`STAR_ORDER`). There is no ranking system and no schema change. It applies only when a discovery has more than five neighbours, so every discovery within the cap keeps today's picture.
4. **Daigo's Home object** will link to Evo Moment #37 once that record is published (PR B).
5. **Lion will not link to jazz kissa**, because Lion is a classical-music kissa. Jazz kissa and Peter Cat are published only with a subject-accurate entry point; otherwise they are deferred.
6. The **Fan Ho ↔ *36th Chamber*** relationship is removed. Fan Ho is kept for a stronger future connection.
7. **Three designed-object templates** (record label, film ticket, arcade marquee) are approved in principle, visually restrained.
   - They are chosen from the record's own fields, never by id: a `work` with no image, tagged film, games or music.
   - Each uses only the title, first credit and year, is decorative (`aria-hidden`), and never copies real artwork.
8. The **preview isolation guard** is updated narrowly: one module (`src/preview/playground/standalone.ts`) may read one public file (`data/discoveries.json`) with a plain GET. Every other guarantee stands: no storage, no other network, no personal app state.
9. **Two focused PRs.**
   - PR A is the engineering foundation, with fixtures, no editorial publication and no change to Home destinations.
   - PR B, the editorial expansion, needs separate authorisation after PR A's review.

**PR A engineering decisions (for review):**
- **Records are checked again on arrival.**
  - Each record goes through the library's own `validateDiscoveryRecord` (the image registry and curated places), and must be `published` with a publish date on or before today in New York. Ids are unique; the first one wins.
  - A missing, unreadable or wrongly shaped file is ignored, and the Weekly Drop world is used alone.
  - Drop ids win an id collision (the graph's existing rule).
- **Standalone records in the template:**
  - The kicker is the first tag and the year.
  - Look closer is always available (every record has a destination) and shows credits with roles, the destination ("Go to …", a new tab) and sources.
  - There is no Save: standalone records have no saved kind in the preview.
- **PR B must reconcile publish dates** with the actual implementation and deployment date, and recalculate reachability against the live graph.

**PR A outcome.** PR #67 was merged as `8313d8e`, pinned to the approved head `44007d5`, by owner authorisation after independent review. Deployment and production checks passed (STATUS).

**PR B engineering and editorial decisions (for review):**
- **Publication dates.** The planned calendar dates were reconciled with the deployment day of PR A (2026-12-08):
  - sixteen records publish on 2026-12-08, including game centers and Nakagin;
  - two on 2026-12-11, when their Drop neighbours (Moebius, *Berserk*) become available;
  - two on 2027-01-01.

  The daily deploy publishes each record on its date. A record dated before the merge ships with the merge deploy.
- **Jazz kissa and Peter Cat are deferred** (decision 5). No subject-accurate entry point exists in Home or the graph. Jazz kissa stays `ready`; Peter Cat is not written.
- **Relationship counts come from the graph.** There are thirty new relationships (twenty-four documented, six editorial), with no connections added to meet a number. *The 36th Chamber of Shaolin* has no outgoing relationship once Fan Ho's is removed. It is reached from *Enter the Wu-Tang*.
- **Reachability** is pinned by tests on the real files: every public standalone record is reachable by visible stars from Home on each publication date.
- **No new images.** The records use type or designed objects. Image candidates need individual approval.

**PR B outcome and closeout (owner, 2026-12-08).** PR #68 was merged as `867bd82`, pinned to the approved head `31cd5e3`, after independent review and a targeted closeout. The closeout made these changes:
- The Evo Moment #37 parry-window figure is removed (sources give six, "about 6–10" and seven frames), and so is the contested round.
- The Rammellzee ↔ MF DOOM association keeps its editorial basis without implying either made his own mask.
- The Jaylib track credits are corrected.

**Accepted verification limitation:** the discovery link checker could not run without network. A manual reading of all 39 source URLs on 2026-12-08 stands in for it. **Assignment 04 is complete.** The project enters a personal usage and observation period. No further assignment is authorised.

## 2026-12-09 — Workshop IX: Explore's creative direction approved (Creative Studies 07 and 08)

**Studies:**
- **Creative Study 07** built two isolated Explore prototypes from the same six verified stories: an editorial invitation (A) and a curiosity shop (B). PR #70, head `bc8b188`.
  - A had the better flow, the clearer hierarchy and the stronger invitations, but felt too close to Home, with a risk of Playground becoming an archive of articles.
  - B felt unintentionally chaotic.
- **Creative Study 08** responded with one mobile-first exhibition of varied encounters: listening and decoding, looking closely, playing instruments, extending an idea and stepping through a moment. PR #71, head `3163348`.

**Owner evaluation:**
- Study 08 successfully differentiated Explore from Home.
- The Detroit techno drum machine was particularly effective, "like visiting an interactive science museum as a child": discovering how something works, then being able to play with it.
- Preserve that sense of wonder **without requiring every encounter to be interactive**.

**Approved (owner):**
- **The three pillars:**
  - Home — Belonging: make my world feel richer.
  - Explore — Freedom: make my world feel bigger.
  - Pulse — Possibility: give me something worth doing.
- **Explore — Freedom:** a living cultural exhibition that invites visitors to encounter the unfamiliar through observation, listening, play and curiosity.
- **Principles:**
  - encounter before explanation;
  - structure without prescription;
  - curate the environment, not the journey;
  - interactivity is an editorial choice, not a technical requirement;
  - enjoyment must not depend on reading;
  - obscurity and unexpected discoveries are welcome;
  - exhibitions evolve through periodic, partial content refreshes;
  - no urgency, completion pressure or engagement manipulation.
- **Study 08 is Explore's primary creative reference.** Study 07 is retained as design research. Both are recorded in [references/explore-study-08](references/explore-study-08/README.md).
- **Both PRs stay open and unmerged** as references. Their branches hold the studies.

**Recorded, not decided:** implementation considerations for accessibility, media rights, mobile audio, content rotation and sustainable editorial production (in the reference).

**Deliberately undecided:** refresh cadence and production architecture.

**Not authorised:**
- merging #70 or #71;
- integrating Explore into production;
- changing application behaviour;
- starting Pulse development.

**Terminology.** Creative Blueprint V2 §08 uses *Explore* for a level of progressive disclosure ("open the constellation"). The Explore **pillar** approved here is a separate place in Playground. The Blueprint text is left as written.

## 2026-12-10 — Assignment 05: creative closeout and foundational philosophy

**Approved (owner).** The creative workshop's outcomes are consolidated into a durable source of truth, [FOUNDATION](FOUNDATION.md). It holds:
- **the pitch and tagline,** verbatim; future creative workshops begin with it;
- **why Playground exists,** a short, non-personal statement of the project's motivation, distinct from the refined philosophy (revised in PR #74 Revision 1, see below);
- **the creative constitution:** personal agency, cultural philosophy and product philosophy;
- **the three pillars:**
  - Home — Belonging ("Get into your element");
  - Explore — Freedom ("Make my world feel bigger");
  - Pulse — Possibility ("Give me something worth doing");
  - with discovery as a shared capability, not a fourth destination;
- **the Constellation's role,** "Home is the expression. The Constellation is the connective tissue.";
- **cohesion,** "Curate for resonance, not uniformity.";
- **intentional evolution;**
- **personalisation** (reflect and expand);
- **project scale.**

**Pillar references:**
- [Home direction](references/home-direction/README.md): the revised direction, with the Weekly Drop evolution and the rotating living cover as **proposed concepts**;
- [Explore](references/explore-study-08/README.md): Studies 07 and 08 closed out;
- [Pulse](references/pulse-study-09/README.md): **Study 09 (PR #73, reviewed head `05e79d7`) recorded as a successful creative direction,** not production-ready implementation approval.

**Supersession map.** History is preserved; each earlier document keeps its text and gains a status note.
- **VISION:** the founding pillars (Go Somewhere, Do Something, Discover Something) evolved into Home, Explore and Pulse. The North Star lines and "No goals. No quotas. Just curiosity." remain.
- **Creative Blueprint V2:**
  - superseded as the top-level structure: the four qualities (§03) and the blueprint pillars (Living Cover, Living Constellation, My Finds);
  - the Constellation becomes connective tissue, not a mandatory related-content mechanism;
  - §08's "Explore" (a disclosure level) stays distinct from the Explore pillar;
  - still in force: creator credit, imagery (§18), transparency, assisted curation with personal authorship (§18) and what we deliberately avoid.
- **Living Cover Specification v1:** "the magazine leads" is refined to *the magazine is how we present it; the personal blog is how we want it to feel*. The rotating cover is a proposed concept, not an approved specification.
- **Editorial Strategy v1:** its identity is refined by FOUNDATION. The publishing gates and open discovery remain.
- **DECISIONS 2026-12-09:**
  - Home's objective changes from "Make my world feel richer" to "Get into your element".
  - Explore's statement gains its 2026-12-10 wording; the first wording is preserved in the Explore reference.
  - "Periodic, partial refreshes" is clarified as a proposed direction, not an approved schedule or quota.

**Unresolved** (FOUNDATION §10):
- navigation, entry behaviour and integration architecture;
- Home presentation;
- Weekly Drop and living cover cadence and architecture;
- personalisation architecture;
- Explore and Pulse production concerns.

**Idea Vault:** the **Shoebox** ("Ephemeral by nature, permanent by choice.") is preserved as a future idea. It is not a pillar, not a roadmap feature and not committed work.

**Engineering debt,** recorded separately in [STATUS](STATUS.md#engineering-debt):
- the intermittent deploy test failure (suspected cause and proposed remediation, not a conclusive diagnosis);
- the visual-results folder limit (acknowledged, non-blocking).

No remediation is authorised.

**Proposed next phase** ([ROADMAP](ROADMAP.md)). A proposed sequence, not approved implementation commitments; each step needs its own brief and owner approval:
1. this closeout's review;
2. an engineering reliability assignment;
3. an integration workshop;
4. a bounded implementation plan;
5. reviewed increments;
6. owner usage;
7. a small trusted-user evaluation with additional distinct Playground profiles.

**Not authorised:**
- production, navigation, schema, pipeline, personalisation, dependency or infrastructure changes;
- test remediation;
- merging or deleting PRs #70, #71 or #73 or their branches;
- deleting archives.

**Privacy revision (PR #74 Revision 1, owner, 2026-12-10):**
- The founder's original reflection is **not kept in this public repository**. It is intended for a separate, private Founder's Archive, which is not created here.
- FOUNDATION §2 now holds a short, non-personal statement of why Playground exists.
- Personal anecdotes (Home's illustrative examples, the Shoebox's origin) are generalized, keeping their creative meaning.
- The pitch, tagline, creative constitution and pillar philosophies are unchanged.
- No Git history was rewritten. Earlier commits of the PR branch remain reachable (see the PR #74 handoff).


## 2026-12-11 — Assignment 06 PR A: discovery test isolation (engineering debt A)

**Root cause (established with evidence):**
- `tests/discovery-preview.test.ts` and `tests/discovery-records.test.ts` both ran `scripts/discoveries/build.ts`, which always wrote `public/data/discoveries.json` and `public/data/preview/living.json`. `npm test` runs test files concurrently in separate processes.
- `writeFileSync` truncates a file before writing it. A test reading while the other test's build was writing could see an empty or partial file, or one built for a different date.
- The original failure (deploy 48393598011, attempt 1) shows exactly this: the second build's `discoveries.json` read was `''`.
- Controlled reproduction on `main` (`6afea75`): 100 single paired runs passed (the race is rare at natural timing); six paired runs at once against one checkout, 15 rounds, failed 50 of 90 runs ("deterministic" with an empty read, "Unexpected end of JSON input", and output for the wrong date).

**Decision:**
- The builder gains an optional `--out-dir DIR`. The default stays `public/data`; inputs are unchanged.
- Each build test uses its own `mkdtemp` directory, removed in `finally` (also on failure). Every existing assertion is kept. The records test no longer rebuilds `public/data` at its end, because it no longer writes there.
- Considered and not chosen: atomic writes (temporary file and rename) would prevent empty reads but not reads of another date's output; serialising the two files or disabling concurrency is excluded by the brief.

**Regression coverage** (`tests/discovery-build-isolation.test.ts`):
- six concurrent builds across three dates, three rounds, each into its own directory, must equal sequential builds, and the real `public/data` files must be untouched;
- the default output path and bytes are unchanged;
- `--out-dir` without a directory is refused;
- no test may run the discovery build from the repository without `--out-dir`.

**Not changed:** production output (byte-identical to `main`'s builder on four dates), CI configuration, concurrency, retries, assertions. Engineering debt B is not started.

## 2026-12-11 — Assignment 06 PR B: visual results retention and historical preservation (engineering debt B)

**Root cause (established):** `publish.mjs` checked `maxFolders` only while importing the existing `visual-results` branch (more than 40 → refuse), never on the tree it wrote. The publish of 2026-12-09 02:57 UTC imported 40 and wrote 41; every later publish refused to import, before retention could run. Retention removed only folders of deleted branches, and all 41 branches exist, so the archive could not recover by itself.

**Owner-approved design (2026-12-11):**
- Output limits: 40 folders, 16,000 files, 1 GiB of logical bytes. Folders leave by replacement, deleted branch, non-standard capture, then deterministic oldest-first eviction. The default branch's and the publishing branch's folders are protected; if they alone exceed a limit, the publish fails closed.
- Import ceilings: 41 folders (exactly the legacy one-folder overflow), 16,000 files, 1 GiB, all checked from the tree listing before content is loaded; each folder bounded by the per-artifact limits before its blobs are loaded.
- Evidence lifecycle:
  - historical evidence (the 41-folder archive at `104c17f`) is preserved by the annotated tag `visual-results-archive/2026-12-11`; it may leave the active archive, by any rule, only after the tag is verified to peel to exactly that commit and to hold identical evidence;
  - routine captures (published later, including newer captures in historical folders' names) may expire;
  - milestone evidence is preserved only by deliberate, owner-authorized annotated tags (`visual-results-archive/<date>-<label>`), never automatically;
  - source code and development branches are untouched.
- No workflow, permission, `HARNESS_PATHS`, ruleset or settings change.

**Preservation tag:** authorized, but Claude's environment refused both a tag push and the REST ref API (network policy, not retried). The owner creates it before PR B merges; until then the fixed publisher fails closed for any historical departure.
