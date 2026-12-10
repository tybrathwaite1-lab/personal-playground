# Explore: the creative reference (Creative Study 08)

**What this is.** The durable record of the creative direction the owner approved for **Explore** on 2026-12-09 (DECISIONS 2026-12-09). It also records **Creative Study 08**, Explore's primary creative reference. Implementation can be compared against it.

**What this is not.**
- It is not production scope. Integration still needs its own brief and approval.
- It decides neither refresh cadence nor production architecture; both are deliberately left open (below).
- It is not the Creative Blueprint's "Explore" step. In Blueprint V2 §08, *Explore* is one level of progressive disclosure inside the discovery experience ("open the constellation"). The **Explore pillar** recorded here is a separate place in Playground.

## The three pillars

| Pillar | Value | Promise | Led by |
|---|---|---|---|
| **Home** | Belonging | Get into your element. (Was "Make my world feel richer" on 2026-12-09; revised 2026-12-10, see [FOUNDATION](../../FOUNDATION.md).) | Editorial |
| **Explore** | Freedom | Make my world feel bigger. | Experience |
| **Pulse** | Possibility | Give me something worth doing. | Activity |

Discovery is a shared experience across all three, not a fourth pillar.

## Approved philosophy

**Current statement** (Assignment 05, 2026-12-10; [FOUNDATION](../../FOUNDATION.md) §4):

> A world beyond your own. A living cultural exhibition that invites you to encounter the unfamiliar through observation, listening, play and curiosity. Its contents evolve. Its atmosphere remains. There is no prescribed journey and nothing to complete.

**As first approved on 2026-12-09** (preserved):

> **Explore — Freedom.** A living cultural exhibition that invites visitors to encounter the unfamiliar through observation, listening, play and curiosity.

- Encounter before explanation.
- Structure without prescription.
- Curate the environment, not the journey.
- Interactivity is an editorial choice, not a technical requirement.
- Enjoyment must not depend on reading.
- Obscurity and unexpected discoveries are welcome.
- Exhibitions evolve through periodic, partial content refreshes. *(Clarified 2026-12-10: partial periodic rotation is a proposed direction, not an approved schedule or a fixed quota.)*
- No urgency, completion pressure or engagement manipulation.

## Owner evaluation (2026-12-09)

- **Study 08 succeeded** in differentiating Explore from Home.
- **The Detroit techno drum machine was the strongest encounter.** The owner compared it to visiting an interactive science museum as a child: discovering how something works, then being able to play with it.
- **Preserve that sense of wonder without requiring every encounter to be interactive.** Looking (the poster) and reading (the stories) remain valid encounters. Interactivity is chosen per subject, editorially.

## The primary reference: Creative Study 08, "The Exhibition"

| | |
|---|---|
| Pull request | #71, **open and unmerged by direction**, kept as a reference |
| Reference head | `316334885c49a13d181ecd3321f4534de53382e9`, branch `creative/study-08-exhibition` |
| Files | `studies/creative-study-08/` on that branch: `study.html`, `README.md` (creative decisions, encounter inventory, provenance), `build.mjs`, `verify.mjs`, `evidence/` (390 and 1280 px) |
| CI at that head | Check 48372115149, Visual check 48372114687, Style guide evidence 48372114926: all passed |
| Verification | 204 interaction checks at 360–1280 px (`verify.mjs`) |
| Owner preview | A private claude.ai page built from the same file |

