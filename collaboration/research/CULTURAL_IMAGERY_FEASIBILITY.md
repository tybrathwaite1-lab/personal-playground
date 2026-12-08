# Cultural imagery feasibility, Issue One and typography (Creative Integration, Assignment 01)

**Research only.** No image or font was downloaded into the repository, committed, published or deployed. image-scout was not run. Nothing here is an approved asset, a publication decision or implementation scope. Every candidate still needs the per-image review described in [VISUAL_DISCOVERY_I](../VISUAL_DISCOVERY_I.md) before any use.

**Researched:** 2026-12-07, against `main` at `f3079c1`. Licence, author, date and resolution come from the Wikimedia Commons API (`imageinfo` and `extmetadata`) and each file's licence templates, read on that date. Font facts come from Google Fonts' `METADATA.pb` and the Google Fonts CSS API on the same date.

**Scope of the search.** The search covered Wikimedia Commons only: category listings, Commons file search, and per-file metadata, all on 2026-12-07. Other openly licensed sources (Flickr directly, Openverse, institutional archives, museum collections) were not searched. Rights holders were not contacted. So "not found", "none" and "not feasible" below are **findings within the sources investigated on that date**, not claims that no such image exists anywhere. A wider search, new uploads or permissions could change any verdict.

**Benchmark:** [Creative Study 06](../references/creative-study-06/README.md).

## 1. The standard applied

- **Personal recognition over category recognition.** A generic turntable says "music". MF DOOM's mask, a Dreamcast VMU or Daigo at Evo says "*your* music, *your* games". The owner's stated tastes set the target: underground hip-hop (DOOM, Nujabes), fighting games and arcade culture, Dreamcast-era hardware, anime, graffiti, streetwear and Japanese design.
- **Image kinds** (existing system, `src/data/images.ts`):
  - **subject:** depicts the thing itself;
  - **contextual:** depicts a real person, place or object directly connected to it;
  - **atmospheric:** sets a mood; in today's code this is the `illustrative` kind, captioned as such;
  - **designed object:** type and graphics made by us, never imitating someone else's artwork.
- **What the study shows can't be used:** anime stills and characters, album covers, game box art, logos and screenshots. Such artwork is normally owned by studios, labels and publishers; no openly licensed copy was found in the sources investigated, and using it would need the rights holder's permission (deferred). Generated look-alikes are excluded (DECISIONS 2026-11-17 item 6: AI-assisted illustration is for artwork only, checked for resemblance to existing characters, logos or sprites).
- **No stock filler.** A subject that can't be shown compellingly gets a different subject or a deliberate designed treatment.

## 2. Findings by cultural area

| Area | Verdict | Why |
|---|---|---|
| Underground hip-hop | **Strong** | MF DOOM performing in the mask (several CC BY 2.0 photos), plus the existing Madlib subject image. Instantly recognisable without reading. |
| Japanese music culture (Nujabes) | **Partial** | No openly licensed photo of Nujabes was found in the sources investigated (Commons has no Nujabes category, and a file search found nothing). Shing02, his Luv(sic) collaborator, has CC BY 2.0 performance photos, but small (683 px wide). Listening culture is well covered: Meikyoku Kissa Lion (Shibuya, since 1926). |
| Retro gaming and Dreamcast hardware | **Strong** | Evan-Amos's studio photographs: console, controller, VMU. Several are public domain, high resolution and clean-edged, ideal as collage objects. Super Potato (Akihabara retro shop) for place. |
| Fighting games and arcade culture | **Strong** | Daigo Umehara playing at what the date indicates is Evo 2011 (CC BY-SA 2.0, 4272 px). A Hey arcade interior in Akihabara (CC BY-SA 4.0, 5312 px, cinematic blue light). The Evo 2017 arena. The existing Game Center Mikado image. Connects to Lowry Parcade, where the Tampa Gaming Dojo still runs 3rd Strike. |
| Anime and manga | **Not feasible as imagery within the sources investigated** | Only creator portraits were found on Commons: Shinichirō Watanabe 2025 (CC BY 4.0, low creative value) and Yoko Kanno 1999 (256 px). Recognisable anime imagery needs rights-holder permission or official embeds; both are deferred. Anime stays present through writing and connections (the Nujabes and Samurai Champloo thread), not as a lead image. |
| Graffiti | **Not recommended now** | Photos of graffiti reproduce the writer's 2D artwork. The US and Japan have no freedom of panorama for 2D works, so each photo needs the artist's rights checked. The Drop's graffiti issue (007) is also scheduled for 25 December. |
| Streetwear | **Moderate** | BAPE interiors and storefronts (CC BY 2.0, CC BY-SA 4.0). They show logo-heavy products, a trademark consideration. Possible, not a priority for Issue One. |
| Japanese architecture and design | **Moderate** | Nakagin (existing image). Meikyoku Kissa Lion's façade. Kawase Hasui prints before 1931 are public domain in the US, but the Commons scans checked are small (for example 335 px). Strong as an interlude, weaker for personal recognition. |
| Local (Tampa Bay) | **Gap** | No Commons image was found of Lowry Parcade, the Tampa Gaming Dojo, local record shops or the Skatepark of Tampa. Existing policy already allows **owner-supplied photos of real places**, with EXIF and GPS stripped (DECISIONS 2026-11-17 item 6). That is the most personal and rights-clean route; it needs no spending. |

