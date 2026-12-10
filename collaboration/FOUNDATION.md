# Personal Playground — Foundation

**The project's source of truth for what Playground is and why it exists.** Consolidated in Assignment 05 (owner-approved creative direction and documentation, 2026-12-10; DECISIONS 2026-12-10).

**Start every creative workshop here,** with the pitch below.

**This is not implementation authorisation.** Navigation, entry behaviour, integration architecture, personalisation architecture and content cadence are all unresolved (§10). Each build still needs its own brief and owner approval ([PROTOCOL](PROTOCOL.md)).

**How to read this document.** Every section is marked with what kind of statement it is:

| Mark | Meaning |
|---|---|
| **Foundational** | Enduring principles. Future editorial, creative and engineering decisions answer to these. |
| **Approved direction** | Owner-approved creative direction. Direction, not a specification or a build plan. |
| **Proposed concept** | A promising idea the owner has put forward. Not approved as a design or a schedule. |
| **Illustrative** | Examples that show the intended feeling. Not requirements. |
| **Unresolved** | Deliberately left open for a later workshop or brief. |

Engineering debt is kept separately, in [STATUS](STATUS.md#engineering-debt). Future ideas outside the roadmap are in the [Idea Vault](IDEA_VAULT.md).

---

## 1. The pitch — *Foundational*

> I'm building something called Personal Playground — your own little corner of the internet, built around what you love, what you might discover, and how you want to spend your time. I want to bring back some of that feeling the internet used to have, where you could stumble across something interesting and get lost in it simply because you were curious.

**Tagline:**

> Somewhere to go when you have nowhere in particular to be.

The pitch explains what we are building. The foundational philosophy (§3) explains why.

## 2. Why Playground Exists — December 10, 2026

*The founder's original reflection, preserved verbatim as a historical record of the project's motivation. It is not an implementation specification or a public-facing marketing statement, and it is kept distinct from the refined philosophy in §3.*

> Your Playground reflects your taste, not ours. It helps you expand your world without telling you what your world should be. This is kinda what ive been trying to articulate. its not about whats viral or what another user may think. its about you. its not about flooding you with more of what you already know in semi different ways because thats just noise. its about connecting dots you didnt even know existed. its not about telling you what to do, its about letting you know that theres shit out there if you wanna go experience it. or you can just do nothing if thats what you want.
>
> i just feel like the internet has slowly started becoming the source of truth for what you should care about, how you should think, the best this, the worst that. spammy, click baity, way too objective
>
> haha this is rant but the idea is in there somewhere

## 3. The creative constitution — *Foundational*

These principles emerged from the owner-led workshop. They guide future editorial, creative and engineering decisions.

### Personal agency

- Your Playground reflects your taste, not ours. It helps you expand your world without telling you what your world should be.
- Your interests are a starting point, not a boundary.
- Curiosity should be encouraged, never exploited.
- Experiences should be offered, not prescribed.
- Your time belongs to you.
- Doing nothing is a valid outcome.

### Cultural philosophy

The central principle:

> We're not rejecting popular culture. We're rejecting popularity as the measure of personal value.

- Obscurity isn't a virtue. Popularity isn't a flaw. Personal significance is what matters.
- Playground should have editorial judgment without being judgmental about taste.
- There is no preferred cultural identity or hierarchy of interests.
- Mainstream, niche, ordinary, unusual, nostalgic and contemporary interests deserve equal editorial care.
- Playground should not attempt to make visitors more cultured, sophisticated or interesting.
- Cultural taste is subjective; factual accuracy is not optional.
- Documented relationships must remain distinguishable from editorial connections.

### Product philosophy

| Conventional optimization | Playground priority |
|---|---|
| Time spent | Time well spent |
| Click-through rates | Meaningful curiosity |
| Content volume | Relevance and resonance |
| Popularity | Personal significance |
| Constant novelty | Intentional evolution |
| User retention | A genuine desire to return |
| Predicting behavior | Expanding possibilities |

**These are qualitative design principles, not analytics requirements.** Nothing here adds measurement.
- A visitor who discovers an album, leaves Playground and spends the afternoon listening to it has had a successful experience.
- A visitor who appreciates an image without clicking anything has also had a successful experience.

**This is not a prohibition on algorithms, popular content or useful personalisation.** The distinction is whether a mechanism serves the visitor or tries to capture their attention.

## 4. The three pillars — *Approved direction*

Playground has three experiential pillars. **Discovery is a shared capability across all three, not a fourth destination.**

| Pillar | Value | Emotional objective | Visitor sentiment |
|---|---|---|---|
| **Home** | Belonging | Get into your element. | I'm enjoying being me. |
| **Explore** | Freedom | Make my world feel bigger. | I'm curious about what else is out there. |
| **Pulse** | Possibility | Give me something worth doing. | I'm excited about what I could go experience. |

### Home — Belonging

Home is a personal cultural space that helps visitors spend more time with the things they love. It accommodates different sides of their identity, whether reflective, creative, energetic or simply comfortable.

It offers familiarity without stagnation, curiosity without obligation and expression without explanation.

The content can change. The feeling should remain.

The full revised direction, with its proposed concepts, is in the [Home direction reference](references/home-direction/README.md).

### Explore — Freedom

> A world beyond your own. A living cultural exhibition that invites you to encounter the unfamiliar through observation, listening, play and curiosity. Its contents evolve. Its atmosphere remains. There is no prescribed journey and nothing to complete.

**Primary creative reference:** Creative Study 08 (PR #71). **Design research:** Study 07 (PR #70). Both are in the [Explore reference](references/explore-study-08/README.md).

### Pulse — Possibility

> A living cultural radar that makes the world feel worth stepping into. It connects you to experiences near and far, familiar and unfamiliar, extraordinary and ordinary. It encourages spontaneity, creates anticipation and makes participation feel approachable. It doesn't demand a plan, a purchase, expertise or even participation. Sometimes it gives you something to look forward to. Sometimes it gives you somewhere to go. Sometimes it simply reminds you that there's life happening around you.

**Successful creative direction:** Creative Study 09 (PR #73). It is not production-ready implementation approval. Details are in the [Pulse reference](references/pulse-study-09/README.md).

## 5. The Constellation's role — *Approved direction*

> Home is the expression. The Constellation is the connective tissue.

**What it is.**
- The Constellation provides meaningful connections beneath the experience. Visitors may follow those threads when curiosity strikes, or ignore them entirely.
- An item may be enjoyed on its own, without further exploration.
- Its purpose is to connect dots visitors did not know existed, not to produce endless variations of their established interests.

**What it must not become.** A mandatory related-content mechanism attached to every item.

**Kept distinct:** documented cultural relationships and editorial associations, as the existing data model already does with `fact` and `editorial`.

**No implementation change.** The current Constellation implementation stays as it is.

## 6. Cohesion across the pillars — *Foundational*

> Curate for resonance, not uniformity.

- The three pillars stay distinct while feeling like expressions of the same cultural space.
- Occasional overlap between pillars is desirable when it is editorially meaningful.
- Identical layouts, content formats or visual treatments are not forced merely for consistency.
- The reference is the cohesion of a good curator or DJ: different material can belong together without becoming interchangeable.

**Shared qualities:**
- Atmospheric.
- Editorial.
- Direct.
- Genuine.
- Mobile-first.
- Expression without explanation.
- A private room you can choose to open.

Editorial identity remains particularly important.

**Unresolved:** navigation, entry behaviour and integration architecture. They are not finalised here.

## 7. Intentional evolution — *Foundational*

> Everything new should have a reason to be there. Nothing needs to change simply because time has passed.

- Playground occupies a middle ground between stagnation and arbitrary novelty.
- Beauty, humour, nostalgia, fun, curiosity and appreciation are all valid editorial reasons for including something.
- Visitors define their identity and preferences. Playground exercises editorial judgment within that relationship without silently redefining who they are.

No new recommendation algorithms, engagement tracking or content-generation systems are introduced by this direction.

## 8. Personalisation — *Approved direction; architecture Unresolved*

The objective is not to define universally good taste. It is to **reflect and expand** the visitor's own taste.
- **Reflection** celebrates existing interests.
- **Expansion** reveals dimensions and connections the visitor may not have encountered.

**Avoid:**
- popularity-driven cultural judgment;
- repetitive recommendations;
- excessively narrow interest bubbles;
- silently redefining a visitor's identity based on clicks;
- requiring constant feedback to train the experience;
- mandatory customisation or maintenance.

**Not assumed:** that the owner's interests represent those of future visitors.

**Unresolved:** personalisation architecture.

## 9. Project scale — *Approved direction*

The project remains a low-cost passion project. The goal is:
- a highly functional proof of concept;
- then a small number of distinct builds that show the experience can reflect different individuals.

We don't prematurely design a commercial-scale platform. The next-phase sequence is in [ROADMAP](ROADMAP.md).

## 10. Unresolved decisions

- **Navigation and integration:** entry behaviour and integration architecture across Home, Explore and Pulse.
- **Home:** presentation; Weekly Drop feature count, cadence, scheduling and architecture; the living cover's presentation and architecture.
- **Personalisation:** architecture, and how shared cultural knowledge may support multiple visitors without identical selections.
- **Explore:** refresh cadence and production architecture; media sourcing and rights; accessibility, including dialog focus containment; real-device audio; sustainable encounter production.
- **Pulse:**
  - sourcing, freshness and expiry;
  - source quality;
  - accessibility: dialog focus, dimmed-state contrast;
  - radar animation behaviour;
  - optional planning;
  - production architecture.
- **The Shoebox:** whether it exists at all, and every aspect of it if it does ([Idea Vault](IDEA_VAULT.md)).

## How this relates to earlier documents

Nothing is erased. Earlier documents keep their text and carry a short status note pointing here. Where they conflict, the newer direction supersedes them, as recorded in DECISIONS 2026-12-10.

| Earlier document | What evolved |
|---|---|
| [VISION](VISION.md) | **Founding pillars.** The founding pillars (Go Somewhere, Do Something, Discover Something) evolved into Home, Explore and Pulse, with discovery as a shared capability. **Still in force:** the North Star lines, "No goals. No quotas. Just curiosity." and the commitment never to invent listings. |
| [Creative Blueprint V2](CREATIVE_BLUEPRINT_V2.md) | **Four qualities and three blueprint pillars.** The four qualities (Magazine, Curiosity Shop, Gallery, Hideaway) and the blueprint's pillars (Living Cover, Living Constellation, My Finds) are superseded as the top-level structure by Home, Explore and Pulse. **The Constellation** becomes connective tissue rather than a destination (§5). **The Living Cover** becomes a proposed rotating emphasis within Home. **The term Explore:** §08's "Explore" (a disclosure level) is distinct from the Explore pillar. **My Finds and the Collection** keep their place; the Shoebox (Idea Vault) is a separate, unapproved idea. **Still in force:** creator credit, imagery rules (§18), transparency, assisted curation with personal authorship (§18), and what we deliberately avoid. |
| [Living Cover Specification v1](LIVING_COVER_SPEC_V1.md) | **The cover leads.** "The magazine leads" and "the magazine is the presentation" are refined: *the magazine is how we present it; the personal blog is how we want it to feel.* The rotating cover is a proposed concept, not an approved specification. |
| [Editorial Strategy v1](EDITORIAL_STRATEGY_V1.md) | **Identity.** The identity "an independent culture magazine, an exploratory gallery and a personal library" is refined by the personal-blog influence on Home and the three pillars. **Still in force:** publishing gates (accuracy, sources, attribution, rights, functioning links) and open discovery. |
| DECISIONS 2026-12-09 | **Home's objective.** "Make my world feel richer" became "Get into your element". **Explore's statement** gained the wording above. Explore's principles are unchanged. |
