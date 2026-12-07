# Creative Study 06: specification

The written benchmark. It records **intent**, not pixels: implementation is judged against these principles and the [wireframes](wireframes/), alongside creative review. See [README](README.md) for provenance and for what is illustrative only.

## 1. North star and experience principles

- **A home base with character.** It should be enjoyable to discover, browse, explore personal interests and plan real-world experiences. It should feel like an application: not a newsletter, an admin dashboard or a content aggregator.
- **Structure underneath, freedom on the surface, character everywhere.** Grids, tokens and predictable interaction live under the surface. Visitors should not feel confined by them.
- **Recognition before reading.** An image or object should invite exploration before a paragraph needs to be read. Recognition should be personal (this record, this player, this machine), not just a category (music, games).
- **Finite and voluntary.** No infinite feed, forced sequence, streaks or engagement pressure. Every step after arrival is optional.
- **Culture into life.** Movement from cultural discovery into real local experiences should feel natural, not like switching apps.
- **Ownership.** A first-time visitor should enjoy the owner's Playground and wonder what theirs would look like. For now this is shown through the quality and distinctiveness of the owner's Playground. There is no multi-user or personalisation work.
- **Preserve what works.** Existing functionality isn't removed because the study omitted it.

## 2. Atmospheres: working colour tokens

These are reference values, not production tokens. Contrast was computed with the WCAG relative-luminance formula. Text on images always needs a solid band or scrim, whatever the palette.

**Ultraviolet** (the initial preview appearance; Future Nostalgia):

| Role | Value | Contrast on background |
|---|---|---|
| Background | `#19132E` | — |
| Primary text | `#F5EAFF` | 15.4:1 |
| Secondary text | `#C9B9E5` | 9.8:1 |
| Orchid | `#C39AFF` | 8.0:1 |
| Cyan | `#83E3F1` | 12.1:1 |
| Pink | `#FF83B7` | 7.8:1 (dark text on pink: 7.8:1) |
| Navigation surface | `#100D20` | text 16.4:1, secondary 10.5:1, pink 8.3:1 |

**Daydream** (light, open and personal). Roles are inferred from the package's ordering; confirm when full compositions exist:

| Role | Value | Contrast |
|---|---|---|
| Background | `#E7E5F5` | — |
| Text | `#28213F` | 12.3:1 |
| Accent | `#873D9D` | 5.3:1 |
| Accent 2 | `#3F559B` | 5.7:1 |

**After Hours** (late night, focused and immersive). Its name collides with the existing time-of-day "After hours" (open decision):

| Role | Value | Contrast |
|---|---|---|
| Background | `#10101C` | — |
| Text | `#F3EBFF` | 16.3:1 |
| Pink | `#FF83B7` | 8.3:1 |
| Cyan | `#83E3F1` | 12.8:1 |

**Character, not recolouring:** an atmosphere should eventually change more than colour, such as image treatment, type emphasis and density. Today's production appearances (Studio, Quiet Room, Underground; time of day) are preserved unchanged.

## 3. Typography direction

- **One expressive display face**, self-hosted and openly licensed (approved in principle; final choice by visual review). Heavy, confident and contemporary, with a true italic preferred. It is used as an image partner on cinematic moments, not on every heading.
- **Body text stays IBM Plex Sans** (readable, already in use). Japanese text keeps the existing `jp` stack.
- **Display scale:**
  - phone headlines about 44–60 px on two or three short lines, tight leading (about 0.95);
  - secondary display about 22–28 px;
  - body 14–17 px.
- **Restraint:** uppercase tracked labels at most once per screen; italic only for display; no accenting single words by habit (the accent line in "jazz and space." is a deliberate composition, not a rule).
- **Shortlist** (specimen: [typography-specimen.jpg](typography-specimen.jpg)): Red Hat Display Black Italic (leading), Archivo (expressive alternative), Unbounded (accent only). Evidence is in the [feasibility research §5](../../research/CULTURAL_IMAGERY_FEASIBILITY.md).

## 4. Composition principles

1. **One cinematic lead per screen.** A large image or object, cropped by the frame, meeting the headline rather than boxed beside it.
2. **Asymmetry and overlap.** Varied sizes, slight angles and intentional negative space. No visible grid, and few borders, dividers or cards. Rows are acceptable where the content is a list (My finds).
3. **Content decides the presentation.** A tall portrait, a cut-out object, a crowd and a façade each get a different composition. Working names: `lead-wide`, `square`, `pair`, `trio`, `interruption`, `interlude`, and the collage and object treatments seen in Home and Explore.
4. **Rhythm.** Expressive moments alternate with quieter discoveries. Each issue or screen has an end.
5. **Soft transitions.** Gradients, scrims, brush and arc gestures instead of rules.
6. **Order underneath.** The DOM and reading order follow the editorial sequence, whatever the visual overlap. Tap targets are at least 44 px. Focus is visible. Reduced motion is respected. Text on images sits on a solid band or scrim. Every image has an honest caption and alt text.
7. **Honest imagery.** Subject, contextual, atmospheric and designed objects are always distinguishable. A contextual image never stands in for its subject.

