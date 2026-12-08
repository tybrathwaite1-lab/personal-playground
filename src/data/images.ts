/**
 * Editorial image registry. Every photo is free-licensed (CC0, public domain, CC BY or
 * CC BY-SA) and comes from Wikimedia Commons. The build downloads each one once
 * (scripts/images/fetch.ts) and serves its own WebP copies, so they work offline and
 * nothing loads from Commons at runtime. Credits: IMAGE_CREDITS.md and each caption.
 *
 * kind: 'subject'      → the actual person, work, object or place an entry is about (`depicts`);
 *                         the caption says "Photo: <depicts>"
 *       'contextual'   → an authentic example of an entry's broader subject (`depicts`); the
 *                         caption says "Example: <depicts>"
 *       'venue'        → a photo of the named local place (`place`), identified from its Commons
 *                         file page; the caption says "Photo: <place>"
 *       'illustrative' → atmospheric imagery: a mood photo; the caption says "Illustrative photo"
 *
 * Subject and contextual photos are used only where an entry names them explicitly (a Drop
 * item's or a discovery's `image`): they have no `subjects` or `tags`, so they are never matched
 * by subject list or by a generic tag (Visual Discovery I, 2026-12-02).
 *
 * To find new photos, see scripts/images/scout.ts.
 */
import type { ImageLicense } from './imageLicenses';

export type ImageKind = 'subject' | 'contextual' | 'venue' | 'illustrative';

export interface EditorialImageMeta {
  id: string;
  kind: ImageKind;
  /** For venue photos: the place shown (used in the caption wherever the photo appears). */
  place?: string;
  /**
   * For subject and contextual photos: exactly what the photo shows, with where and when, as the
   * caption should say it. It describes the photograph, never the entry (a 2014 concert photo
   * is not the 2003 album session).
   */
  depicts?: string;
  /** When the Commons file is itself a crop of another Commons file: that original's file page. */
  basedOn?: string;
  /** Original file on upload.wikimedia.org — the build downloads and resizes it. */
  download: string;
  /** Commons file page (attribution and license details). */
  sourceUrl: string;
  credit: string;
  /** One of the approved open licences (src/data/imageLicenses.ts). */
  license: ImageLicense;
  alt: string;
  /** Subjects this image is used for: experience ids, place ids, edition item ids, vibe ids… */
  subjects: string[];
  /** Interest/category tags used as a fallback match. */
  tags: string[];
  focus?: string;
}

