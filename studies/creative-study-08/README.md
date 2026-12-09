# Creative Study 08 — The Exhibition

One isolated, mobile-first prototype of **Explore as an experience-led cultural exhibition**: five rooms (six encounters), each with something to do before anything to read. This is a creative study, not production implementation, and the creative direction is not final.

- **Isolation.** Built from current `main`, outside the app build, routes, navigation and data.
- **Unchanged:** Home, Discovery, Pulse, Sync and visual-results policy. Nothing is published in Playground.
- **Study 07 is kept separately** for comparison: PR #70, unmerged and untouched.
- **Study 07 material reused.** The stories and the poster drawing are copied into `study.html` unchanged, because PR #70 is not on `main`.

| File | Purpose |
|---|---|
| `study.html` | The exhibition. Open it from a static server at the repo root, so the approved fonts in `src/styles/fonts` resolve. |
| `build.mjs` | Writes a self-contained copy with the fonts inlined, used for the owner's private preview. |
| `verify.mjs` | Interaction checks and screenshots, using the Playwright already in the repo. |
| `evidence/` | 390 px and 1280 px captures: the first screen, the full exhibition and a story. |

```sh
node studies/creative-study-08/build.mjs /tmp/s08 && node studies/creative-study-08/verify.mjs /tmp/s08
```

## Creative decisions

- **One exhibition, not variants.** The visitor moves through a single sequence:
  - an entrance;
  - a prominent first encounter;
  - smaller encounters in descending scale;
  - two short interludes;
  - a clear exit wall, "The exhibition ends here", with a way back to any room.

  It has no feed, no infinite scroll and no completion marker.
- **Encounter before explanation.** Every room leads with its object and an invitation of one or two sentences. The wall caption comes second, the story third (optional, "Read the story · 4 min") and external resources last. A visitor who never reads still tunes a radio, plays two instruments, zooms into a painting, extends a building and steps through a chess match.
- **Hierarchy from Study 07's editorial clarity.**
  - The numbers station is the prominent first encounter: a full-width room with the strongest hook ("Something is transmitting").
  - The poster follows as the largest single image.
  - The sound room pairs two smaller exhibits.
  - The pale Superstudio room breaks the rhythm.
  - Chess closes.
- **Distinct from Home without leaving Playground.** Home is editorial and reading-led. Explore borrows the vocabulary of a gallery: dark walls, rooms lit in each subject's colour (shortwave night, warm sack-cloth brown, oscilloscope teal, one pale architectural room, wood brown), museum-style captions and an exit. Type, Ultraviolet palette and wordmark stay Playground's: Red Hat Display, Newsreader and Unbounded, all approved, self-hosted OFL faces.
- **Intrigue between rooms.** Two interludes ("A broadcaster's studio in Tokyo, 1956…", "Florence, 1966…") are short teasers, not content blocks.
- **Wandering without getting lost.**
  - A slim sticky bar holds the wordmark and a "Rooms" button. It opens a short plan of the five rooms, with one line each on what you can do there, and takes you to any of them.
  - Opening a story keeps the exhibition alive. Returning, by the back link or the browser's back button, restores the exact scroll position and focus.
- **Mobile first.**
  - One column with generous vertical rhythm.
  - Controls are at least 44 px tall. Sequencer pads are at least 36 px on phones; 16 steps wrap into two lines of eight.
  - Sliders have large thumbs and labels state their value.
- **Desktop extends the phone layout rather than redesigning it.** Each object sits beside its caption, and the sound room shows its two instruments side by side.
- **Sound is always opt-in.**
  - Nothing makes a sound until a tap, and no audio context exists before one.
  - Only one sound plays at a time. Sound stops when you leave its room, open a story or hide the page.
- **Excluded:** gamification, metrics, recommendations, rigid media categories and pressure to finish. The page stores nothing.

## Encounters and their actual interaction types

