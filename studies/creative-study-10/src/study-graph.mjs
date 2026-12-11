// Creative Study 10: what this study adds to the Constellation built from content/ (build.mjs).
//
// The graph's backbone is the validated production material: published Discovery records (as of the study
// date), the Drop's thread nodes and every Weekly Drop item, with their own `related` links (`fact` or
// `editorial`). This file adds only the study's own pillar items (Explore rooms and Pulse flyers that already
// exist in Studies 08 and 09) and a few authored links that tie them into that graph.
//
// Rules kept from FOUNDATION §5: links are authored, not generated; documented links stay distinguishable
// from editorial associations; not every item gets a link (Explore's numbers and poster rooms and most of
// the Pulse board have none).

export const STUDY_DATE = '2026-12-11';

/** Pillar items that join the Constellation. `home` says where the item lives in the prototype. */
export const STUDY_NODES = [
  { id: 'explore-nhk', title: 'Tokyo, 1955 onward', kind: 'Explore room', year: 'from 1955', summary: 'Two sine waves and a ring modulator, as an instrument you can play: the technique NHK’s electronic music studio built pieces from.', home: { view: 'explore', room: 'nhk' } },
  { id: 'explore-detroit', title: 'Detroit, the 1980s', kind: 'Explore room', year: '1980s', summary: 'A sixteen-step drum machine you can program, beside the records that made techno.', home: { view: 'explore', room: 'detroit' } },
  { id: 'explore-superstudio', title: 'One building, everywhere', kind: 'Explore room', year: '1969', summary: 'Superstudio’s Continuous Monument as an idea you can push across a landscape.', home: { view: 'explore', room: 'superstudio' } },
  { id: 'explore-chess', title: 'The match moved to a ping-pong room', kind: 'Explore room', year: '1972', summary: 'Five moments of the Fischer–Spassky match in Reykjavík, stepped through one at a time.', home: { view: 'explore', room: 'chess' } },
  { id: 'pulse-evo', title: 'EVO Japan, Tokyo', kind: 'On the Pulse board', year: '29 April – 1 May 2027', summary: 'Watch the world’s best fighting-game players in person. You don’t have to compete to go.', home: { view: 'pulse', item: 'evo' } },
  { id: 'pulse-records', title: 'Flip through records at Daddy Kool', kind: 'On the Pulse board', year: 'Any day', summary: 'Go without a list. The record you leave with is usually not the one you came for.', home: { view: 'pulse', item: 'records' } },
  { id: 'pulse-artwalk', title: 'Second Saturday ArtWalk', kind: 'On the Pulse board', year: 'Saturday 12 December', summary: 'Walk in, look, walk out; the studios expect exactly that.', home: { view: 'pulse', item: 'artwalk' } },
];

/** Authored links. `editorial` notes start "Our pairing", as the production records do. */
export const STUDY_EDGES = [
  { from: 'explore-detroit', to: 'roger-linn-mpc', relation: 'pairs with', basis: 'editorial', note: 'Our pairing: two ways of building a beat by hand, step by step on a grid and finger by finger on pads.' },
  { from: 'explore-nhk', to: 'hosono-video-game-music', relation: 'pairs with', basis: 'editorial', note: 'Our pairing: a broadcaster’s studio making music from oscillators in 1950s Tokyo, and an album arranged from arcade-game sounds in 1984.' },
  { from: 'explore-superstudio', to: 'nakagin-capsule-tower', relation: 'pairs with', basis: 'editorial', note: 'Our pairing: two visions of the future city, a grid drawn across the planet in 1969 and capsules built in Tokyo in 1972.' },
  { from: 'explore-chess', to: 'evo-moment-37', relation: 'pairs with', basis: 'editorial', note: 'Our pairing: two matches people still replay moment by moment, decades later.' },
  { from: 'pulse-evo', to: 'evo-moment-37', relation: 'pairs with', basis: 'editorial', note: 'Our pairing: Moment #37 happened at Evo 2004; EVO Japan brings the series to Tokyo.' },
  { from: 'pulse-records', to: 'jaylib-champion-sound', relation: 'pairs with', basis: 'editorial', note: 'Our pairing: a record shop to flip through without a list, and an album two producers made by sending each other beats.' },
  { from: 'pulse-artwalk', to: 'artwalk-after-dark', relation: 'is the same monthly night as', basis: 'fact', note: 'The same Second Saturday ArtWalk, written up in Weekly Drop No. 01.' },
];

/** Home's Weekly Drop for the study: validated records and approved photos (src/data/images.ts). */
export const DROP = {
  title: 'Side by side',
  intro: 'Two players at one cabinet, two producers a few states apart, a room full of strangers, a voice on a friend’s beat.',
  features: [
    { id: 'evo-moment-37', verb: 'Watch', line: 'A few seconds from 2004 that fighting-game players still talk about.', image: 'img-daigo-evo-2011', note: null },
    { id: 'jaylib-champion-sound', verb: 'Listen', line: 'Put the whole thing on and let it run.', image: 'img-madlib-echoplex-2014', note: 'for a long drive, or a long night' },
    { id: 'japanese-game-centers', verb: 'Look', line: 'Somewhere to go when you have nowhere in particular to be.', image: 'img-mikado-takadanobaba-2024', note: null, lede: true },
    { id: 'nujabes-champloo', verb: 'Rediscover', line: 'From Weekly Drop No. 03, because it still sounds like a late night.', image: 'img-shing02-bpm-2011', note: 'one for after midnight' },
  ],
  // The living cover (Home direction, proposed concept): the same four, a different emphasis each day.
  // Wednesday and the weekend show the whole collection instead of a single cover.
  covers: { 1: 'jaylib-champion-sound', 2: 'japanese-game-centers', 3: null, 4: 'nujabes-champloo', 5: 'evo-moment-37', 6: null, 0: null },
  // Threads are shown on two features only; the others stay reachable inside the Constellation.
  hints: ['evo-moment-37', 'jaylib-champion-sound'],
};