## 5. Screen-by-screen specification

Reading order is numbered on each wireframe. Mobile is the primary design target.

### Home: a finite, image-led cultural entrance ([01](wireframes/01-home.svg))
- **First view:**
  - a cinematic lead subject;
  - a two-line display headline overlapping it;
  - an optional line of categories;
  - a loose collage of two or three tappable subjects at different sizes and angles;
  - "In the mix", leading into the rest of the issue.
- **Below the fold** (not drawn; from the brief and the Living Cover spec):
  - supporting discoveries;
  - one unexpected adjacent discovery;
  - one cultural-to-local connection;
  - a quieter interlude;
  - a glimpse of My finds;
  - a finite ending.
- **Interactions:** tap any subject to open its discovery; Surprise me; local inspiration leads into Go out.
- **Source:** one curated issue (Living Cover), not a random daily pick. Cadence is deferred.

### Discovery: one subject ([02](wireframes/02-discovery.svg))
1. The subject image, full width, with back and save controls on it.
2. A kicker (subject and category), then the editorial title as display type.
3. Two or three lines of concise context.
4. **Keep this** (primary) and **Look closer** (secondary, expands in the page). "Visit the original" and credits stay, as today.
5. Related subjects as images, each with a one-line reason; the row continues off screen.

**Persistence:** Keep this may use existing Drop-backed saves (`'drop'`), after compatibility verification, with persistence communicated clearly. Standalone discoveries would need a new saved kind, which is a Sync contract change and is **not** approved.

### Explore: free wandering ([03](wireframes/03-explore.svg))
- A headline invitation over a collage of subject, contextual and atmospheric panels; each opens a subject.
- An optional "Surprise me".
- No forced sequence: wandering continues from each discovery page.

### Go out: into the real world ([04](wireframes/04-go-out.svg))
- A headline invitation and a cinematic venue image, then a real local place shown as a physical print.
- **Build an outing** opens the existing planner.
- **Ideas in your area** come from existing Local and Pulse data.
- All existing local and outing functionality stays.

### My finds: things worth keeping ([05](wireframes/05-my-finds.svg))
- Headline and image, kind filters, then a calm list with thumbnails; the bookmark keeps or removes an item.
- A **presentation of existing saved items**, with no storage or Sync change.
- **Saved kinds today:** experience, place, website, interest, discovery (meaning a link the visitor added), plan, event, community, drop. Filter chips must map to these. The study's "Anime" chip has no kind behind it.

### Appearance: choose an atmosphere ([06](wireframes/06-appearance.svg))
- Three atmospheres presented as places, not settings.
- Ultraviolet is the initial preview appearance; Daydream and After Hours are swatch-level only.
- Production appearances and their storage are unchanged.

## 6. Navigation intent and provisional route mapping

The four-tab pattern is adopted for the eventual preview (owner, 2026-12-07). Labels are working copy. **No route is removed; old addresses keep working.** Production navigation is unchanged until a separate promotion approval.

| Tab | Purpose | Existing functionality it gathers (routes kept) |
|---|---|---|
| **Home** | The finite cultural entrance | `#/` (today's cover, cover star and directions are replaced only on promotion) |
| **Explore** | Wander between cultural subjects | Discovery pages (`#/preview/living?d=…` today), the Weekly Drop (`#/drop`), Digital (`#/digital`) |
| **Go out** | Real-world experiences | Pulse (`#/pulse`), Local (`#/local`), Plan (`#/plan`), Discover, the experience finder (`#/discover`) |
| **My finds** | Things worth keeping | My Collection (`#/collection`, kept as an alias), Rediscover, Field Notes |
| *Secondary menu* | Everything else | Interests, Backup & Sync, Appearance, and any remaining section. The study's menu icon reflects a real need; search is not implied. |

**Open:**
- which tab is lit on a discovery page (the tab you came from, with Explore for direct links, is the recommendation);
- whether the Weekly Drop sits under Explore or Home;
- desktop navigation.

## 7. Creative acceptance criteria

Passing CI does not establish creative acceptance. The working preview is compared directly with this benchmark and the owner's feedback. If functionality survives but the character is lost, integration is incomplete.

| Test | Passes when |
|---|---|
| **Glance** | Recognisable character without extensive reading |
| **Stranger** | Navigation is understood without explanation |
| **Curiosity** | Visitors explore voluntarily and meaningfully |
| **Flow** | Movement between cultural discovery and practical functionality feels natural |
| **Fun** | Interaction is enjoyable without forced engagement |
| **Return** | It's a place worth revisiting voluntarily |
| **Ownership** | Visitors become curious about their own Playground |

**Review method:**
- Comparative captures follow [MANIFEST.md](MANIFEST.md).
- Measurements are diagnostic only: image share of the first view, words before the first tap, distinct compositions, boxed cards, tap targets, contrast and reading order.
- Tester sessions begin with **unprompted exploration** before any scripted task. They watch whether visitors notice something, explore, understand navigation, follow connections, find practical value, enjoy themselves, and wonder about their own Playground.
- Sessions run on real phones.