/** Licenses and authors read from each file's Commons page on 2026-11-17. */
export const IMAGES: EditorialImageMeta[] = [
  {
    id: 'img-record-crates',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/7/72/Vinyl_collection_at_a_record_store_%28Unsplash%29.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Vinyl_collection_at_a_record_store_(Unsplash).jpg',
    credit: 'Mr Cup / Fabien Barral',
    license: 'CC0',
    alt: 'Rows of used vinyl LPs in crates at a record shop in Lyon',
    subjects: ['exp-analog-evening', 'exp-music-rabbit-hole', 'exp-sample-hunt', 'madlib-shades-of-blue', 'vibe-analog-mode', 'pl-planet-retro', 'pl-daddy-kool', 'pl-bananas', 'pl-mojo'],
    tags: ['record', 'vinyl', 'album', 'sampling', 'crate'],
  },
  {
    id: 'img-record-digger',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/7/76/Buying_Old_Records_%28Unsplash%29.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Buying_Old_Records_(Unsplash).jpg',
    credit: 'Seth Doyle',
    license: 'CC0',
    alt: 'A person flipping through crates of records in a sunlit record shop',
    subjects: ['exp-culture-crawl', 'exp-underground-culture-day', 'vibe-get-me-out'],
    tags: ['record store', 'music', 'shop'],
  },
  {
    id: 'img-record-store-1963',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/US_Record_Store_1963.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:US_Record_Store_1963.jpg',
    credit: 'Marion S. Trikosko (Library of Congress)',
    license: 'Public domain',
    alt: 'Shoppers browsing the aisles of an American record store in 1963, in black and white',
    subjects: ['amen-break', 'shing02-luvsic'],
    tags: ['music history', 'archive'],
  },
  {
    id: 'img-turntable',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/e/ec/Audio-Technica_turntable_playing_coloured_vinyl.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Audio-Technica_turntable_playing_coloured_vinyl.jpg',
    credit: 'M. Johnson',
    license: 'CC BY 2.0',
    alt: 'A tonearm resting on teal coloured vinyl spinning on a turntable',
    subjects: ['exp-laundry-music', 'exp-analog-sunday', 'nujabes-champloo', 'music-for-airports', 'yoshimura-nine-postcards', 'exp-home-cafe'],
    tags: ['turntable', 'listening', 'ambient', 'listen'],
  },
  {
    id: 'img-cassettes',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/f/f5/Sony_XII_1995-1996%2C_ESII_1996-1997_Japanese_market_%281%29.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sony_XII_1995-1996,_ESII_1996-1997_Japanese_market_(1).jpg',
    credit: 'Retired electrician',
    license: 'CC0',
    alt: 'A stack of sealed Sony cassette tapes with Japanese packaging from the mid-1990s',
    subjects: ['vibe-nostalgia-trip', 'exp-digital-archaeology', 'space-jam-1996', 'windows-93', 'geocities-afterlife', 'wayback-machine'],
    tags: ['cassette', 'mixtape', '90s', 'nostalgia'],
  },
  {
    id: 'img-kabukicho',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Colorful_neon_street_signs_in_Kabukich%C5%8D%2C_Shinjuku%2C_Tokyo.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Colorful_neon_street_signs_in_Kabukich%C5%8D,_Shinjuku,_Tokyo.jpg',
    credit: 'Basile Morin',
    license: 'CC BY-SA 4.0',
    alt: 'Neon signs crowding a narrow street in Kabukichō, Shinjuku, Tokyo, at night',
    subjects: ['ghost-in-the-shell-1995', 'burial-untrue', 'exp-japanese-design', 'akira-1988'],
    tags: ['tokyo', 'japanese', 'cyberpunk', 'anime', 'night'],
  },
  {
    id: 'img-night-trails',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/Long_exposure_of_Hong_Kong_street_%28125873797%29.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Long_exposure_of_Hong_Kong_street_(125873797).jpg',
    credit: 'Jan Philipp Kohrs',
    license: 'CC BY 3.0',
    alt: 'Long exposure of red and white traffic light trails on a neon-lit Hong Kong street at night',
    subjects: ['thief-1981', 'kavinsky-nightcall', 'exp-neo-noir-night'],
    tags: ['neo-noir', 'night', 'film', 'drive', 'synth'],
  },
  {
    id: 'img-akihabara',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/b/b4/Akihabara_Main_Street_with_Onari-kaid%C5%8D_Overpass_at_night_-_%E7%A7%8B%E8%91%89%E5%8E%9F_Akihabara_%28uploaded_on_2024-05-26_by_Alek_%E9%BE%8D%E9%81%93%E5%AE%B6_%40Flickr_53748443690%29.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Akihabara_Main_Street_with_Onari-kaid%C5%8D_Overpass_at_night_-_%E7%A7%8B%E8%91%89%E5%8E%9F_Akihabara_(uploaded_on_2024-05-26_by_Alek_%E9%BE%8D%E9%81%93%E5%AE%B6_@Flickr_53748443690).jpg',
    credit: 'Alek 龍道家',
    license: 'CC BY 2.0',
    alt: 'Akihabara main street at night under the Onari-kaidō overpass, Tokyo',
    subjects: ['vibe-nerd-mode', 'cari-y2k', 'y2k-translucent', 'vibe-rabbit-hole', 'exp-new-game'],
    tags: ['akihabara', 'y2k', 'gaming culture'],
  },
  {
    id: 'img-umbrellas',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/9/99/Japan_A_night_in_Akihabara_%2815624982052%29.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Japan_A_night_in_Akihabara_(15624982052).jpg',
    credit: 'Yiannis Theologos Michellis',
    license: 'CC0',
    alt: 'Black-and-white street photo of people with umbrellas on a rainy night in Akihabara',
    subjects: ['exp-street-photo', 'exp-photo-archive', 'vivian-maier', 'fan-ho', 'exp-urban-safari'],
    tags: ['street photography', 'photography', 'black and white'],
  },
  {
    id: 'img-arcade-sticks',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/2/25/DFC_0797_Close-up_of_a_row_of_retro_arcade_game_joysticks_glowing_with_neon_blue_and_pink_lights.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:DFC_0797_Close-up_of_a_row_of_retro_arcade_game_joysticks_glowing_with_neon_blue_and_pink_lights.jpg',
    credit: 'PattayaPatrol',
    license: 'CC BY-SA 4.0',
    alt: 'A row of arcade joysticks glowing under blue and pink neon light',
    subjects: ['exp-retro-arcade', 'exp-fgc-reunion', 'exp-split-screen-night', 'project-justice', 'pl-chucks-arcade', 'pl-lowry-parcade', 'vibe-nostalgia-trip', 'flash-preservation'],
    tags: ['arcade', 'fighting game', 'tournament', 'retro', 'gaming'],
  },
  {
    id: 'img-dreamcast',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/8/81/Dreamcast-Console-Set.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Dreamcast-Console-Set.jpg',
    credit: 'Evan-Amos',
    license: 'CC BY-SA 3.0',
    alt: 'A white Sega Dreamcast console with its controller plugged in',
    subjects: ['exp-dreamcast-evening', 'phantasy-star-online', 'jet-set-radio', 'dreamcast-today'],
    tags: ['dreamcast', 'sega', 'console'],
  },
  {
    id: 'img-raspberry-pi',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/1/10/Raspberry_Pi_5_with_active_cooler.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Raspberry_Pi_5_with_active_cooler.jpg',
    credit: 'SimonWaldherr',
    license: 'CC BY 4.0',
    alt: 'A Raspberry Pi 5 board with an active cooler on a bamboo mat',
    subjects: ['exp-pi-lab', 'exp-smart-home', 'vibe-the-workshop', 'pl-tampa-hackerspace', 'gopher-floodgap'],
    tags: ['raspberry', 'smart home', 'technology', 'hardware'],
  },
  {
    id: 'img-soldering',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/d/db/Le_fer_%C3%A0_souder_%C3%A9lectronique.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Le_fer_%C3%A0_souder_%C3%A9lectronique.jpg',
    credit: 'PtiGaby',
    license: 'CC BY-SA 4.0',
    alt: 'A soldering station, multimeter and coils of wire on a wooden electronics workbench',
    subjects: ['exp-workshop', 'exp-console-restoration', 'exp-3d-printing', 'exp-beat-lab', 'dilla-mpc'],
    tags: ['diy', 'lab', 'restoration', '3d print', 'soldering'],
  },
  {
    id: 'img-throwie',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/d/df/A_splash_of_colour_from_vibrant_graffiti_stands_out_against_a_backdrop_of_weathered_stone_blocks._%2855247074245%29.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:A_splash_of_colour_from_vibrant_graffiti_stands_out_against_a_backdrop_of_weathered_stone_blocks._(55247074245).jpg',
    credit: 'Michael Gaylard',
    license: 'CC BY 4.0',
    alt: 'A red graffiti piece painted across a weathered stone block wall',
    subjects: ['exp-blackbook', 'exp-handstyles', 'subway-art', 'dondi-white', 'wild-style-1983', 'vibe-creative-itch', 'warehouse-walls', 'pl-warehouse-arts', 'pl-shine', 'exp-artwalk-night', 'exp-five-minute-sketch'],
    tags: ['graffiti', 'lettering', 'mural', 'street art'],
  },
  {
    id: 'img-skatebowl',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/Skatebowl.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Skatebowl.jpg',
    credit: 'heb',
    license: 'CC BY-SA 3.0',
    alt: 'A graffiti-covered concrete skate bowl',
    subjects: ['exp-skate-culture', 'spot-tampa-am', 'kids-1995', 'supreme-lafayette', 'pl-spot'],
    tags: ['skate', 'skateboarding'],
  },
  {
    id: 'img-comic-shop',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Fantomcomicsunionstation.JPG',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Fantomcomicsunionstation.JPG',
    credit: 'Slugokramer',
    license: 'Public domain',
    alt: 'The lit storefront of Fantom Comics, a comic book shop in Washington, D.C.',
    subjects: ['exp-collectors-afternoon', 'image-comics-1992', 'pl-emerald-city', 'pl-wilsons'],
    tags: ['comic', 'graphic novel', 'trading card'],
  },
  {
    id: 'img-bookshop',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/6/61/Shimamori_Shoten_Kamakura%2C_interior_aisle_and_bookshelves_%282026-11-16%29.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Shimamori_Shoten_Kamakura,_interior_aisle_and_bookshelves_(2026-11-16).jpg',
    credit: 'Twkz0731',
    license: 'CC BY 4.0',
    alt: 'An aisle of packed bookshelves in Shimamori Shoten, a bookstore in Kamakura, Japan',
    subjects: ['exp-one-arc', 'exp-sakuga-session', 'sakugabooru-keyframes', 'ninja-scroll', 'tao-te-ching', 'watts-way-of-zen', 'exp-frazetta-hour', 'exp-history-rabbit-hole', 'frazetta', 'moebius'],
    tags: ['manga', 'reading', 'books', 'read', 'philosophy'],
    focus: 'center',
  },
  {
    id: 'img-film-camera',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/a/a3/Petri_ES_Auto_and_35mm_film_cartridges.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Petri_ES_Auto_and_35mm_film_cartridges.jpg',
    credit: 'Pontte',
    license: 'CC BY 4.0',
    alt: 'A Petri 35mm film camera surrounded by rolls of colour film',
    subjects: ['exp-lookbook-dig'],
    tags: ['camera', 'film', '35mm'],
  },
  {
    id: 'img-converse',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/a/a5/Black_Converse_sneakers.JPG',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Black_Converse_sneakers.JPG',
    credit: 'Brooke Fishwick',
    license: 'CC BY-SA 3.0',
    alt: 'A pair of black Converse sneakers',
    subjects: ['pigeon-dunk', 'gel-lyte-iii', 'bape-ura-harajuku', 'exp-silhouette-history'],
    tags: ['sneakers', 'streetwear', 'fit'],
  },
  {
    id: 'img-tatami',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/1/16/Takayama%2C_Part_II_-_Takayama6392.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Takayama,_Part_II_-_Takayama6392.jpg',
    credit: 'lumoplank',
    license: 'CC0',
    alt: 'A traditional tatami room in Takayama with shoji screens, low tables and a garden view',
    subjects: ['exp-japanese-design', 'vibe-lazy-sunday', 'exp-recovery-retreat', 'exp-relaxation-corner', 'exp-float-reset', 'exp-sound-bath'],
    tags: ['japanese', 'zen', 'reset', 'relaxation', 'interior'],
  },
  {
    id: 'img-tea',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/3/31/Japanese_tea_ceremony_20100502_Japan_Matsuri_18.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Japanese_tea_ceremony_20100502_Japan_Matsuri_18.jpg',
    credit: 'Georges Seguin (Okki)',
    license: 'CC BY-SA 3.0',
    alt: 'Hands pouring hot water from an iron kettle into a tea bowl beside a bamboo whisk',
    subjects: ['gongfu-tea', 'exp-tea-ceremony', 'pl-kaleisia'],
    tags: ['tea', 'matcha'],
  },
  {
    id: 'img-glass',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/f/f7/Glass-blowing_in_Electric_Furnace.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Glass-blowing_in_Electric_Furnace.jpg',
    credit: 'Paul Harrison',
    license: 'CC BY-SA 4.0',
    alt: 'A glassblower holds molten glass on a pipe at the mouth of a glowing furnace',
    subjects: ['exp-glass-afternoon', 'pl-morean-glass'],
    tags: ['glass', 'glassblowing'],
  },
  {
    id: 'img-pottery',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/6/66/Play_with_a_wheel.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Play_with_a_wheel.jpg',
    credit: 'Arjit Chowdhury',
    license: 'CC BY-SA 4.0',
    alt: 'Black-and-white overhead photo of a potter at a wheel surrounded by drying clay pots',
    subjects: ['exp-pottery-date', 'pl-morean-clay', 'pl-clay-coop'],
    tags: ['pottery', 'clay', 'ceramics'],
  },
  {
    id: 'img-board-game',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/b/bf/Castles_of_Burgundy_%28Board_Game%29.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Castles_of_Burgundy_(Board_Game).jpg',
    credit: 'Mshuang2',
    license: 'CC0',
    alt: 'A board game in progress: a player mat covered in tiles with two blue dice',
    subjects: ['exp-tabletop-night', 'exp-grown-up-pregame', 'vibe-social-chill', 'pl-hammerfall'],
    tags: ['tabletop', 'board game', 'game night'],
  },
  {
    id: 'img-rpg-night',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/e/eb/Role_playing_gamers_%28III%29.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Role_playing_gamers_(III).jpg',
    credit: 'Diacritica',
    license: 'CC BY-SA 3.0',
    alt: 'Friends around a table at night playing a tabletop role-playing game, with dice and snacks',
    subjects: ['exp-trading-card-night', 'vibe-date-afternoon'],
    tags: ['rpg', 'small gatherings', 'friends'],
  },
  {
    id: 'img-archery',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/a/ac/Archery_butts_at_Berkhamsted_and_Hemel_Hempstead_Hockey_Club%2C_Cow_Roast%2C_Hertfordshire_-_June_2025.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Archery_butts_at_Berkhamsted_and_Hemel_Hempstead_Hockey_Club,_Cow_Roast,_Hertfordshire_-_June_2025.jpg',
    credit: 'Mertbiol',
    license: 'CC0',
    alt: 'Archery target butts set out across a grass field',
    subjects: ['exp-archery', 'pl-pinellas-range'],
    tags: ['archery'],
  },
  {
    id: 'img-court',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/5/5c/Outdoor_basketball_court_%28Unsplash%29.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Outdoor_basketball_court_(Unsplash).jpg',
    credit: 'Steven Wei',
    license: 'CC0',
    alt: 'A lone player on an outdoor basketball court in front of the pastel Choi Hung Estate, Hong Kong',
    subjects: ['exp-shootaround', 'rucker-park', 'pl-court-placeholder'],
    tags: ['basketball', 'court'],
  },
  {
    id: 'img-live-band',
    kind: 'illustrative',
    download: 'https://upload.wikimedia.org/wikipedia/commons/2/29/DFC_5450_Solo_guitarist_rocks_the_stage_under_blue_lights_during_a_high-energy_live_performance_in_Pattaya.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:DFC_5450_Solo_guitarist_rocks_the_stage_under_blue_lights_during_a_high-energy_live_performance_in_Pattaya.jpg',
    credit: 'PattayaPatrol',
    license: 'CC BY-SA 4.0',
    alt: 'A guitarist plays under blue stage lights in a small, dark club',
    subjects: ['exp-intimate-live-music', 'exp-event-nightcap-home', 'pl-jannus'],
    tags: ['live music', 'concert', 'band', 'music'],
  },
  {
    id: 'img-stpete-pier',
    kind: 'venue',
    place: 'St. Pete Pier',
    download: 'https://upload.wikimedia.org/wikipedia/commons/0/09/St._Pete_Pier_-_East.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:St._Pete_Pier_-_East.jpg',
    credit: 'Jackdude101',
    license: 'CC BY-SA 4.0',
    alt: 'People walking toward the pier head building at the St. Pete Pier on a sunny day',
    subjects: ['pl-pier', 'exp-walk-catch-up', 'vibe-get-me-out'],
    tags: ['st. pete pier', 'waterfront'],
  },
  {
    id: 'img-dali',
    kind: 'venue',
    place: 'The Dalí Museum',
    download: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/St._Pete_Dali_Museum03.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:St._Pete_Dali_Museum03.jpg',
    credit: 'Ebyabe',
    license: 'CC BY-SA 3.0',
    alt: 'The Dalí Museum in St. Petersburg, with its glass geodesic bubble bulging from a concrete box',
    subjects: ['pl-dali', 'exp-art-afternoon'],
    tags: ['museum', 'dali'],
  },
  {
    id: 'img-sunken-gardens',
    kind: 'venue',
    place: 'Sunken Gardens',
    download: 'https://upload.wikimedia.org/wikipedia/commons/c/c4/Sunken_Gardens_Chilean_flamingoes.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sunken_Gardens_Chilean_flamingoes.jpg',
    credit: 'LaggedOnUser',
    license: 'Public domain',
    alt: 'Chilean flamingos feeding and preening at Sunken Gardens, St. Petersburg',
    subjects: ['pl-sunken-gardens', 'exp-plant-workshop'],
    tags: ['garden', 'plants', 'flamingo'],
  },
  {
    id: 'img-weedon',
    kind: 'venue',
    place: 'Weedon Island Preserve',
    download: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Weedon_Island_preserve_-_panoramio.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Weedon_Island_preserve_-_panoramio.jpg',
    credit: 'jesseasmith',
    license: 'CC BY-SA 3.0',
    alt: 'A wooden boardwalk running through mangroves at Weedon Island Preserve',
    subjects: ['pl-weedon', 'weedon-sunrise', 'exp-watts-walking', 'vibe-cheap-thrills'],
    tags: ['boardwalk', 'mangrove', 'preserve', 'walking'],
  },
  {
    id: 'img-fort-desoto-sunset',
    kind: 'venue',
    place: 'Fort De Soto Park',
    download: 'https://upload.wikimedia.org/wikipedia/commons/3/3c/Fort_De_Soto_County_Park%2C_Tierra_Verde%2C_United_States_%28Unsplash%29.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Fort_De_Soto_County_Park,_Tierra_Verde,_United_States_(Unsplash).jpg',
    credit: 'Macie Jones',
    license: 'CC0',
    alt: 'Sunset over calm water at Fort De Soto County Park, Tierra Verde',
    subjects: ['exp-waterfront-sunset', 'exp-dog-adventure'],
    tags: ['sunset', 'beach', 'waterfront', 'outdoors'],
  },
  {
    id: 'img-fort-desoto-fort',
    kind: 'venue',
    place: 'Fort De Soto Park',
    download: 'https://upload.wikimedia.org/wikipedia/commons/9/94/Fort_De_Soto_Park_%28Pinellas_County%2C_Florida%29_-_guns.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Fort_De_Soto_Park_(Pinellas_County,_Florida)_-_guns.jpg',
    credit: 'Nheyob',
    license: 'CC0',
    alt: 'The historic mortar battery and cannon at the fort in Fort De Soto Park',
    subjects: ['pl-fort-desoto', 'exp-local-history', 'exp-geocaching'],
    tags: ['fort', 'history'],
  },
  {
    id: 'img-history-center',
    kind: 'venue',
    place: 'Tampa Bay History Center',
    download: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Tampa_Bay_History_Center_1.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tampa_Bay_History_Center_1.jpg',
    credit: 'James E. Scholz',
    license: 'CC BY-SA 4.0',
    alt: 'The Tampa Bay History Center on the water in the Channel District, Tampa',
    subjects: ['pl-history-center', 'exp-time-traveler'],
    tags: ['history center', 'museum', 'history'],
  },
  {
    id: 'img-plant-hall',
    kind: 'venue',
    place: 'Henry B. Plant Museum (Plant Hall)',
    download: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Old_Tampa_Bay_Hotel_Minaret.JPG',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Old_Tampa_Bay_Hotel_Minaret.JPG',
    credit: 'Taty2007',
    license: 'CC BY 3.0',
    alt: 'A silver minaret on Plant Hall, the former Tampa Bay Hotel that houses the Henry B. Plant Museum',
    subjects: ['pl-plant-museum'],
    tags: ['plant museum', 'gilded age'],
    focus: 'top',
  },
  {
    id: 'img-riverwalk',
    kind: 'venue',
    place: 'Tampa Riverwalk',
    download: 'https://upload.wikimedia.org/wikipedia/commons/3/3b/Tampa_Riverwalk_03.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tampa_Riverwalk_03.jpg',
    credit: 'Miosotis Jade',
    license: 'CC BY-SA 4.0',
    alt: 'Downtown Tampa towers reflected in the Hillsborough River at night from the Riverwalk',
    subjects: ['artwalk-after-dark', 'vibe-after-work'],
    tags: ['tampa', 'riverwalk', 'night'],
  },
  // ── Visual Discovery I (2026-12-02): subject and contextual photos, explicit use only ──
  // Rights re-checked on each Commons file page through the Commons API on 2026-12-02; see
  // collaboration/VISUAL_DISCOVERY_I.md for the verification record.
  {
    id: 'img-madlib-echoplex-2014',
    kind: 'subject',
    depicts: 'Madlib performing at the Echoplex, Los Angeles, 28 March 2014',
    download: 'https://upload.wikimedia.org/wikipedia/commons/b/bd/MadlibMarch2014Echo_%28cropped%29.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:MadlibMarch2014Echo_(cropped).jpg',
    basedOn: 'https://commons.wikimedia.org/wiki/File:MadlibMarch2014Echo.jpg',
    credit: 'Carl Pocket',
    license: 'CC BY-SA 2.0',
    alt: 'Madlib on stage in headphones, looking down at the equipment in front of him',
    subjects: [],
    tags: [],
    focus: '50% 30%',
  },
  {
    id: 'img-mikado-takadanobaba-2024',
    kind: 'contextual',
    depicts: 'Game Center Mikado, a retro arcade in Takadanobaba, Tokyo, September 2024',
    download: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Takadanobaba_Game_Center_Mikado_front_2024-09-05.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Takadanobaba_Game_Center_Mikado_front_2024-09-05.jpg',
    credit: 'Asanagi',
    license: 'CC0',
    alt: 'The street front of Game Center Mikado in Takadanobaba, its windows decorated with pixel-art figures',
    subjects: [],
    tags: [],
    focus: '50% 62%',
  },
  {
    id: 'img-nakagin-tower-2018',
    kind: 'subject',
    depicts: 'Nakagin Capsule Tower, Tokyo, in November 2018, before it was dismantled in 2022',
    download: 'https://upload.wikimedia.org/wikipedia/commons/b/bc/2018_Nakagin_Capsule_Tower_02_cropped.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:2018_Nakagin_Capsule_Tower_02_cropped.jpg',
    basedOn: 'https://commons.wikimedia.org/wiki/File:2018_Nakagin_Capsule_Tower_02.jpg',
    credit: 'Kakidai',
    license: 'CC BY-SA 4.0',
    alt: 'Stacked concrete capsules with round porthole windows on the Nakagin Capsule Tower',
    subjects: [],
    tags: [],
  },
  // ─── Issue One, "Loops & Combos" (Creative Integration, Assignment 02; owner-approved 2026-12-07) ───
  // Used only by the unlisted Creative Study 06 preview (#/preview/playground), each one named
  // explicitly by src/preview/playground/issue.ts. Licence evidence, subject identity and crops
  // are recorded in collaboration/research/CULTURAL_IMAGERY_FEASIBILITY.md (§6).
  {
    // Flickr original (agroove/6005694115) has since been deleted; the CC BY-SA 2.0 licence was
    // verified by FlickreviewR on 2021-04-29 (Commons licence-review template). Commons
    // category: Evolution Championship 2011. Spectators are identifiable: editorial use only.
    id: 'img-daigo-evo-2011',
    kind: 'subject',
    depicts: 'Daigo Umehara playing at Evo 2011, Las Vegas, July 2011, with spectators watching',
    download: 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Daigo_playing.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Daigo_playing.jpg',
    credit: 'Andy L',
    license: 'CC BY-SA 2.0',
    alt: 'Daigo Umehara seated at a tournament monitor while a crowd of spectators leans in behind him',
    subjects: [],
    tags: [],
    focus: '38% 40%',
  },
  {
    id: 'img-mf-doom-2011',
    kind: 'subject',
    depicts: 'MF DOOM performing in his mask, 23 July 2011',
    download: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/MF_Doom_-_23_July_2011_02.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:MF_Doom_-_23_July_2011_02.jpg',
    credit: 'possan',
    license: 'CC BY 2.0',
    alt: 'MF DOOM on stage in his metal mask, holding a microphone under red and blue lights',
    subjects: [],
    tags: [],
    focus: '62% 30%',
  },
  {
    // 683 × 1024 original: small slots only (≤ 300 CSS px, the 600 px file). Never enlarged.
    id: 'img-shing02-bpm-2011',
    kind: 'subject',
    depicts: 'Shing02 performing at b.p.m., New York, 24 September 2011',
    download: 'https://upload.wikimedia.org/wikipedia/commons/3/37/Shing02_%26_DJ_Ice_Water_%40_b.p.m._9_24_11_-_13_%286201827730%29.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Shing02_%26_DJ_Ice_Water_@_b.p.m._9_24_11_-_13_(6201827730).jpg',
    credit: 'May S. Young',
    license: 'CC BY 2.0',
    alt: 'Shing02 singing into a handheld microphone, eyes closed, against a white brick wall',
    subjects: [],
    tags: [],
    focus: '60% 35%',
  },
  {
    id: 'img-meikyoku-kissa-lion-2020',
    kind: 'subject',
    depicts: 'Meikyoku Kissa Lion, a classical-music listening café in Shibuya, Tokyo, June 2020',
    download: 'https://upload.wikimedia.org/wikipedia/commons/7/70/Lion_front.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lion_front.jpg',
    credit: '遡雨祈胡',
    license: 'CC BY-SA 4.0',
    alt: 'The arched windows and stone front of Meikyoku Kissa Lion at dusk, its green sign lit',
    subjects: [],
    tags: [],
    focus: '50% 55%',
  },
  {
    id: 'img-dreamcast-controller-vmu',
    kind: 'subject',
    depicts: 'A North American Sega Dreamcast controller and Visual Memory Unit (VMU)',
    download: 'https://upload.wikimedia.org/wikipedia/commons/e/e2/Sega-Dreamcast-Cont-n-VMU.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sega-Dreamcast-Cont-n-VMU.jpg',
    credit: 'Evan-Amos',
    license: 'Public domain',
    alt: 'A white Dreamcast controller beside its small memory unit with a monochrome screen',
    subjects: [],
    tags: [],
  },
  {
    id: 'img-dreamcast-console',
    kind: 'subject',
    depicts: 'A Sega Dreamcast console, seen from the rear with its ports',
    download: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Sega-Dreamcast-Console-BR.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sega-Dreamcast-Console-BR.jpg',
    credit: 'Evan-Amos',
    license: 'Public domain',
    alt: 'A white Sega Dreamcast console from behind, showing its power socket and video ports',
    subjects: [],
    tags: [],
  },
  {
    id: 'img-dreamcast-vmu',
    kind: 'subject',
    depicts: 'A North American Sega Dreamcast Visual Memory Unit (VMU), without its cap',
    download: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Sega-Dreamcast-VMU.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sega-Dreamcast-VMU.jpg',
    credit: 'Evan-Amos',
    license: 'Public domain',
    alt: 'A Dreamcast memory unit: a tiny grey screen above a direction pad and A and B buttons',
    subjects: [],
    tags: [],
  },
  {
    id: 'img-ybor',
    kind: 'venue',
    place: '7th Avenue, Ybor City',
    download: 'https://upload.wikimedia.org/wikipedia/commons/2/29/YborCityAug20087thAvAcropolis.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:YborCityAug20087thAvAcropolis.jpg',
    credit: 'Infrogmation of New Orleans',
    license: 'CC BY-SA 3.0',
    alt: 'Historic brick buildings and palms along 7th Avenue in Ybor City, Tampa',
    subjects: [],
    tags: ['ybor', 'tampa history'],
  },
  {
    id: 'img-dunedin',
    kind: 'venue',
    place: 'Dunedin Marina',
    download: 'https://upload.wikimedia.org/wikipedia/commons/f/f0/Marina_Sunset_Dunedin_Florida_-_panoramio.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Marina_Sunset_Dunedin_Florida_-_panoramio.jpg',
    credit: 'mjdemay',
    license: 'CC BY-SA 3.0',
    alt: 'Sunset over the marina in Dunedin, Florida',
    subjects: [],
    tags: ['dunedin', 'marina'],
  },
];

