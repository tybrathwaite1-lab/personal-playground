# Creative Study 06: benchmark manifest

This file maps each future preview screen and state to its reference, so that comparative reviews always pair the same things. The IDs are stable: when the preview exists, captures should be named by ID.

## Status of this manifest

- **Routes:** since Assignment 02 the preview exists at `#/preview/playground`, with destinations as `?tab=explore|go-out|finds` (the hash router matches whole paths). Home is built; Explore, Go out and My finds are interim pages that open the current app. Rows marked *not built yet* have no route.
- **Mobile references** are generated images of about 400 × 656 px. Preview captures to compare against them are taken at 390 px (see "For every capture").
- **Desktop references** are outstanding (README, unresolved deliverables).
- **Reference filenames** (`01-home.png` and so on) are the actual names in the private package (README, "The wireframes"), not proposed names.

## Benchmark entries

| ID | Experience | State to capture | Proposed preview route (provisional) | Reference (wireframe; original kept outside the repo) | Look for |
|---|---|---|---|---|---|
| CS06-HOME-1 | Home | First view, Ultraviolet, no interaction | `#/preview/playground` | [01-home.svg](wireframes/01-home.svg) · `01-home.png` | One cinematic lead; headline meets image; collage of 2–3 subjects; "In the mix" |
| CS06-HOME-2 | Home | Full scroll to the finite ending | `#/preview/playground` | *No reference yet*: [SPEC §5](SPEC.md) Home and the Living Cover spec | Varied compositions; unexpected discovery; local connection; interlude; ending |
| CS06-DISC-1 | Discovery | A subject with a cleared subject image, first view | *not built yet* (discoveries open `#/preview/living?d=<id>` for now) | [02-discovery.svg](wireframes/02-discovery.svg) · `02-discovery.png` | Image first; display title; concise context; Keep this and Look closer; related row |
| CS06-DISC-2 | Discovery | Look closer expanded | as above | *No reference*: SPEC §5 | Expands in the page; focus moves sensibly |
| CS06-DISC-3 | Discovery | Kept (Drop-backed), with the persistence message visible | as above | *No reference*: SPEC §5 | Clear statement of where the save lives |
| CS06-DISC-4 | Discovery | A subject with no cleared image | as above | *No reference* | Designed object, not an empty slot; still has character |
| CS06-EXPL-1 | Explore | First view | `#/preview/playground?tab=explore` | [03-explore.svg](wireframes/03-explore.svg) · `03-explore.png` | Free collage; mixed image kinds, honestly labelled |
| CS06-EXPL-2 | Explore | After "Surprise me" | as above | *No reference* | Lands on a real discovery; Back returns |
| CS06-GOUT-1 | Go out | First view | `#/preview/playground?tab=go-out` | [04-go-out.svg](wireframes/04-go-out.svg) · `04-go-out.png` | Cinematic venue; local print; Build an outing; ideas from live data |
| CS06-GOUT-2 | Go out | Build an outing → existing planner | hands off to `#/plan` | *No reference* | Temporary transition acceptable in development; not the final tester experience |
| CS06-FIND-1 | My finds | With saved items across several kinds | `#/preview/playground?tab=finds` | [05-my-finds.svg](wireframes/05-my-finds.svg) · `05-my-finds.png` | Calm list; chips map to real kinds |
| CS06-FIND-2 | My finds | Empty | as above | *No reference* | An invitation to explore, not an error |
| CS06-APPR-1 | Appearance | Ultraviolet selected | *not built yet* | [06-appearance.svg](wireframes/06-appearance.svg) · `06-appearance.png` | Atmospheres as places; production appearances untouched |
| CS06-NAV-1 | Shell | The four-tab bar on each tab, plus on a discovery page | all of the above | All wireframes (bottom bar) | Current tab clear; ≥ 44 px targets; Back behaviour predictable |

## For every capture

- Capture at 360, 390 and 430 px. Once desktop references exist, also capture at 1280 px.
- Use the strict style-guide checks: axe, overflow, contrast, figure shift.
- Place the capture beside the reference in the evidence bundle. The original generated PNGs are compared privately by the owner and ChatGPT; they are not published.
- Record creative judgements separately from measurements. Measurements are diagnostic, not acceptance (SPEC §7).