## 3. Candidate images (evidence)

All are on Wikimedia Commons. "Flickr review" means the file carries the Commons Flickr licence-review template; the upstream Flickr licence still needs rechecking at selection time.

### Hip-hop

| # | Subject (kind) | Content relation | Creator · date | Licence · attribution | Resolution | Rights notes | Creative value and role |
|---|---|---|---|---|---|---|---|
| H1 | MF DOOM performing, masked, under blue light (**subject**). [File:MF Doom - 23 July 2011 02.jpg](https://commons.wikimedia.org/wiki/File:MF_Doom_-_23_July_2011_02.jpg) | Node `mf-doom`; Drop issue 3 (dated 27 Nov, live by date). A discovery record would be new content. | possan (Flickr 5968082475) · 2011-07-23 | CC BY 2.0. Credit: possan, CC BY 2.0, link to the licence. Flickr review template. | 1996 × 3000 | Performer on stage. The mask is part of his persona, editorial use. | **Very high.** Recognisable at a glance. **Lead**, cropped tall on phones, wide band on desktop. |
| H2 | MF DOOM at O2 Brixton Academy (**subject**). [File:MF Doom Brixton Academy 2010 (5082520036).jpg](https://commons.wikimedia.org/wiki/File:MF_Doom_Brixton_Academy_2010_(5082520036).jpg) | As H1 | wonker (Flickr) · 2010-10-14 | CC BY 2.0. Flickr review template. | 3648 × 2736 | Distant stage shot. | Medium. Alternative to H1. |
| H3 | MF DOOM promotional photo for The Arches, Glasgow (**subject**). [File:MF Doom The Arches 2.jpg](https://commons.wikimedia.org/wiki/File:MF_Doom_The_Arches_2.jpg) | As H1 | Uploaded by "TheArches" · 2008 | CC BY 2.0, Flickr review **passed** | 3328 × 4992 | A *promotional* photograph released by the venue. Confirm the venue had the right to license it before use. | High, if cleared. |
| H4 | Madlib at the Echoplex, 2014 (**subject**). Already cleared: `img-madlib-echoplex-2014` | Drop `madlib-shades-of-blue` | Carl Pocket | CC BY-SA 2.0 (existing record) | existing 600/1200 | Already reviewed (#59) | High. Pairs with DOOM (Madvillain). |
| H5 | Shing02 performing at b.p.m., NYC (**contextual** for Nujabes). [File:Shing02 & DJ Ice Water @ b.p.m. 9 24 11 - 13 (6201827730).jpg](https://commons.wikimedia.org/wiki/File:Shing02_%26_DJ_Ice_Water_@_b.p.m._9_24_11_-_13_(6201827730).jpg) | Drop `shing02-luvsic`, `nujabes-champloo`; node `shing02` | May S. Young (Flickr) · 2011-09-24 | CC BY 2.0. Flickr review template. | 683 × 1024 | Fine. **Too small for the 1200 px variant**: a ≤ 600 px slot only. | Medium. Must be captioned as Shing02, never as Nujabes. |
| H6 | Meikyoku Kissa Lion, Shibuya, façade (**contextual** for listening culture). [File:Lion front.jpg](https://commons.wikimedia.org/wiki/File:Lion_front.jpg); also [File:名曲喫茶ライオン (4359601976).jpg](https://commons.wikimedia.org/wiki/File:%E5%90%8D%E6%9B%B2%E5%96%AB%E8%8C%B6%E3%83%A9%E3%82%A4%E3%82%AA%E3%83%B3_(4359601976).jpg) | Discovery `jazz-kissa` (adjacent); new record | 遡雨祈胡 · 2020-06-19 (own work); t.ohashi · 2007 (Flickr, reviewed 2015) | CC BY-SA 4.0; CC BY 2.0 | 4128 × 2336; 1200 × 1600 | A building in Japan: freedom of panorama covers architecture. Signage is incidental. | **High as the unexpected discovery.** A 1926 listening café, stone façade, a real place. |

### Dreamcast hardware and retro gaming

| # | Subject (kind) | Content relation | Creator · date | Licence · attribution | Resolution | Rights notes | Creative value and role |
|---|---|---|---|---|---|---|---|
| D1 | Dreamcast controller and VMU (**subject**). [File:Sega-Dreamcast-Cont-n-VMU.jpg](https://commons.wikimedia.org/wiki/File:Sega-Dreamcast-Cont-n-VMU.jpg) | Drop `dreamcast-today` (issue 2, live by date); node `dreamcast` | Evan-Amos · 2016-05-29 | **Public domain** (PD-self). Credit as courtesy. | 4410 × 3390 | Sega's trademarks on the product: descriptive editorial use only, no endorsement implied. | **Very high.** A clean studio object, ideal cut out for collage. |
| D2 | Dreamcast console, rear three-quarter (**subject**). [File:Sega-Dreamcast-Console-BR.jpg](https://commons.wikimedia.org/wiki/File:Sega-Dreamcast-Console-BR.jpg) | As D1 | Evan-Amos · 2016-05-29 | Public domain | 3720 × 2730 | As D1 | High. Collage object. |
| D3 | Dreamcast VMU alone (**subject**). [File:Sega-Dreamcast-VMU.jpg](https://commons.wikimedia.org/wiki/File:Sega-Dreamcast-VMU.jpg) | As D1 | Evan-Amos · 2016-05-30 | Public domain | 2600 × 3500 | As D1 | High. A small, witty object: **interlude**. |
| D4 | Dreamcast console set (**subject**). [File:Dreamcast-Console-Set.jpg](https://commons.wikimedia.org/wiki/File:Dreamcast-Console-Set.jpg) | As D1 | Evan-Amos · 2012-08-05 | CC BY-SA 3.0: share-alike applies to cut-outs | 4540 × 2200 | As D1 | High. D1 and D2 avoid the share-alike obligation. |
| D5 | Super Potato, Akihabara, exterior (**contextual**). [File:Akihabara - Super Potato Retro Game Shop.jpg](https://commons.wikimedia.org/wiki/File:Akihabara_-_Super_Potato_Retro_Game_Shop.jpg) | No record yet (new) | iqremix (Flickr) · 2015-04-13 | CC BY-SA 2.0, Flickr review **passed** | 1800 × 3034 | Signage shows third-party pixel-art characters, prominent rather than incidental. Needs a rights view. | Medium-high. **Alternative** unexpected discovery. |
| D6 | Super Potato interior (**contextual**). [File:Super Potato in Akihabara (4066552234).jpg](https://commons.wikimedia.org/wiki/File:Super_Potato_in_Akihabara_(4066552234).jpg) | As D5 | JoshBerglund19 (Flickr) · 2009-08-02 | CC BY 2.0 | 3072 × 2304 | Shelves of game boxes: third-party art in view | Medium |

### Fighting games and arcade culture

| # | Subject (kind) | Content relation | Creator · date | Licence · attribution | Resolution | Rights notes | Creative value and role |
|---|---|---|---|---|---|---|---|
| F1 | Daigo Umehara playing, surrounded by a crowd (**subject**). [File:Daigo playing.jpg](https://commons.wikimedia.org/wiki/File:Daigo_playing.jpg) | Lowry Parcade place copy (3rd Strike at the Tampa Gaming Dojo); discovery `japanese-game-centers`. A Daigo or Evo record would be new. | Andy L (Flickr agroove 6005694115) · 2011-07-29 | CC BY-SA 2.0. Flickr review template. | 4272 × 2848 | Identifiable spectators: editorial use only. Share-alike applies to crops. The date matches Evo 2011; **confirm the event on the Flickr page**. | **Very high** for fighting-game fans: documentary and full of people. **Cultural-to-local** anchor. |
| F2 | Daigo Umehara at Capcom Cup 2018 (**subject**). [File:Daigo Umehara at Capcom Cup 2018.png](https://commons.wikimedia.org/wiki/File:Daigo_Umehara_at_Capcom_Cup_2018.png) | As F1 | Shino Imao · 2018-12-16 | **CC0** | 872 × 1472 | Fine | Low-medium: a plain portrait. Fallback. |
| F3 | Hey arcade, Akihabara: players at shooter cabinets in blue light (**contextual** for game centers). [File:Japanese shmup arcade.jpg](https://commons.wikimedia.org/wiki/File:Japanese_shmup_arcade.jpg) | Discovery `japanese-game-centers` | TarkusAB · 2017-05-28 (own work) | CC BY-SA 4.0 | 5312 × 2988 | Game screens are incidental; players seen from behind | **High.** Cinematic: Go out or Explore hero. |
| F4 | Evo 2017, Street Fighter V grand finals arena (**contextual**). [File:Evo 2017 Street Fighter V grand finals.jpg](https://commons.wikimedia.org/wiki/File:Evo_2017_Street_Fighter_V_grand_finals.jpg) | New | NeoChaosX · 2017-07-16 (own work) | CC BY-SA 4.0 | 4048 × 3036 | Screens show game footage, incidental at that distance | Medium-high. Scale and spectacle. |
| F5 | Sega Astro City cabinet (**subject**: arcade hardware). [File:Sega astro city candy cab.jpg](https://commons.wikimedia.org/wiki/File:Sega_astro_city_candy_cab.jpg) | Node `capcom` (adjacent) | "The real dog god" · 2010 | Public domain (PD-self) | 1798 × 2759 | Fine | Medium. A collage object. |
| F6 | Game Center Mikado. Already cleared: `img-mikado-takadanobaba-2024` | Discovery `japanese-game-centers` | existing | existing | existing | Reviewed (#59) | Medium-high |

### Atmospheric and streetwear (lower priority)

| # | Subject (kind) | Creator · date | Licence | Resolution | Notes |
|---|---|---|---|---|---|
| A1 | Shibuya crossing at night (**atmospheric**). [File:Shibuya crossing at night, Tokyo, Japan.jpg](https://commons.wikimedia.org/wiki/File:Shibuya_crossing_at_night,_Tokyo,_Japan.jpg) | Joli Rumi · 2025-11-01 | CC BY-SA 4.0 | 4032 × 2268 | Category recognition only. Use as an interlude backdrop, never as a subject. Advertising screens are incidental. |
| S1 | Inside BAPE (**contextual** for streetwear). [File:Inside BAPE (3276951891).jpg](https://commons.wikimedia.org/wiki/File:Inside_BAPE_(3276951891).jpg) | paranoidnotandroid · 2009 | CC BY 2.0 | 3072 × 2304 | Product and logo display: a trademark consideration. Relates to Drop `bape-ura-harajuku` (issue 4, live by date). |
| S2 | Bape Store Harajuku (**contextual**). [File:Bape Store Harajuku 2015.jpg](https://commons.wikimedia.org/wiki/File:Bape_Store_Harajuku_2015.jpg) | Wpcpey · 2015 | CC BY-SA 4.0 | 2112 × 1408 | As S1 |

**Checked and set aside** (within the sources investigated):
- **Nujabes:** no openly licensed image found.
- **Hiroshi Yoshimura:** no openly licensed image found; his Drop item is also scheduled for 1 January.
- **3rd Strike, Cowboy Bebop and Samurai Champloo artwork:** no openly licensed copy found; these works are commercially owned.
- **Yoko Kanno:** the only file found is 256 px.
- **Kavinsky:** the only file found is 399 px.
- **Hasui scans:** those checked are small.
- **Skatepark of Tampa and Lowry Parcade:** none found on Commons.

### Verification still needed for any selected image
1. Re-read the Commons page and the upstream Flickr licence; record both in `src/data/imageLicenses.ts`.
2. Confirm the subject and event (especially F1's event and H3's licensing authority).
3. Check for third-party artwork in frame and decide whether it is incidental.
4. Carry share-alike terms onto every crop and WebP variant.
5. Write an honest caption and alt text: a contextual image never stands in for its subject.
6. Run the existing fetch → WebP 600/1200 pipeline and check file sizes on phones.
7. Get owner approval for each image (VISUAL_DISCOVERY_I process).

## 4. Proposed Issue One (composition only; not a publication decision)

**Working title: "Loops and Combos".** Sampling and fighting games share a culture: practising one loop or one combo until it feels like weather, at night, in rooms full of people who care. It runs from records to arcades to a Sunday tournament twenty minutes from home.

| Slot | Subject | Image | Composition | Content basis |
|---|---|---|---|---|
| **Lead** | MF DOOM | H1, masked, blue light (subject) | `lead-wide`: the image bleeds off the frame; the headline is set on a solid band overlapping it | Node `mf-doom`, Drop issue 3. A short DOOM discovery would be new copy. |
| **Supporting 1** | Madlib, *Shades of Blue* | H4 (existing subject image) | `pair` with the lead's afterglow: Madvillain without saying so, then said in the copy | Drop `madlib-shades-of-blue` (issue 3) |
| **Supporting 2** | Nujabes and the Samurai Champloo thread | H5 Shing02 (contextual, ≤ 600 px slot) beside a **designed listening card** (track and year set in type; no cover imitation) | `square` plus a type object | Drop `nujabes-champloo` and `shing02-luvsic` (issue 3) |
| **Supporting 3** | Dreamcast, still online | D1 and D2 as cut-out objects | `trio` or collage, objects at angles | Drop `dreamcast-today` (issue 2) |
| **Unexpected** | Meikyoku Kissa Lion, Shibuya (1926) | H6 (contextual) | `interruption`: its own surface, quiet type | Adjacent to discovery `jazz-kissa`; a new short record |
| **Cultural → local** | Daigo at Evo, then game centers, then Lowry Parcade's Tampa Gaming Dojo, where 3rd Strike still runs | F1 (subject) and F3 or F6 (contextual), then an **owner-supplied** Lowry Parcade photo, or a designed "Dojo night" ticket object if none | `lead-wide` mid-issue, then an invitation | Place `pl-lowry-parcade`; the existing game centers journey (#62). A Daigo record is new. |
| **Interlude** | "The smallest screen we ever loved." | D3, the VMU, small on a wide empty surface | `interlude` | Dreamcast thread |
| **Ending** | "That's the issue." Back to My finds, or Go out | Text only | Finite ending | none |

**Why it holds together:** every subject is a personal interest, not a category. The images span very different forms: a dark stage, a bright studio object, a crowd, a stone façade, a tiny gadget. That supports varied compositions without repeating cards. Two familiar heroes (DOOM, Daigo) are balanced by two surprises (Lion, the VMU), and one leads straight into a real Sunday in Tampa.

**Scheduled publication boundaries are preserved:** every Drop item used is in issue 2 (20 Nov) or issue 3 (27 Nov), both live by date. Issues 5, 7 and 8 (Akira, graffiti, Yoshimura) are not used before their dates.

**Alternatives where rights stay uncertain:**
- Lead: H2 or H3 for DOOM. If no DOOM image is cleared, lead with F1 (Daigo) and move DOOM to a type-led slot.
- Unexpected: Super Potato (D5), after a rights view of its signage.
- Nujabes: if H5 isn't wanted, the designed listening card alone. Never a portrait captioned as Nujabes.
- Local: an owner-supplied photo (preferred) or the ticket object. Venue-supplied imagery needs outreach, which is deferred.
- Interlude: A1 (Shibuya at night), captioned as atmosphere.

**Designed objects:** the plan uses two (the listening card, the Dojo ticket). They complement real images and are never the default.

## 5. Typography shortlist (no fonts installed; specimen only)

Specimen: [`typography-specimen.jpg`](../references/creative-study-06/typography-specimen.jpg). It was rendered in a browser with each font's Google Fonts latin subset, on the Ultraviolet palette, beside today's display stack. The fonts were loaded only for that render.

| Font | Designer · licence | Character | Italic | Latin subset size (one instance / full variable) | Fit |
|---|---|---|---|---|---|
| **Red Hat Display** (Black Italic) | MCKL · OFL | Geometric, confident, warm; closest to the study's heavy italic headlines | **True italic** | **14 KB** / 30 + 31 KB | **Leading candidate.** Smallest; pairs cleanly with IBM Plex Sans. |
| **Archivo** (ExtraBold Italic, width 112) | Omnibus-Type · OFL | Grotesque with a width axis (62–125): condensed to expanded, so one family covers both cinematic and compact headlines | True italic | 41 KB / 88 + 100 KB | **Expressive alternative**, if width variation is wanted. Costs more bytes. |
| **Unbounded** (ExtraBold) | NaN · OFL | Wide, rounded, Y2K; the most "Future Nostalgia" | None (no synthetic slant) | 21 KB / 50 KB | **Accent only**, for very short words. Reads heavily at length. |
| Bricolage Grotesque | Mathieu Triay · OFL | Quirky grotesque | None | 21 KB / 128 KB | Too tame at headline size in this palette. Not recommended. |
| Syne | Bonjour Monde et al. · OFL | Very wide, eccentric | None | 13 KB / 34 KB | Strong personality, poor mobile readability past one line. Not recommended. |

**Notes:**
- **Today's display face isn't actually loaded.** Anton is not self-hosted, so phones fall back to Avenir Next Condensed, Arial Narrow or Impact.
- **No shortlisted face covers Japanese.** The existing `jp` stack keeps doing that.
- **Implementation (later):**
  - one self-hosted woff2, subset to Latin, at one or two instances;
  - `font-display: swap`;
  - a metric-matched local fallback (`size-adjust`) to keep layout shift down;
  - loaded only where it's used (the precedent is Newsreader, D1).
- **Final selection is a visual review** (ChatGPT and owner) against the benchmark, ideally on real phones.

## 6. Clearance record (Assignment 02, 2026-12-07 to 2026-12-08)

The owner approved the shortlist on 2026-12-07 (DECISIONS, Assignment 02). Each image was re-checked before integration.

**Retrieval and provenance:**
- Each original was downloaded from its `upload.wikimedia.org` URL (the Commons API's `imageinfo.url`), through the built-in browser on the owner's linked computer. This workspace has no route to Wikimedia.
- Every file's **SHA-1 matched the Commons `imageinfo.sha1`**.
- The originals were used only to make local development variants with the existing `scripts/images/process.ts`. `public/images/editorial/` is gitignored; CI builds its own copies from the same URLs with `scripts/images/fetch.ts`. **No image file is committed.**

| Registry id | Commons file | SHA-1 (original) | Licence evidence | Identity | Technical |
|---|---|---|---|---|---|
| `img-daigo-evo-2011` (F1) | `Daigo_playing.jpg`, Andy L | `2429d09befae47f301fe4d1d42f9e213a370638e` | CC BY-SA 2.0. **FlickreviewR passed 2021-04-29** (author andy liang, source flickr.com/photos/30923616@N00/6005694115). **The Flickr original returned 404 on 2026-12-07**; CC licences are irrevocable, so the Commons review is the preserved evidence. | Commons category "Evolution Championship 2011"; taken 2011-07-29 (Evo 2011, Las Vegas). Captioned as 2011, never as the 2004 match. | 4272×2848 → 1200×800 and 600×400 WebP. Phones use a portrait crop at `38% 40%`, which avoids the vertical pole. Spectators are identifiable: editorial use only. Share-alike applies to the variants (IMAGE_CREDITS.md). |
| `img-mf-doom-2011` (H1) | `MF_Doom_-_23_July_2011_02.jpg`, possan | `552364bd1bb5f03e15b6248169ae0ce3ec1fb4f7` | CC BY 2.0. **Flickr licence confirmed live 2026-12-07** (by/2.0). FlickreviewR passed 2021-01-04. | Commons category "MF Doom in 2011"; Flickr date taken 2011-07-23 | 1996×3000 |
| `img-shing02-bpm-2011` (H5) | `Shing02 & DJ Ice Water @ b.p.m. 9/24/11 - 13`, May S. Young | `afc3409868636cc10835aac8593c12e0f5b56863` | CC BY 2.0. **Flickr licence confirmed live**. FlickreviewR passed. | Shing02 at b.p.m., New York, 2011-09-24. Captioned as Shing02, never as Nujabes. | **683×1024: small slot only.** The page uses the 600 px file (no `srcset`) in a slot capped at 240 px. The pipeline never enlarges (its 1200 variant stays 683 px wide and is not used). Checked by tests and the strict style guide. |
| `img-meikyoku-kissa-lion-2020` (H6) | `Lion_front.jpg`, 遡雨祈胡 | `b0f2dd87c0b791f7281800e93c4e95d84e4e565d` | CC BY-SA 4.0, own work | Commons category "Meikyoku Kissa Lion"; 2020-06-19 | 4128×2336. Architecture in Japan (freedom of panorama); signage incidental. |
| `img-dreamcast-controller-vmu` (D1) | `Sega-Dreamcast-Cont-n-VMU.jpg`, Evan-Amos | `0b9dabac750f9a461fcfdf383103df74dcd83c2b` | Public domain (PD-self) | Commons categories: controller, VMU | 4410×3390. Shown as a white studio print (no cut-out). |
| `img-dreamcast-console` (D2) | `Sega-Dreamcast-Console-BR.jpg`, Evan-Amos | `d45f70f9d6565c53b2f38d1e6d5a5e03fa7ddc3a` | Public domain | The console from the rear (its ports), as captioned | 3720×2730 |
| `img-dreamcast-vmu` (D3) | `Sega-Dreamcast-VMU.jpg`, Evan-Amos | `d784c5f837e6c7c1d63c562dc518c2c90afdca0b` | Public domain | VMU, without cap | 2600×3500 |

**F3 (`Japanese_shmup_arcade.jpg`, Hey arcade): assessed, not used.**
- The Taito Egret II cabinets carry Taito's trademark, used descriptively.
- The gameplay on the screens is incidental: several screens, partly obscured and motion-blurred, with no title screens or logos legible.
- **Above the cabinets, however, hang promotional posters with prominent illustrated key art (third-party artwork).** The existing pipeline doesn't crop, and every stored variant would keep them.
- Following the owner's rule ("use existing cleared F6 if uncertain"), the bridge uses **F6, Game Center Mikado**.

**Designed objects** (type only, no imitation of any cover or logo):
- the Nujabes **listening card**, alongside the H5 print;
- the **Dojo night ticket**, which repeats only what the Local Playground record says (monthly Sunday, Lowry Parcade, 1213 W Waters Ave, about $5 dojo + $10 entry) with no invented date (tests/playground.test.ts).

### Creative revision of PR #65 (2026-12-08): Dojo facts re-verified

Checked against Lowry Parcade's own event pages on 2026-12-08:
- **Listing:** "Tampa Gaming Dojo – Monthly Tournament" on Sundays, 1–7 pm. **Not every month:** 2026 editions on 22 Feb, 29 Mar, 24 May, 14 Jun, 27 Sep, 18 Oct and 6 Dec.
- **Latest edition (6 Dec 2026):** Tekken 8, Ultra Street Fighter 4 and Street Fighter 6. **No 3rd Strike.**
- **Fees:** "Dojo Fee – $5 / Entry Fee $10 (100% entry goes to players)". Bring your own controller.
- **No Dojo date listed** between 10 and 25 December.

The ticket now says "Sunday, 1–7 pm, most months" and "$5 dojo fee + $10 entry", lists the latest games, and links to **https://lowryparcade.com/events/list/** as the route to upcoming dates. That is the venue's events list, where Dojo editions appear. The venue's tournament link (start.gg/gamingdojo) only redirects to the latest, already-past bracket.

**Note for the owner (not changed here, outside this scope):** the Local Playground record for Lowry Parcade (`src/data/places.ts`, production content) still mentions 3rd Strike among recent games and a "monthly" schedule. A separate content update could refresh it.
