# Creative Study 12: The Living Playground

This is a private, self-contained preview. It builds on Study 10 B (PR #77) and brings Home, Explore and Pulse under one sky that remembers where you have walked.

It is not part of the app build, its routes, its Sync or its storage, and there is nothing to merge into production.

```
node studies/creative-study-12/build.mjs <out-dir>            # → <out-dir>/study-12.html
node studies/creative-study-12/verify.mjs <out-dir>/study-12.html [evidence-dir]
```

## What's in it

- **Sky.** Benchmarks: Workshop IX 11J for atmosphere and 11G for regional progression.
  - Every connected item is a star on deep midnight, joined by hairline silver paths that curve.
  - You can drag, pinch, scroll and zoom. There are zoom buttons, a *Whole sky* button, and keyboard controls (arrows, + and −, 0).
  - A *List* view gives the same places with search.
  - Labels follow a hierarchy and are placed so they never overlap.
  - Following a path moves the camera along it.
  - A path you have walked turns gold and stays gold.
  - A region gets a teal or violet aurora only once you have spent time there, and it grows as you do.
- **Collectibles.** Treatment C: a gold-edged floating card with media, a kicker, a serif name, one line, one action and paths as rows.
  - *Dreamcast* uses approved public-domain photos. *Meet the VMU* switches to the memory unit.
  - *Ma* is the character 間. You can take it apart, and *Hear the pause* plays two tones and a silence you can lengthen. Nothing plays until it is pressed.
  - *Bioluminescence* is water you stir. With reduced motion, each tap leaves one still ripple and nothing animates.
- **Memory.** Stored in `localStorage` under `pp-preview-living:v1`. *Preview tools* can simulate first-visit, early, established and long-term histories. Simulations are held in memory and are never written to storage.
- **Shoebox.** *Keep* works anywhere: Home pieces, Pulse listings, stars, cards and the new room. The Shoebox opens over wherever you are, as polaroids, each noting where it was found, with *Go back to it* and *Take out*. It is not a tab.
- **Home.** The current Weekly Drop edition, chosen by date with production's rule.
  - The cover is a Vertical Neighborhood: the same apartment block each week, drawn at a different hour, with six lit rooms that open the six pieces. Rooms you have read stay lit.
  - Earlier editions sit on a shelf, and the date of the next edition is shown.
  - On 14 December this is No. 05, *Worlds Drawn by Hand*. No. 06, *The Lost Internet*, takes over on 18 December.
- **Explore.** Study 08's exhibition plus a new room, *Stir the water*, which shares the water with the collectible.
- **Pulse.** 18 listings checked on 14 December 2026 against the sources named in each. They are sorted by the visitor's date and leave once they have ended.
  - Filters for energy, company, budget and time.
  - Map and directions links.
  - Three strung-together evenings.

See `MAINTENANCE.md` for how to keep it fresh.

Evidence lives in `evidence/`, written by `verify.mjs`.