**What it established:**
- **One cohesive exhibition, not a feed.** It runs: entrance → a prominent first encounter → smaller encounters in descending scale → short interludes → one pale room that breaks the rhythm → an exit wall ("The exhibition ends here") that offers a way back to every room.
- **Each room leads with its object and a one-line invitation.** Then come a wall caption, an optional story and external resources, in that order.
- **Gallery vocabulary distinguishes Explore from Home.** Dark walls, rooms lit in each subject's colour and museum-style provenance captions do this, while the Ultraviolet palette, the approved typefaces and the wordmark keep it inside Playground.
- **A varied mix of encounter types:**
  - listen and decode (a numbers station and a one-time pad);
  - look closely (a painted poster with guided details);
  - play (oscillators and a ring modulator; a 16-step drum machine);
  - extend an idea (Superstudio's grid across a landscape);
  - step through a moment (Reykjavík 1972).
- **Wayfinding without prescription:**
  - a sticky "Rooms" plan;
  - stories that return to the exact scroll position and focus.
- **Sound only when asked:**
  - no audio before a tap;
  - one sound at a time;
  - silence when the visitor leaves a room, opens a story or hides the page.

**The study's limits:**
- **The rooms are fixed content.** They are not a model of how exhibitions are produced.
- **No sound was heard in verification.** Audio was checked by state (buttons, scheduling, stopping); real listening was the owner's.
- **No real-device test had been run.** Apart from the owner's own use, there is none.

## Design research: Creative Study 07

| | |
|---|---|
| Pull request | #70, **open and unmerged by direction**, retained as design research |
| Research head | `bc8b188ad3b4013beb6d794be13018366825c5fa`, branch `creative/study-07-explore` |
| Files | `studies/creative-study-07/` on that branch: two prototypes, the shared stories, the source record and evidence |

**What it taught:**
- **The editorial invitation (A)** had the better flow, the clearer hierarchy and the stronger invitations, but it felt too close to Home. That raised the risk of Playground becoming an archive of articles.
- **The curiosity shop (B)** felt unintentionally chaotic.
- **What carried forward:** Study 08 kept A's clarity and replaced its article-first structure with a variety of encounters. Study 07's verified stories are reused, unchanged, as Study 08's optional depth.

**Preservation.** Both studies live only on their branches and in their open PRs, which stay unmerged by direction. Their branches should not be deleted while these references point to them. If either PR is ever closed, record its final head SHA here first.

## Open implementation considerations

These are recorded for a future brief. **None is decided here.**

### Accessibility
- **Audio needs a non-audio equivalent.** Every audio encounter needs one that conveys what the sound does, as Study 08's live readout, oscilloscope and playhead began to do. Assistive technologies also need a way to stop all sound.
- **Some controls need fuller accessible equivalents:**
  - custom controls (tuning dials, step grids, sliders that change a picture) need labelled states and keyboard operation, as in the study;
  - zoom-and-caption looking needs a text equivalent of what is shown.
- **Motion and timing:** respect reduced motion; nothing timed should require a quick response.
- **Contrast on coloured walls.** Each room's wall colour is a new surface. Text contrast must be tested against every one, as the existing tokens tests do for production surfaces.
- **Touch targets:** at least 44 px. Sequencer-style grids need their own minimum and a layout that keeps it on 360 px screens.

### Media rights
- **The study's rule should become policy.** Original illustration, live synthesis or verified-licence media only, each labelled for what it is. Historical recordings, artworks and replays are reached by link unless a licence is verified and the owner approves the asset.
- **No fabricated historical material.** No invented recordings, voices or "photographs" presented as real. Demonstrations say they are demonstrations.
- **Related deferred work** (IDEA_VAULT): tap-to-load third-party embeds and commissioned artwork both remain deferred. Either would change what Explore can show.
- **Link checking** has only been done manually, because the build environment has no network. Production use needs a reliable route to check links.

### Mobile audio
- **iOS:**
  - mutes Web Audio when the silent switch is on;
  - suspends audio contexts in the background;
  - requires a user gesture to start sound.

  Visitors need a gentle, non-instructional cue when a room is silent for that reason.
- **Sound is opt-in by principle, not only by browser rule:** no autoplay, one sound at a time, and silence on leaving.
- **Interaction with other audio.** Headphones, Bluetooth latency and other apps' audio (the visitor's own music) all need a decision on how Explore behaves alongside them.
- **Battery and performance** of live synthesis on older phones needs a real-device check.

### Content rotation
- **Approved principle:** exhibitions evolve through **periodic, partial** refreshes, never a full replacement and never a feed.
- **Open questions:**
  - how much changes at a time;
  - whether retired rooms stay findable (an archive versus letting them go);
  - whether returning visitors see what is new without a "new" badge creating urgency;
  - how a refresh relates to the existing scheduled-publication model (`publishDate`, the daily deploy).
- **Undecided:** refresh cadence (below).

### Sustainable editorial production
- **The cost of an interactive encounter.** Each one is a small piece of software: design, code, accessibility, media checks and tests. Interactivity being an editorial choice also means choosing **where it is worth that cost**. Many rooms can be looked at or read.
- **Reuse versus bespoke building.** A small set of reusable encounter types (look closely, listen, play a pattern, extend, step through) could carry many subjects. Whether to build that set, or keep each room bespoke, is part of the undecided production architecture.
- **Every room still needs its editorial record:**
  - verified facts and sources;
  - provenance labels;
  - the same review discipline as the Discovery records (DECISIONS 2026-11-25 onward).
- **Who curates each refresh** (owner, ChatGPT, Claude) and how a room is reviewed before it opens need a workflow decision.

## Deliberately undecided

- **Refresh cadence:** how often exhibitions change.
- **Production architecture:**
  - where Explore lives in the app;
  - how rooms are authored and stored (code, data or both);
  - how they are routed, tested and published;
  - how Explore relates to the existing discovery data and preview routes.

Both await a future brief and owner decision. Nothing in Explore is integrated into production. (Updated 2026-12-10: Pulse has since completed a creative study, Study 09, PR #73, open and unmerged; see the [Pulse reference](../pulse-study-09/README.md). No Pulse production implementation has begun.)

## Closeout (Assignment 05, 2026-12-10)

**Study outcomes:**
- **Study 07** showed that changing the visual presentation of articles did not sufficiently distinguish Explore from Home. The owner preferred aspects of the editorial invitation's flow, but considered neither Study 07 direction the final answer.
- **Study 08** established the stronger direction: a living cultural exhibition built around encounters. The owner particularly enjoyed the Detroit techno drum pattern and compared it to a science museum where learning and play coexist.

**Principles, as consolidated:**
- Encounter before explanation.
- Structure without prescription.
- Curate the environment, not the journey.
- Interactivity is an editorial choice, not a technical requirement.
- Explore should remain interesting even when it does not feel like reading.
- Contents evolve while atmosphere remains recognisable.
- No prescribed journey and no completion mechanic.

**Unresolved concerns:**
- authentic media sourcing and rights;
- accessibility, including **dialog focus containment**;
- real-device audio behaviour;
- sustainable encounter production.

Details of each are in "Open implementation considerations" above.

**PRs #70 and #71 and their branches are preserved.** Do not merge or delete them.

