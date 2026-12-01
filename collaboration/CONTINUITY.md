# Continuity and recovery

**Written:** 2026-12-01, while development is paused for a laptop replacement. **Status:** paused. Don't merge PR #58 or start new work until the owner resumes.

## Checkpoint

| What | State |
|---|---|
| `main` | `119e131af3d77753b8dba89f18ab8bdca4542394` (PR #57 merged and verified after merge) |
| Last merged PR | #57, *PR 2: Editorial content foundation* |
| Open PR | #58, *PR 3: Discovery experience* at `ac17a8f55266876ab54cbd84a1b2a528ec275b1b` on `feature/discovery-experience`, waiting for independent review and owner authorisation. All CI checks pass on that exact head. |
| Production | GitHub Pages deploys `main`. The discovery preview (`#/preview/living`) goes live only once PR #58 is merged. |
| Preserved refs | `image-scout-results` at `71efe695af5b565cab0cea81c63f1c7f48ec6731`; `visual-results` holds published screenshot evidence. |
| Next step when resuming | Independent review of PR #58, then owner authorisation, merge, and the post-merge checks described in HANDOFF. |

## Authoritative documents

Read these in order. They live in the repository, and `main` is authoritative except where noted.

1. [STATUS.md](STATUS.md): where the project stands.
2. [HANDOFF.md](HANDOFF.md): the latest engineering handoff. The PR 3 entry is on `feature/discovery-experience` until #58 merges.
3. [DECISIONS.md](DECISIONS.md): every approved decision. The PR 3 preview approval is on the PR #58 branch.
4. [PROTOCOL.md](PROTOCOL.md): roles and the working loop. The owner authorises, ChatGPT reviews independently and directs creatively, and Claude implements one PR at a time and never merges.
5. Direction:
   - [VISION.md](VISION.md)
   - [CREATIVE_BLUEPRINT_V2.md](CREATIVE_BLUEPRINT_V2.md)
   - [EDITORIAL_STRATEGY_V1.md](EDITORIAL_STRATEGY_V1.md)
   - [LIVING_COVER_SPEC_V1.md](LIVING_COVER_SPEC_V1.md)
   - [references/experience-lab-06/](references/experience-lab-06/)
6. Engineering:
   - [ARCHITECTURE_ASSESSMENT_V2.md](ARCHITECTURE_ASSESSMENT_V2.md), which holds the PR roadmap
   - [ROADMAP.md](ROADMAP.md)
   - [AUDIT.md](AUDIT.md)
   - [security/visual-publishing.md](security/visual-publishing.md)
7. Content rules: [../content/discoveries/README.md](../content/discoveries/README.md), [../EDITORIAL.md](../EDITORIAL.md) and [../README.md](../README.md), which includes credentials and costs.

## Where everything lives

| Asset | Location | In Git? |
|---|---|---|
| Code, tests, workflows, docs, content | GitHub `tybrathwaite1-lab/personal-playground`, all branches | Yes |
| Published screenshot evidence | `visual-results` branch | Yes |
| PR descriptions and comments | GitHub only. A copy is in the offline backup. | No |
| Style-guide evidence bundles | GitHub Actions job logs, which expire. A copy of the key ones is in the offline backup. | No |
| Independent reviews (ChatGPT) | ChatGPT conversations. Some were pasted into Claude as attachments, and those are in the offline backup. | No |
| Owner prompts and reference images | The Claude conversation, plus the offline backup | Partly (Lab 06 images are in Git) |
| Personal app data (saved finds, plans, appearance) | Each browser's LocalStorage. Optional Sync goes to the owner's **private** `playground-data` repo. | No, deliberately |
| Sync token | That browser's LocalStorage only. Never exported. | No, deliberately |

**Offline backup:** `personal-playground-backup-2026-12-01` contains a Git mirror bundle of every branch and pull ref with full history, the GitHub metadata, the visual evidence, the owner attachments and SHA-256 checksums. It's kept privately on the owner's Google Drive. Its `MANIFEST.md` explains the layout.

## Accounts and services needed to resume

- **GitHub account `tybrathwaite1-lab`.** It owns the repository, Pages and Actions. Keep two-factor recovery codes somewhere other than the old laptop.
- **GitHub settings that Git doesn't carry**, to recreate if the repository is ever rebuilt:
  - Pages, with Actions as the source;
  - the "Protect main" ruleset on the default branch: no deletion, no force-push, pull request required, required status checks;
  - Actions enabled, with workflow permissions read-only by default.
  - The workflows reference no repository secrets or variables.
- **Claude.** This conversation runs in Anthropic's cloud and is tied to the account, not the laptop.
- **ChatGPT**, for the reviewer and creative-director conversations.
- **Optional Sync:** the private `playground-data` repository and a fine-grained token, which you'd re-create on the new device. Claude never accesses that repository.
- **No local toolchain is needed.** The owner's workflow is browser-based. CI builds with the Node version in `.nvmrc` and `npm ci`. Ongoing cost is $0.

## Recovery procedure

**Normal case (GitHub intact).** Nothing to restore. Sign in on the new device. Open GitHub, this Claude conversation and ChatGPT. Re-read STATUS and HANDOFF, then continue with the PR #58 review.

**GitHub repository lost or damaged.** From the offline backup:

```sh
sha256sum -c SHA256SUMS                                   # 1. check the files
git bundle list-heads git/personal-playground-2026-12-01.bundle | wc -l   # expect 101: 100 refs plus HEAD
git clone --mirror git/personal-playground-2026-12-01.bundle personal-playground.git   # 2. restore every ref
cd personal-playground.git && git fsck --full                      # one dangling commit (9e246e8, PR #58 test-merge) is expected
git for-each-ref --format='delete %(refname)' refs/pull | git update-ref --stdin    # GitHub rejects pull refs
git push --mirror https://github.com/tybrathwaite1-lab/personal-playground.git           # 3. into a NEW, empty repository
```

Then:

4. Re-create Pages (source: GitHub Actions), the "Protect main" ruleset and Actions permissions as listed above.
5. Push or re-run `main` to deploy. Check the smoke test's "deployed commit".
6. Re-open PR #58 from `feature/discovery-experience`. Its description is in `github-metadata/pull-requests/pr-058.md`.

The pull refs stay in the bundle as history. This procedure was rehearsed on 2026-12-01: all 52 branches were restored and every PR head commit was reachable. The only exception was `refs/pull/58/merge`, GitHub's automatic test-merge commit for the open PR, which GitHub regenerates itself.

## Guardrails that still apply

- Never merge without independent review and owner authorisation.
- Don't change `main` directly.
- Don't access `playground-data`.
- Synthetic data only, and no credentials in the repository.
- Don't run or recreate image-scout.
- Don't weaken tests or the visual publisher's security policy.