| Room | Invitation | What the visitor actually does | Media | Optional depth |
|---|---|---|---|---|
| Numbers stations | "Something is transmitting" | Turns on a radio, tunes a dial through generated static until an invented station's tones and digits arrive, then subtracts a one-time pad digit by digit to read the message ("TUNE IN TOMORROW") | Original live-synthesised sound; original illustration; real one-time-pad arithmetic | Story, plus real recordings via 99% Invisible and The Conet Project |
| Ghanaian cinema posters | "Coming tonight" | Looks at a large painted poster and zooms into three details (lettering, creature, flour-sack canvas), each with a factual caption | Original illustration | Story, plus real posters via Chapman University and the NYRB |
| NHK Electronic Music Studio | "Tokyo, 1955 onward" (in "Machines that sing") | Plays two sine oscillators, retunes them and switches a ring modulator on and off, with a live oscilloscope drawing the result | Original live-synthesised demonstration of the technique | Story, plus RBMA's "Stockhausen in Japan" |
| Detroit techno | "Detroit, the 1980s" (in "Machines that sing") | Programs a 16-step pattern on kick, clap and hat, plays it and changes the tempo | Original live-synthesised drum machine | Story, plus four real recordings named with information links: "Clear", "No UFO's", "Strings of Life", "Big Fun" |
| Superstudio | "One building, everywhere" | Pushes a gridded monolith further across the land, from a short stretch to past the horizon, and switches landscape (desert, river, city) | Original illustration of the idea | Story, plus the MoMA collage |
| Fischer–Spassky | "The match moved to a ping-pong room" | Steps through five moments, with an illustrated scene and running score for each: game one, the empty chair, the ping-pong room, adjourned, resigned | Original illustrations | Story, plus Chess.com's game-three replay |

Five of the six encounters (numbers, NHK, Detroit, Superstudio, chess) offer engagement beyond opening and reading; the poster offers guided looking. Every subject keeps its full Study 07 story, with sources and further reading.

## Media, rights and provenance

- **No third-party media is reproduced.** Every image is an original vector drawing made for these studies. Every sound is synthesised live in the browser with the Web Audio API; there are no audio files.
- **Labels on every room.** Each says plainly what it is: original illustration, original demonstration, invented station, or "this is not a recording".
- **Historical material is reached only by link.** Nothing is embedded. Real recordings, posters, collages and replays are reached through external links that open in a new tab.
- **The numbers station is invented.** Its frequency (6.84 MHz), tones and digits are invented. The cipher is a genuine one-time-pad calculation on an invented message; no voice is fabricated.
- **The instruments only demonstrate techniques.** The oscillators and ring modulator demonstrate the technique the NHK studio's equipment allowed. The drum machine demonstrates step programming. Neither imitates or claims to be a specific work.
- **Chess scenes are illustrations.** The facts beside them come from the sources.
- **Two sources considered and not used:**
  - An archive.org upload of The Conet Project, because its uploader and licence are unknown. The exhibition links Irdial-Discs' own page and 99% Invisible instead.
  - Unofficial streaming links for the Detroit records, because their rights are unverified. The exhibition links information pages instead: Wikipedia, and Sound on Sound's "Classic Tracks: Model 500 'No UFOs'".

## Sources (checked 9 December 2026)

- **Stories:** as recorded in Creative Study 07 (PR #70, `studies/creative-study-07/README.md`), unchanged.
- **New facts in this study:**
  - Wikipedia, "Clear (Cybotron song)": 1983, Fantasy Records.
  - Wikipedia, "Strings of Life": 1987, Transmat, Rhythim Is Rhythim.
  - Wikipedia, "Big Fun (Inner City song)": 1988, US dance chart number one, UK number eight.
  - Sound on Sound, "Classic Tracks: Model 500 'No UFOs'": April 1985, Metroplex, made at home on a Roland TR-909 and Sequential instruments.
  - Chess.com, "50-year anniversary: Fischer–Spassky game 2": Spassky won game one; game two was forfeited, 2–0. The 2–1 after game three follows from Fischer's win.
  - War on the Rocks: one-time-pad "false addition" and "false subtraction" (digit by digit, without carrying).
- **Recording pages:**
  - Irdial-Discs' Conet Project page: the label's own page, selling the four-CD set.
  - 99% Invisible, "Numbers Stations": an episode page with recordings in the podcast.

## Limitations

- **Audio is checked by state, not by ear.** The automated checks verify sound by its state (buttons, scheduling, the playhead, stopping) because headless browsers can't hear. Real listening is the owner's phone test.
- **iPhone silent switch.** iPhones in silent mode mute Web Audio. If a room seems quiet on a phone, the silent switch is the likely cause.
- **Fonts in the repo copy.** The repo copy loads its fonts from `src/styles/fonts`; the preview copy inlines them.
