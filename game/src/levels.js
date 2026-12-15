// Level table for Twin Lanterns: each scene, its clock, its hint allowance,
// and every hidden difference as a spot (x, y, radius) in panel coordinates.
// The scene painters draw the "alt" panel by changing exactly these spots.

export const PANEL_W = 600;
export const PANEL_H = 520;

export const LEVELS = [
  {
    id: 'harbor', name: 'Harbor at Dusk', scene: 'harbor', time: 150, hints: 3,
    tagline: 'Gulls, sails and a lighthouse going to sleep.',
    diffs: [
      { id: 'gull',    x: 312, y: 66,  r: 30, label: 'a gull has flown off' },
      { id: 'lamp',    x: 512, y: 104, r: 34, label: 'the lighthouse lamp went dark' },
      { id: 'flag',    x: 368, y: 262, r: 30, label: 'the mast flag changed colour' },
      { id: 'sail',    x: 188, y: 340, r: 40, label: 'the big sail lost its stripe' },
      { id: 'window',  x: 466, y: 300, r: 30, label: 'a hut window went out' },
      { id: 'lantern', x: 72,  y: 414, r: 30, label: 'the pier lantern is missing' },
      { id: 'barrel',  x: 438, y: 468, r: 34, label: 'a barrel rolled away' },
    ],
  },
  {
    id: 'market', name: 'Night Market', scene: 'market', time: 165, hints: 3,
    tagline: 'Lanterns, dumplings and one very smug cat.',
    diffs: [
      { id: 'moon',    x: 528, y: 62,  r: 32, label: 'the moon shrank' },
      { id: 'sign',    x: 118, y: 150, r: 34, label: 'the noodle sign flipped' },
      { id: 'awning',  x: 320, y: 208, r: 42, label: 'the awning stripes changed' },
      { id: 'lantern', x: 462, y: 196, r: 30, label: 'a paper lantern vanished' },
      { id: 'cat',     x: 100, y: 392, r: 34, label: 'the cat changed colour' },
      { id: 'jars',    x: 286, y: 340, r: 36, label: 'a pickle jar is gone' },
      { id: 'price',   x: 438, y: 338, r: 30, label: 'the price tag changed' },
      { id: 'stool',   x: 520, y: 470, r: 34, label: 'an extra stool appeared' },
    ],
  },
  {
    id: 'garden', name: 'Observatory Garden', scene: 'garden', time: 180, hints: 3,
    tagline: 'Stars, a telescope and fireflies with secrets.',
    diffs: [
      { id: 'star',    x: 96,  y: 70,  r: 30, label: 'a bright star faded' },
      { id: 'dome',    x: 448, y: 192, r: 40, label: 'the dome slit closed' },
      { id: 'scope',   x: 338, y: 260, r: 40, label: 'the telescope tilted' },
      { id: 'owl',     x: 120, y: 224, r: 32, label: 'the owl blinked away' },
      { id: 'flowers', x: 210, y: 386, r: 36, label: 'the tulips changed colour' },
      { id: 'sign',    x: 492, y: 330, r: 32, label: 'the garden sign turned' },
      { id: 'duck',    x: 378, y: 440, r: 34, label: 'a duck joined the pond' },
      { id: 'bench',   x: 108, y: 424, r: 38, label: 'a cushion left the bench' },
      { id: 'firefly', x: 532, y: 238, r: 28, label: 'a firefly cluster moved' },
    ],
  },
  {
    id: 'station', name: 'Snowy Station', scene: 'station', time: 195, hints: 3,
    tagline: 'Last train, deep snow, ten quiet changes.',
    diffs: [
      { id: 'clock',   x: 300, y: 96,  r: 36, label: 'the station clock jumped' },
      { id: 'icicle',  x: 104, y: 170, r: 30, label: 'an icicle snapped off' },
      { id: 'poster',  x: 460, y: 187, r: 34, label: 'the poster changed colour' },
      { id: 'window',  x: 151, y: 304, r: 34, label: 'a carriage window darkened' },
      { id: 'number',  x: 330, y: 272, r: 32, label: 'the carriage number changed' },
      { id: 'lamp',    x: 528, y: 300, r: 30, label: 'the platform lamp went out' },
      { id: 'scarf',   x: 84,  y: 404, r: 34, label: 'the snowman lost his scarf' },
      { id: 'cases',   x: 245, y: 424, r: 38, label: 'a suitcase disappeared' },
      { id: 'tracks',  x: 434, y: 486, r: 36, label: 'footprints appeared in snow' },
      { id: 'wreath',  x: 470, y: 168, r: 30, label: 'the wreath lost its bow' },
    ],
  },
];

export function levelById(id) {
  return LEVELS.find((l) => l.id === id) || LEVELS[0];
}
