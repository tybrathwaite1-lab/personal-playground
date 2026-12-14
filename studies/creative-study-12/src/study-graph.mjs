// Creative Study 12, "The Living Playground": what this study adds to the sky built from content/ (build.mjs).
//
// The backbone is the validated production material: published Discovery records, the Drop's thread nodes
// and every non-draft Weekly Drop item, with their own `related` links. Each star carries the date it becomes
// public (`from`); the page shows only what is public on the visitor's date, so the sky grows week by week
// without anyone touching it. This file adds the Explore rooms, the two collectible subjects that are not in
// content/ yet (Ma, Bioluminescence) and a few authored links. Editorial notes start "Our pairing".

/** The date the research below was checked. */
export const CHECKED = '2026-12-14';

export const STUDY_NODES = [
  { id: 'explore-nhk', title: 'Tokyo, 1955 onward', kind: 'Explore room', year: 'from 1955', summary: 'Two sine waves and a ring modulator, as an instrument you can play: the technique NHK’s electronic music studio built pieces from.', home: { view: 'explore', room: 'nhk' } },
  { id: 'explore-detroit', title: 'Detroit, the 1980s', kind: 'Explore room', year: '1980s', summary: 'A sixteen-step drum machine you can program, beside the records that made techno.', home: { view: 'explore', room: 'detroit' } },
  { id: 'explore-superstudio', title: 'One building, everywhere', kind: 'Explore room', year: '1969', summary: 'Superstudio’s Continuous Monument as an idea you can push across a landscape.', home: { view: 'explore', room: 'superstudio' } },
  { id: 'explore-chess', title: 'The match moved to a ping-pong room', kind: 'Explore room', year: '1972', summary: 'Five moments of the Fischer–Spassky match in Reykjavík, stepped through one at a time.', home: { view: 'explore', room: 'chess' } },
  { id: 'explore-glow', title: 'Stir the water', kind: 'Explore room', year: 'Any night', summary: 'A dark tank of water that answers your hand with light, the way a bay full of dinoflagellates does.', home: { view: 'explore', room: 'glow' } },
  {
    id: 'ma', title: 'Ma', kind: 'Idea', year: 'Japan', collect: 'ma',
    summary: 'A Japanese word for the gap, the pause, the space between things, and the sense that the gap is part of the work.',
    facts: [
      'Ma (間) is usually translated as gap, space or pause.',
      'The character is a door (門) with the sun (日) inside it; an older form put the moon there, and Bernhard Karlgren described it as “a door through the crevice of which the moonshine peeps in”.',
      'In ikebana the space around the flowers matters as much as the flowers.',
      'Hayao Miyazaki, clapping for Roger Ebert: “The time in between my clapping is ma.”',
    ],
    sources: [['Ma (negative space)', 'Wikipedia', 'https://en.wikipedia.org/wiki/Ma_(negative_space)'], ['A perspective on the Japanese concept of ma', 'Japan House Los Angeles', 'https://japanhousela.com/articles/a-perspective-on-the-japanese-concept-of-ma']],
  },
  {
    id: 'bioluminescence', title: 'Bioluminescence', kind: 'Natural phenomenon', year: 'Every ocean', collect: 'glow',
    summary: 'Living things that make their own light. In the sea, tiny dinoflagellates flash blue when the water around them is disturbed.',
    facts: [
      'The light comes from a chemical reaction: a compound called luciferin reacts with an enzyme, luciferase.',
      'Dinoflagellates, single-celled plankton, glitter at the surface when water is disturbed, as in the wake of a boat at night.',
      'Bioluminescent sea life mostly glows blue and green, the colours that travel furthest through water.',
    ],
    sources: [['“Surprisingly widespread”: tiny creatures keep making the ocean glow electric blue', 'BBC Science Focus (15 November 2026)', 'https://www.sciencefocus.com/nature/dinoflagellates-bioluminescence']],
  },
];

export const STUDY_EDGES = [
  { from: 'explore-detroit', to: 'roger-linn-mpc', relation: 'pairs with', basis: 'editorial', note: 'Our pairing: two ways of building a beat by hand, step by step on a grid and finger by finger on pads.' },
  { from: 'explore-nhk', to: 'hosono-video-game-music', relation: 'pairs with', basis: 'editorial', note: 'Our pairing: a broadcaster’s studio making music from oscillators in 1950s Tokyo, and an album arranged from arcade-game sounds in 1984.' },
  { from: 'explore-superstudio', to: 'nakagin-capsule-tower', relation: 'pairs with', basis: 'editorial', note: 'Our pairing: two visions of the future city, a grid drawn across the planet in 1969 and capsules built in Tokyo in 1972.' },
  { from: 'explore-chess', to: 'evo-moment-37', relation: 'pairs with', basis: 'editorial', note: 'Our pairing: two matches people still replay moment by moment, decades later.' },
  { from: 'ma', to: 'hayao-miyazaki', relation: 'described by', basis: 'fact', note: 'Miyazaki explained ma to Roger Ebert by clapping: the time between the claps.' },
  { from: 'ma', to: 'moebius', relation: 'pairs with', basis: 'editorial', note: 'Our pairing: empty space doing the work, in a Japanese idea and across Moebius’s open desert pages.' },
  { from: 'ma', to: 'music-for-airports', relation: 'pairs with', basis: 'editorial', note: 'Our pairing: music built to leave room, and a word for the room it leaves.' },
  { from: 'bioluminescence', to: 'explore-glow', relation: 'is shown in', basis: 'editorial', note: 'Our pairing: the same blue light, as a room in Explore you can stir with your hand.' },
  { from: 'bioluminescence', to: 'weedon-sunrise', relation: 'pairs with', basis: 'editorial', note: 'Our pairing: two reasons to be by the water in the dark, one at night and one just before dawn.' },
];

/** Collectibles: subjects that open as a floating card with their own way of being looked at. */
export const COLLECTIBLES = {
  dreamcast: { id: 'dreamcast', mode: 'object', images: ['img-dreamcast-controller-vmu', 'img-dreamcast-console', 'img-dreamcast-vmu'],
    facts: ['Sega’s last home console: released in Japan in 1998, discontinued in 2001.', 'The first major console with a modem in the box, which Phantasy Star Online put to use in 2000.', 'Its controller holds a Visual Memory Unit: a memory card with its own small screen and buttons.'],
    sources: [['Sega Dreamcast', 'Wikipedia', 'https://en.wikipedia.org/wiki/Dreamcast']] },
  ma: { id: 'ma', mode: 'type' },
  bioluminescence: { id: 'bioluminescence', mode: 'water' },
};

/** Home: the editions and the illustrated cover each one gets. The live edition is the newest whose date has come. */
export const EDITIONS = {
  '001': { cover: 'homepages', line: 'The block after hours. Most windows are dark; six rooms are still up, watching something.' },
  '003': { cover: 'shopfront', line: 'The block on a grey afternoon. Six rooms where somebody is taking a sound apart to see how it works.' },
  '002': { cover: 'capsule', line: 'The same block in the early morning, around the year 2000. Six rooms are up already, each one sure about the future.' },
  '004': { cover: 'shopfront', line: 'The same block on a grey afternoon. Six rooms where something was being made before anyone was queueing for it.' },
  '005': { cover: 'panels', line: 'The block at apricot sunset. Six rooms are lit, and in each one somebody is drawing a world by hand.' },
  '006': { cover: 'homepages', line: 'The block after midnight. Most of the lights are out. Six never went off.' },
};
