# Creative Study 07 — Explore

Two isolated, interactive prototypes for **Explore**: somewhere interesting to spend a slow afternoon, offering subjects outside the owner's Home constellation. This is a creative study, not a production implementation.

- **Isolation.** Nothing here is part of the app build, routes, navigation or data. The study is one self-contained page (`study.html`) that shows either prototype.
- **Unchanged:** Home, Discovery, Pulse, Sync and visual-results policy.
- **Not published:** none of this content appears in Playground.

## Files

| File | Purpose |
|---|---|
| `study.html` | Both prototypes, the shared editorial material and the drawn objects. Open it from a static server at the repo root, so the approved fonts in `src/styles/fonts` resolve. |
| `build.mjs` | Writes self-contained copies with the fonts inlined: `explore-study-a.html` opens on A, `explore-study-b.html` on B. Used for the owner's private preview links. |
| `verify.mjs` | Interaction checks and screenshots, using the Playwright already in the repo. |
| `evidence/` | Mobile (390 px) and desktop (1280 px) captures from `verify.mjs`. |

```sh
node studies/creative-study-07/build.mjs /tmp/s07 && node studies/creative-study-07/verify.mjs /tmp/s07
```

## Shared rules for A and B

- **Same material in both.** Both prototypes render from one `STORIES` array (subject, kicker, title, introduction, teaser, story sections, sources, further reading) and one set of drawn objects.
- **Same story view.** Opening any subject shows the same reading view in both. Only the label of the way back differs ("Back to Explore" in A, "Back to the shop" in B).
- **Equal access.** Every subject is reachable from both browsing views.
- **Addresses.** `#a` and `#b` are the browsing views; `#a-<subject>` and `#b-<subject>` are stories.
- **Returning keeps your place.** The way back, the browser's back button or a swipe back each restore the browsing view, its scroll position and focus on the entry you opened.
- **Study switch.** A dashed control fixed to the bottom corner switches between A and B. It sits deliberately outside the design so it reads as study-only.
- **Excluded:** gamification, tracking, storage, infinite scroll, recommendations and profile changes. The page stores nothing.
- **Shared visual language.** Ultraviolet night ground and paper-white stories. Type: Red Hat Display 900 italic for titles, Newsreader for reading and Unbounded for the wordmark, all approved, self-hosted OFL faces already in the repo.

## Prototype A: Editorial invitation

Someone hands you one thing to read.
- **First screen.** It holds a single featured story: the Ghanaian flour-sack poster drawn large, a kicker, a title in the display face, a two-sentence introduction and one action, "Read the story", with its reading time. The tagline "for a slow afternoon" sets the mood without explanation.
- **Below.** "Or wander somewhere else" is a short contents list of the other five subjects: kicker, serif title, one-line teaser and a small object. It is built like a magazine's contents page, not a feed: no dates, counts, images-first cards or endless list.
- **Feature choice.** The feature is fixed, a deliberate editorial choice, not rotated by an algorithm. The poster is the most immediately arresting object, and its story is the least familiar to the owner's established tastes.
- **Desktop:** the picture takes the left seven columns at full height, the invitation the right five, with the contents list below beside a sticky heading.
- **Phone:** picture, title, invitation, then the list.

## Prototype B: Curiosity shop

Walking into an independent shop and looking around.
- **Layout.** The six objects stand on a composed shop floor at different scales and slight angles. Each has a paper tag with its title and one line of intrigue. There is no reading order and no grid of equal cards.
- **Desktop:** the poster is tall at the left, the radio wide and the record set apart; the chess clock and tape recorder sit lower; the Superstudio landscape runs as a long panel at the foot. The one shop note ("Nothing here is in any order. Pick something up.") fills the quiet corner.
- **Phone:** a staggered six-column composition. Pieces take two-thirds, half or the full width, and their offsets vary.
- **Words.** Instruction is one line ("Look around. Everything here opens."). Affordance comes from the objects themselves: they lift on hover or focus, and the tag title underlines.

Neither prototype is weakened to favour the other. Both use the same objects, copy and story depth.

## Editorial inventory

Mix: two **adjacent** subjects (near tastes the owner has stated), two **unfamiliar** and two **unexpected**. Chess is counted as adjacent through competitive tournament culture and pre-1980 history. Study candidates only, not approved production discoveries.

| Subject | Story title | Relation to the owner's tastes | Drawn object |
|---|---|---|---|
| Ghanaian hand-painted cinema posters | Coming tonight, painted on a flour sack | Unfamiliar (painted signage, graffiti-style artist names) | Flour-sack video-show poster |
| Numbers stations (the additional unexpected subject) | Voices reading numbers into the dark | Unexpected (radio, Cold War, sampled in music and the game Signalis) | Shortwave radio and a one-time pad |
| Superstudio and radical Italian architecture | The grid that was meant to cover the Earth | Unfamiliar | Gridded monolith across a landscape |
| Origins of Detroit techno | Three friends from Belleville and a new kind of dance music | Adjacent (production, sampling, machines) | Record and step sequencer |
| Japanese experimental electronic music (NHK studio) | A broadcaster's laboratory for sounds no one had heard | Unexpected, next to known Japanese music | Tape recorder and oscilloscope |
| Competitive chess (Reykjavík 1972) | The world title moved to a ping-pong room | Adjacent (competitive play, history before 1980) | Chess clock over a board |