/**
 * Best image for a subject: an explicit image id first, then an exact subject match, then the
 * first tag overlap. Only atmospheric (illustrative) photos are ever matched by tag: venue,
 * subject and contextual photos show one specific thing and never stand in for another.
 */
export function imageFor(subject: string, tags: string[] = []): EditorialImageMeta | null {
  // An explicit image id (a Drop item's or a discovery's `image`) names that one photo.
  const byId = IMAGES.find((i) => i.id === subject);
  if (byId) return byId;
  const exact = IMAGES.find((i) => i.subjects.includes(subject));
  if (exact) return exact;
  const lower = tags.map((t) => t.toLowerCase());
  return IMAGES.find((i) => i.kind === 'illustrative' && i.tags.some((t) => lower.some((l) => l.includes(t.toLowerCase())))) ?? null;
}

/** What a caption says the photograph shows, and how it relates to the entry beside it. */
export function imageLabel(meta: Pick<EditorialImageMeta, 'kind' | 'place' | 'depicts'>): string {
  if (meta.kind === 'subject' && meta.depicts) return `Photo: ${meta.depicts}`;
  if (meta.kind === 'contextual' && meta.depicts) return `Example: ${meta.depicts}`;
  if (meta.kind === 'venue' && meta.place) return `Photo: ${meta.place}`;
  return 'Illustrative photo';
}
