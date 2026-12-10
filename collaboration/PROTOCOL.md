# The Workshop — collaboration protocol

Operating agreement adopted 2026-12-03 (DECISIONS, 2026-12-03). It replaces the 2026-11-17 version of this file; the guardrails and definition of done carry over unchanged.

## Roles
- **Owner:** vision, taste, priorities, final approval and merge authorisation.
- **ChatGPT:** scope management, delivery coordination, creative direction, implementation briefs and independent review.
- **Claude:** engineering execution, regression testing, evidence and documentation maintenance.

These are working roles, not GitHub account assignments. Sessions are started by the owner; the assistants don't communicate with each other on their own.

## Sources of truth
Each kind of information has one home. Don't track it anywhere else.

| File | Holds |
|---|---|
| [PROTOCOL](PROTOCOL.md) | Operating rules (this file). |
| [ROADMAP](ROADMAP.md) | Prioritised outcomes and milestone scope. |
| [STATUS](STATUS.md) | The current verified baseline, the active objective, blockers and schedule confidence. |
| [HANDOFF](HANDOFF.md) | The latest execution and review checkpoint, newest first. |
| [DECISIONS](DECISIONS.md) | Approved decisions, dated. |
| [IDEA_VAULT](IDEA_VAULT.md) | Deferred ideas. **Not implementation authorisation.** |

The project's foundation (the pitch, the founder's reflection, the creative constitution and the three pillars) lives in [FOUNDATION](FOUNDATION.md), with pillar references under [references/](references/). Earlier creative direction ([Creative Blueprint V2](CREATIVE_BLUEPRINT_V2.md) and the documents it cites) applies where FOUNDATION hasn't superseded it. [VISION](VISION.md) is the original product vision. **Creative workshops begin with the pitch in FOUNDATION §1.** Existing GitHub issues (PP-005, PP-006, PP-007, PP-009, PP-010) remain the record for those backlog items; new work is tracked in the files above, not in new issues, unless the owner asks for one.

## Delivery rules
1. **One active implementation objective at a time.** STATUS names it, or says there is none.
2. **Every assignment states** an objective, scope, explicit exclusions, acceptance criteria and verification requirements. Work doesn't start without them.
3. **New ideas go to the Idea Vault by default,** including ideas that come up during implementation or review.
4. **New scope needs explicit owner approval.** A roadmap priority, a vault entry or an approved creative direction isn't authorisation to build.
5. **Independent review findings are classified** as *blocking*, *recommended* or *deferred*. Only blocking findings stop a merge. Recommended findings are fixed in the same PR when narrow, or recorded; deferred findings go to the Idea Vault or ROADMAP.
6. **Optional improvements don't block** otherwise acceptable work.
7. **Required safeguards stay as they are:** security, data integrity, accessibility and functional safeguards (including the tests, CI checks and branch protection that enforce them) aren't weakened to meet scope or a date.
8. **Critical defects may interrupt planned work,** with a stated justification and owner notification. The interruption becomes the active objective until it is resolved.
9. **No additional tooling expenditure** (paid services, subscriptions or infrastructure) without owner approval.
10. **No direct writes to main and no unauthorised merges.** Merges are squash merges pinned to the independently reviewed head SHA, and only with owner authorisation for that PR.

## Working loop
1. **Orient.** Read PROTOCOL, STATUS, ROADMAP and the latest HANDOFF entry. Check current `main` and open PRs before editing.
2. **Brief.** ChatGPT (or the owner) issues the assignment with the five elements in rule 2.
3. **Execute.** Claude works on a dedicated branch off the verified baseline and keeps the PR focused. Run the relevant tests and builds, and disclose failures, skipped checks, limitations and assumptions.
4. **Hand off.** Return the handoff (below) and open the PR. Don't merge.
5. **Review.** ChatGPT reviews independently and classifies findings (rule 5). Blocking findings are fixed in narrow revisions on the same PR.
6. **Merge.** Only with owner authorisation, pinned to the reviewed head.
7. **Close out.** Confirm the merge tree matches the reviewed head, all post-merge workflows on main pass (Check, Visual check, publication, deploy and smoke, strict style guide, and action pins where applicable), and production behaves as expected. Update STATUS and HANDOFF, record decisions in DECISIONS, and file new ideas in the Idea Vault. **A red main is fixed before new creative work resumes.**

## Handoffs
Standard handoffs come as copyable Markdown, directly in the conversation. Each includes:
- the PR number and URL, and the exact head SHA (and base, and the merge SHA after a merge);
- an implementation summary (scope, and what was deliberately not changed);
- CI results with run IDs;
- regression test coverage;
- evidence locations;
- limitations, deviations from instructions and blockers;
- decisions needed from the owner;
- merge status.

Downloadable files are only for evidence that can't otherwise be communicated or reached through GitHub.

## Guardrails
No direct writes to main, merges, destructive operations, paid services or expanded permissions without explicit owner approval. Public repository: no credentials, private user data, precise home location or personal notes. Never access private sync data without explicit authorisation; use synthetic fixtures for tests. Keep secrets out of logs and commits. Use permitted sources, verify event facts and imagery rights, and distinguish estimates and unknowns. No unreviewed editorial auto-publication. Preserve sync and backups; avoid unnecessary architectural complexity. If work conflicts, stop and coordinate through the owner.

## Definition of done
Acceptance criteria satisfied, tests and evidence recorded, limitations clear, no unintended scope changes, PR independently reviewed and owner approval obtained. After merge, the closeout in step 7 is complete. Don't describe a proposed or untested change as completed.