## Source record

Every fact in the stories was checked on **9 December 2026** against the pages below, read with browsing tools; quotations are from them. Facts that sources disagreed on, or that could not be confirmed, were left out.

- **Ghana:**
  - Wikipedia, "Ghanaian film poster": flour sacks; artists' names; Extreme Canvas (2000) and Extreme Canvas 2 (2012); Poster House 2019/20.
  - MyJoyOnline, "The unexpected art of Ghana's hand-painted movie posters": generator, VCR and TV on a truck; Heavy J's quotation; 1990s peak; decline from the mid-2000s.
  - The New York Review of Books, "Ghana's handmade movie poster boom": acrylic on recycled flour sacks; noms de plume "with the street style of graffiti artists"; Leonardo's gore and fire; *Baptized by Beefcake*; end of the golden age in the late 1990s.
- **Numbers stations:**
  - NPR, "The shortwave numbers mystery" (2004): no information about the transmitter or audience.
  - War on the Rocks, "Explaining the 'mystery' of numbers stations": one-time pad; groups of five or more; shortwave beyond the horizon; Cuban Five (2001).
  - Wikipedia, "The Conet Project": Irdial-Discs, 1997, four CDs, free downloads; the Wilco "Poor Places" settlement; *Signalis* (2022).
  - Not used: Lincolnshire Poacher details, because the page could not be opened.
- **Superstudio:**
  - Wikipedia, "Superstudio": founding (1966, Florence, Natalini and Toraldo di Francia); Branzi; Superarchitettura; Continuous Monument (1969); MoMA 1972; Fundamental Acts; 1978; Koolhaas, Hadid and Tschumi.
  - MoMA collection, *The Continuous Monument: New York Extrusion Project*, 1969: the extrusion and the reflected sky.
  - Dezeen, Natalini obituary (2020): the "huge grid" quotation; Quaderna (1970), still made by Zanotta; disbanded 1978.
  - Not used: MAXXI's page, which dates the group to 1966–1986, against every other source.
- **Detroit techno:**
  - Wikipedia, "The Belleville Three": Belleville High School; Cybotron with Rick Davis; "Alleys of Your Mind"; the Electrifying Mojo; Kraftwerk, Parliament and Prince.
  - Wikipedia, "Detroit techno": "Clear" (1983); "No UFO's" (1985), "generally considered the first techno production"; "Strings of Life" (1987); "Big Fun" (autumn 1988); *Techno! The New Dance Sound of Detroit* (mid-1988, Neil Rushton); Toffler; Underground Resistance.
- **NHK studio:**
  - Red Bull Music Academy Daily, "Stockhausen in Japan": established 1955; the debt to Studies I and II; the composers; the 1966 visit.
  - Thom Holmes, "Crosscurrents in early electronic music of Japan": tape experiments from 1955; equipment list; *Variations on the Numerical Principle of Seven* (1956); Takemitsu.
  - Wikipedia, "Telemusik": NHK Tokyo, 23 January to 2 March 1966; world recordings and temple music; ring modulation; premiere 25 April 1966; Stockhausen's quotation.
- **Chess:**
  - Wikipedia via Wikiwand, "World Chess Championship 1972": dates; Laugardalshöll; ratings; 12½–8½; first US-born champion; 24 years of Soviet dominance; ABC and WNET.
  - Chess.com, "50-year anniversary: Fischer–Spassky game 3": game 2 forfeit; the back ping-pong room; the camera in blankets; first win.
  - Not used: the Kissinger call and the Slater prize, which were not confirmed.

Further-reading links (Chapman University blog, 99% Invisible, Zanotta, Carnegie Hall timeline, IRCAM, Chess.com, ChessBase) were opened and confirmed to load and cover their subject.

## Imagery provenance

- **No third-party images are used.** Every picture is an original vector drawing, made in code for this study (`OBJ` in `study.html`).
- **Not copied.** No drawing copies a specific artwork, poster, sleeve, photograph or logo. The poster is a generic video-show advertisement in the spirit of the form, with invented lettering ("TONIGHT", "VIDEO SHOW") and an invented creature. The record, radio, tape recorder and clock are generic objects. The Superstudio drawing is a gridded monolith in a landscape, not a reproduction of any collage.
- **Unavailable imagery, flagged rather than used:**
  - The real Ghanaian posters, Superstudio's collages and furniture photographs, and photographs of the Belleville Three, the NHK studio and Fischer–Spassky are all copyrighted or of unverified licence.
  - This environment also cannot download or embed remote images.
  - Any photograph would need a sourced, licence-checked candidate and individual owner approval.
