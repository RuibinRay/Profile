/*
 * ray32-rooms.js — the 32 rooms of RAY[32], in the order of its spectrum (from src/data.js of github.com/RuibinRay/Ray32).
 * Their pictures are in assets/media/work/ray32/rooms/<id>.webp; their films are played from the site itself.
 */
export const SITE_URL = 'https://ruibinray.github.io/Ray32/';
export const ROOMS = [
  { id: 'x-ray', word: 'X-RAY', line: 'A ninja. Move over the mask and see who is under it.' },
  { id: 'foray', word: 'FORAY', line: 'Seven places in one take. Scroll to fly.' },
  { id: 'rayon', word: 'RAYON', line: 'Satin, thrown over something. Pull it off.' },
  { id: 'fray', word: 'FRAY', line: 'A knitted name with one loose end.' },
  { id: 'raygun', word: 'RAYGUN', line: 'Sixty seconds, too many saucers, and a beam that bounces.' },
  { id: 'pray', word: 'PRAY', line: 'Write a wish, light the lantern, let it go.' },
  { id: 'respray', word: 'RESPRAY', line: 'One page, eight designs. Spray the next one over the last.' },
  { id: 'tray', word: 'TRAY', line: 'A town in a box. Every shop is a website Ray has made with AI.' },
  { id: 'sunray', word: 'SUNRAY', line: 'The sky at your hour, worked out from physics. Move the sun.' },
  { id: 'raytrace', word: 'RAYTRACE', line: 'A lamp, from one sentence to the shop window.' },
  { id: 'ray-floret', word: 'RAY FLORET', line: 'A field of daisies that thinks your pointer is the sun.' },
  { id: 'crayon', word: 'CRAYON', line: 'Draw something. It gets up and walks.' },
  { id: 'raymarch', word: 'RAYMARCH', line: 'Slime. Poke it, stretch it, drop it.' },
  { id: 'cathode-ray', word: 'CATHODE RAY', line: 'An old monitor that runs whatever you type.' },
  { id: 'raycast', word: 'RAYCAST', line: 'A hedge maze in the shape of a name, drawn one ray at a time.' },
  { id: 'brayer', word: 'BRAYER', line: 'Ink the block, pull the print, keep the poster.' },
  { id: 'defray', word: 'DEFRAY', line: 'An app for splitting the bill, from sketch to finished.' },
  { id: 'stingray', word: 'STINGRAY', line: 'A lagoon from above. It follows you.' },
  { id: 'moray', word: 'MORAY', line: 'Black and white stripes. Slide them and an eel swims.' },
  { id: 'rayleigh', word: 'RAYLEIGH', line: 'This page is full of water.' },
  { id: 'float32array', word: 'FLOAT32ARRAY', line: 'A real neural network, all of it on the page. Draw a number.' },
  { id: 'astray', word: 'ASTRAY', line: 'A house in a snow globe on a desk in a house in a snow globe.' },
  { id: 'electric-ray', word: 'ELECTRIC RAY', line: 'Put your hand on the glass.' },
  { id: 'array', word: 'ARRAY', line: 'An array you can hear.' },
  { id: 'cosmic-ray', word: 'COSMIC RAY', line: 'A black hole, bending the light behind it.' },
  { id: 'disarray', word: 'DISARRAY', line: 'A heap of blocks, until the light hits it.' },
  { id: 'portray', word: 'PORTRAY', line: 'A quarter of a million grains that will draw anything you type.' },
  { id: 'grayscale', word: 'GRAYSCALE', line: 'One film, eight ways to lose its colour.' },
  { id: 'betray', word: 'BETRAY', line: 'Everything this page can tell about you without asking.' },
  { id: 'stray', word: 'STRAY', line: 'A cat walks across an article. The words get out of the way.' },
  { id: 'spray', word: 'SPRAY', line: 'A wall, eight cans, nobody watching.' },
  { id: 'hooray', word: 'HOORAY', line: 'You reached the end of the array.' }
];

/** The spectrum the rooms stand in, and the colour of room `i` in it. */
export const SPECTRUM = ['#ff5a4c', '#ff7a45', '#ffa032', '#ffd22e', '#c8ec38', '#5edc7a', '#35dcb0', '#45d8e8', '#48a8ff', '#6f86ff', '#9a78f8', '#da76ea'];
export function hue(i) {
  const x = i / (ROOMS.length - 1) * (SPECTRUM.length - 1), n = Math.min(SPECTRUM.length - 2, Math.floor(x));
  const c = (k, at) => parseInt(SPECTRUM[k].slice(at, at + 2), 16);
  return 'rgb(' + [1, 3, 5].map((at) => Math.round(c(n, at) + (c(n + 1, at) - c(n, at)) * (x - n))).join(', ') + ')';
}
