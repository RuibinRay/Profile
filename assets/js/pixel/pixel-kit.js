/*
 * pixel-kit.js — the pixel world's shared pieces, used by the film's gallery (the planet at the end of
 * Digital Creations) and by the games page (games.html).
 *
 *   pixelText(str, opts)   a line of text set in a 5 × 7 bitmap font, as crisp SVG squares at any size
 *   createPlanet(host, o)  a pixel planet that turns by itself and can be spun by dragging: one biome
 *                          for each game, lit and dithered like a sprite
 *
 * Nothing here is downloaded: the font is the table below and the planet is generated from a seed.
 */
import { EARTH } from './earth-map.js';

/* ------------------------------------------------------------------ the font: 5 wide, 7 tall */
const G = {
  A: '.###./#...#/#...#/#####/#...#/#...#/#...#', B: '####./#...#/#...#/####./#...#/#...#/####.', C: '.###./#...#/#..../#..../#..../#...#/.###.',
  D: '####./#...#/#...#/#...#/#...#/#...#/####.', E: '#####/#..../#..../####./#..../#..../#####', F: '#####/#..../#..../####./#..../#..../#....',
  G: '.###./#...#/#..../#.###/#...#/#...#/.###.', H: '#...#/#...#/#...#/#####/#...#/#...#/#...#', I: '#####/..#../..#../..#../..#../..#../#####',
  J: '..###/...#./...#./...#./...#./#..#./.##..', K: '#...#/#..#./#.#../##.../#.#../#..#./#...#', L: '#..../#..../#..../#..../#..../#..../#####',
  M: '#...#/##.##/#.#.#/#.#.#/#...#/#...#/#...#', N: '#...#/##..#/#.#.#/#..##/#...#/#...#/#...#', O: '.###./#...#/#...#/#...#/#...#/#...#/.###.',
  P: '####./#...#/#...#/####./#..../#..../#....', Q: '.###./#...#/#...#/#...#/#.#.#/#..#./.##.#', R: '####./#...#/#...#/####./#.#../#..#./#...#',
  S: '.####/#..../#..../.###./....#/....#/####.', T: '#####/..#../..#../..#../..#../..#../..#..', U: '#...#/#...#/#...#/#...#/#...#/#...#/.###.',
  V: '#...#/#...#/#...#/#...#/#...#/.#.#./..#..', W: '#...#/#...#/#...#/#.#.#/#.#.#/##.##/#...#', X: '#...#/#...#/.#.#./..#../.#.#./#...#/#...#',
  Y: '#...#/#...#/.#.#./..#../..#../..#../..#..', Z: '#####/....#/...#./..#../.#.../#..../#####',
  0: '.###./#...#/#..##/#.#.#/##..#/#...#/.###.', 1: '..#../.##../..#../..#../..#../..#../.###.', 2: '.###./#...#/....#/...#./..#../.#.../#####',
  3: '####./....#/....#/.###./....#/....#/####.', 4: '...#./..##./.#.#./#..#./#####/...#./...#.', 5: '#####/#..../####./....#/....#/#...#/.###.',
  6: '.###./#..../#..../####./#...#/#...#/.###.', 7: '#####/....#/...#./..#../..#../..#../..#..', 8: '.###./#...#/#...#/.###./#...#/#...#/.###.',
  9: '.###./#...#/#...#/.####/....#/....#/.###.',
  ' ': '...../...../...../...../...../...../.....', '-': '...../...../...../.###./...../...../.....', '.': '...../...../...../...../...../.##../.##..',
  ':': '...../.##../.##../...../.##../.##../.....', '!': '..#../..#../..#../..#../..#../...../..#..', "'": '..#../..#../...../...../...../...../.....',
  ',': '...../...../...../...../.##../..#../.#...', '?': '.###./#...#/....#/...#./..#../...../..#..', '/': '....#/....#/...#./..#../.#.../#..../#....',
  '&': '.##../#..#./#..#./.##../#.#.#/#..#./.##.#', '>': '.#.../..#../...#./....#/...#./..#../.#...', '<': '...#./..#../.#.../#..../.#.../..#../...#.',
  '+': '...../..#../..#../#####/..#../..#../.....', '*': '...../#.#.#/.###./#####/.###./#.#.#/.....'
};
const ALIAS = { '—': '-', '–': '-', '’': "'", '‘': "'", '·': '.' };
const SVGNS = 'http://www.w3.org/2000/svg';
/** The font table and its aliases, for drawing the same letters on a canvas (city/kit/draw.js). */
export const FONT = G, FONT_ALIAS = ALIAS;

/**
 * A line of pixel text as an SVG. Runs of lit pixels in a row become one rectangle. The SVG has no size
 * of its own: give it a height in CSS (its width follows). opts.shadow adds a one-pixel drop shadow.
 */
export function pixelText(str, opts = {}) {
  const text = String(str).toUpperCase().split('').map((c) => ALIAS[c] || c);
  const svg = document.createElementNS(SVGNS, 'svg');
  let x = 0, d = '';
  text.forEach((c) => {
    const rows = (G[c] || G['?']).split('/');
    for (let r = 0; r < 7; r++) {
      let run = -1;
      for (let k = 0; k <= 5; k++) {
        const on = k < 5 && rows[r][k] === '#';
        if (on && run < 0) run = k;
        if (!on && run >= 0) { d += 'M' + (x + run) + ' ' + r + 'h' + (k - run) + 'v1h-' + (k - run) + 'z'; run = -1; }
      }
    }
    x += c === ' ' ? 4 : 6;
  });
  const w = Math.max(1, x - 1), sh = opts.shadow ? 1 : 0;
  svg.setAttribute('viewBox', '0 0 ' + (w + sh) + ' ' + (7 + sh));
  svg.setAttribute('class', 'pxt' + (opts.cls ? ' ' + opts.cls : ''));
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('shape-rendering', 'crispEdges');
  if (sh) { const s = document.createElementNS(SVGNS, 'path'); s.setAttribute('d', d); s.setAttribute('transform', 'translate(1 1)'); s.setAttribute('class', 'pxt__shadow'); svg.appendChild(s); }
  const p = document.createElementNS(SVGNS, 'path'); p.setAttribute('d', d); p.setAttribute('class', 'pxt__ink'); svg.appendChild(p);
  svg.style.aspectRatio = (w + sh) + ' / ' + (7 + sh);
  return svg;
}

/* ------------------------------------------------------------------ the planet */
// The four games, as four lands. Each: two ground colours, a detail colour and how often it shows.
export const BIOMES = [
  { id: 'shattered-worlds', name: 'Shattered Worlds', land: ['#6a2fb8', '#9a3fd0'], spark: '#41e8d8', every: 0.1 },      // violet ruin, neon
  { id: 'moonkeeper', name: 'MoonKeeper', land: ['#b9bcc8', '#8f93a3'], spark: '#5d6072', every: 0.12 },                 // grey regolith, craters
  { id: 'blood-of-the-north', name: 'Blood of the North', land: ['#eef4ff', '#a9c9e8'], spark: '#2f6b4f', every: 0.16 },  // snow, pines
  { id: 'neo-earth', name: 'Neo Earth 2226', land: ['#1fb8a8', '#0f8a8e'], spark: '#ffd66b', every: 0.11 }                // teal city, lights
];
const SEA = ['#182a78', '#22399a', '#2d4bb8'];
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const hex = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];

function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/** The planet's map: MW × MH colours (equirectangular, wrapping in longitude). Four lands in four quarters. */
function makeMap(MW, MH, seed) {
  const rnd = rng(seed), GW = 16, GH = 8, grid = [];
  for (let i = 0; i < GW * GH; i++) grid.push(rnd());
  const noise = (u, v) => {       // smooth value noise, wrapping in u
    const x = u * GW, y = Math.min(GH - 1.001, v * (GH - 1)), x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0;
    const at = (i, j) => grid[(j * GW) + ((i % GW) + GW) % GW];
    const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    return (at(x0, y0) * (1 - sx) + at(x0 + 1, y0) * sx) * (1 - sy) + (at(x0, y0 + 1) * (1 - sx) + at(x0 + 1, y0 + 1) * sx) * sy;
  };
  const px = new Uint8Array(MW * MH * 3);
  const sea = SEA.map(hex), lands = BIOMES.map((b) => ({ land: b.land.map(hex), spark: hex(b.spark), every: b.every }));
  const ice = hex('#f4f8ff'), shore = hex('#4f74e0');
  // eight lands, two for each game, alternately north and south of the equator, so that whichever way the
  // planet is turned several of them are in view
  const C = [];
  for (let k = 0; k < 8; k++) C.push({ u: (k + 0.5) / 8, v: k % 2 ? 0.66 : 0.34, q: k % 4, r: 0.75 + rnd() * 0.35 });
  for (let j = 0; j < MH; j++) for (let i = 0; i < MW; i++) {
    const u = i / MW, v = j / MH, n = noise(u, v) * 0.65 + noise(u * 2 + 0.3, v) * 0.35, o = (j * MW + i) * 3;
    const lat = Math.abs(v - 0.5) * 2;
    let best = 9, q = 0;
    for (const c of C) { let du = Math.abs(u - c.u); if (du > 0.5) du = 1 - du; const d = Math.hypot(du * 8.2, (v - c.v) * 4.6) / c.r; if (d < best) { best = d; q = c.q; } }
    const edge = best + (n - 0.5) * 0.9;                       // the noise makes the coast
    let c;
    if (lat > 0.93 - n * 0.06) c = ice;
    else if (edge < 0.95) {
      const b = lands[q];
      // ground in two tones in broad patches, with a detail here and there (lights, craters, pines)
      c = rnd() < b.every * 0.45 ? b.spark : b.land[noise(u * 5 + 1.7, v * 1.3) > 0.5 ? 0 : 1];
    } else c = edge < 1.08 ? shore : sea[n > 0.55 ? 1 : 0];
    px[o] = c[0]; px[o + 1] = c[1]; px[o + 2] = c[2];
  }
  return px;
}


/* ------------------------------------------------------------------ three more worlds (the film's gallery) */
// The same globe with another surface: 'web' (browser windows on a wireframe sea), 'finance' (candlestick
// charts round the planet) and 'data' (a planet of zeros and ones). Each returns the same MW × MH map.
function themedMap(MW, MH, seed, theme) {
  const rnd = rng(seed), px = new Uint8Array(MW * MH * 3);
  const put = (i, j, c) => { if (j < 0 || j >= MH) return; const o = (j * MW + (((i % MW) + MW) % MW)) * 3; px[o] = c[0]; px[o + 1] = c[1]; px[o + 2] = c[2]; };
  const fill = (c) => { for (let j = 0; j < MH; j++) for (let i = 0; i < MW; i++) put(i, j, c); };
  const rect = (x, y, w, h, c) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) put(i, j, c); };
  if (theme === 'web') {
    const sea = hex('#0b1c4a'), sea2 = hex('#102660'), line = hex('#2a86a8');
    for (let j = 0; j < MH; j++) for (let i = 0; i < MW; i++) put(i, j, (i % 16 === 0 || j % 12 === 0) ? line : ((i >> 4) + (j / 12 | 0)) % 2 ? sea : sea2);
    const paper = ['#f3ead2', '#7fd6cf', '#f6c443', '#ffb3cd', '#b6c1ee', '#ffffff'].map(hex), bar = hex('#27336b'), ink = hex('#3a4688');
    const dots = ['#f0525a', '#f6c443', '#2fd07a'].map(hex);
    for (let r = 0; r < 2; r++) for (let k = 0; k < 6; k++) {
      const w = 20 + (rnd() * 8 | 0), h = 16 + (rnd() * 8 | 0), x = k * 32 + 3 + (rnd() * 6 | 0) + r * 14, y = 14 + r * 36 + (rnd() * 7 | 0);
      const body = paper[(k + r * 3) % paper.length], block = paper[(k + r * 3 + 2) % paper.length];
      rect(x - 1, y - 1, w + 2, h + 2, bar); rect(x, y + 4, w, h - 4, body); rect(x, y, w, 4, bar);
      dots.forEach((d, n) => put(x + 2 + n * 2, y + 1, d));
      rect(x + 2, y + 6, (w * 0.45) | 0, (h - 9) >> 1, block);                         // the picture
      for (let l = 0; l < 3; l++) rect(x + 3 + ((w * 0.45) | 0), y + 6 + l * 2, w - 6 - ((w * 0.45) | 0) - (l === 2 ? 3 : 0), 1, ink);   // lines of text
      rect(x + 2, y + h - 3, w - 4, 1, ink);
    }
  } else if (theme === 'finance') {
    const bg = hex('#07130f'), grid = hex('#123a2a'), up = hex('#2fd07a'), dn = hex('#f0525a'), gold = hex('#f6c443'), gold2 = hex('#c9962a');
    for (let j = 0; j < MH; j++) for (let i = 0; i < MW; i++) put(i, j, (i % 12 === 0 || j % 12 === 0) ? grid : bg);
    for (let band = 0; band < 2; band++) {
      const mid = band ? 66 : 30, prices = [];
      let pr = 0;
      for (let k = 0; k < MW / 6; k++) { pr += (rnd() - 0.46) * 7; pr *= 0.9; prices.push(pr); }
      const first = prices[0], lastP = prices[prices.length - 1];
      prices.forEach((v, k) => {
        v -= (lastP - first) * k / (prices.length - 1);                                  // the walk closes on itself round the planet
        const prev = k ? prices[k - 1] - (lastP - first) * (k - 1) / (prices.length - 1) : v - 2, c = v >= prev ? up : dn;
        const a = Math.round(mid - Math.max(v, prev)), b = Math.round(mid - Math.min(v, prev)), x = k * 6 + 1;
        for (let j = a - 2 - (rnd() * 3 | 0); j <= b + 2 + (rnd() * 3 | 0); j++) put(x + 1, j, c);   // the wick
        rect(x, a, 4, Math.max(2, b - a + 1), c);
        put(x + 2, Math.round(mid - v) + (band ? -9 : 9), gold); put(x + 5, Math.round(mid - v) + (band ? -9 : 9), gold);   // a gold average beside the candles
      });
    }
    for (let j = 0; j < 7; j++) for (let i = 0; i < MW; i++) { put(i, j, (i + j) % 5 ? gold : gold2); put(i, MH - 1 - j, (i + j) % 5 ? gold2 : gold); }   // gold caps
  } else if (theme === 'earth') {
    // the real Earth (earth-map.js): blue sea, green and ochre land, the countries I know in gold, ice at the poles
    const rows = EARTH.split('/'), sea = ['#173a8f', '#1d48a6'].map(hex), shore = hex('#3f6fd0'), ice = hex('#eef4ff');
    const land = ['#3f8f4a', '#5aa651', '#8aa24c', '#b59a5a'].map(hex), gold = ['#f6c443', '#ffd86b', '#e9a43b'].map(hex);
    const kind = new Uint8Array(MW * MH);
    rows.forEach((r, j) => { let i = 0; r.replace(/([slv])(\d+)/g, (m, c, n) => { for (let k = 0; k < +n; k++) kind[j * MW + i++] = c === 's' ? 0 : c === 'l' ? 1 : 2; return m; }); });
    for (let j = 0; j < MH; j++) for (let i = 0; i < MW; i++) {
      const k = kind[j * MW + i], lat = Math.abs(j + 0.5 - MH / 2) / (MH / 2);
      let c;
      if (k === 2) c = gold[rnd() < 0.18 ? 1 : rnd() < 0.1 ? 2 : 0];
      else if (k === 1) c = lat > 0.82 ? ice : land[(lat < 0.3 && rnd() < 0.35 ? 3 : 0) + (((i >> 2) + (j >> 2)) % 3 === 0 ? 1 : 0) + (rnd() < 0.08 ? 2 : 0)] || land[0];
      else {
        const near = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => { const jj = j + b; return jj >= 0 && jj < MH && kind[jj * MW + ((i + a + MW) % MW)]; });
        c = lat > 0.9 ? ice : near ? shore : sea[((i >> 3) + (j >> 3)) % 2];
      }
      put(i, j, c);
    }
  } else {
    const bg = hex('#03140b'), tones = ['#0f6b3a', '#27c06a', '#27c06a', '#7dffa0', '#d6fff0'].map(hex);
    fill(bg);
    for (let r = 0; r < MH / 8; r++) for (let k = 0; k < MW / 6; k++) {
      if (rnd() < 0.12) continue;
      const rows = G[rnd() < 0.5 ? '0' : '1'].split('/'), c = tones[(rnd() * tones.length) | 0];
      for (let j = 0; j < 7; j++) for (let i = 0; i < 5; i++) if (rows[j][i] === '#') put(k * 6 + i, r * 8 + j, c);
    }
  }
  return px;
}

/**
 * A pixel planet in `host`. o.theme: 'web', 'finance', 'data' or 'earth' for another surface (default: the lands of the games).
 * o.size: the disc in true pixels (it is scaled up by CSS, pixelated).
 * It turns by itself while `setActive(true)`; dragging spins it. Returns { el, setActive, dispose }.
 */
export function createPlanet(host, o = {}) {
  const N = o.size || 96, MW = 192, MH = 96, D = Math.PI / 180;
  const cv = document.createElement('canvas');
  cv.width = cv.height = N; cv.className = 'px-planet__disc';
  host.appendChild(cv);
  const g = cv.getContext('2d'), img = g.createImageData(N, N), map = o.theme ? themedMap(MW, MH, o.seed || 2226, o.theme) : makeMap(MW, MH, o.seed || 2226);
  // each pixel of the disc: its place on the unit sphere and how much light falls on it (four steps, dithered)
  const X = new Float32Array(N * N), Y = new Float32Array(N * N), Z = new Float32Array(N * N), L = new Float32Array(N * N), K = new Uint8Array(N * N);
  const light = [-0.5, 0.55, 0.67], ll = Math.hypot(...light);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const k = j * N + i, x = (i + 0.5) / N * 2 - 1, y = 1 - (j + 0.5) / N * 2, d = x * x + y * y;
    if (d > 1) continue;
    const z = Math.sqrt(1 - d);
    X[k] = x; Y[k] = y; Z[k] = z;
    K[k] = d > 0.9 ? 2 : 1;                                   // 2: the dark rim
    const dot = (x * light[0] + y * light[1] + z * light[2]) / ll;
    const lv = dot * 3.4 + 0.6 + (BAYER[(j & 3) * 4 + (i & 3)] / 16 - 0.5) * 0.9;     // dithered between steps
    L[k] = [0.42, 0.62, 0.82, 1, 1.16][Math.max(0, Math.min(4, Math.round(lv)))];
  }
  const view = { lon: o.lon || 20, lat: 12, vlon: 0, drag: null, moved: false };
  let active = false, raf = 0, last = 0, drawn = '';

  function paint() {
    const key = view.lon.toFixed(1) + ':' + view.lat.toFixed(1);
    if (key === drawn) return;
    drawn = key;
    const px = img.data, l0 = view.lon * D, p0 = view.lat * D, sp = Math.sin(p0), cp = Math.cos(p0);
    for (let k = 0, n = N * N; k < n; k++) {
      const o4 = k * 4;
      if (!K[k]) { px[o4 + 3] = 0; continue; }
      const x = X[k], y = Y[k], z = Z[k];
      const lat = Math.asin(Math.max(-1, Math.min(1, z * sp + y * cp)));
      let u = ((l0 + Math.atan2(x, z * cp - y * sp)) / (2 * Math.PI) + 0.5) % 1; if (u < 0) u += 1;
      const m = (Math.min(MH - 1, ((0.5 - lat / Math.PI) * MH) | 0) * MW + ((u * MW) | 0)) * 3;
      const s = K[k] === 2 ? L[k] * 0.55 : L[k];
      px[o4] = Math.min(255, map[m] * s); px[o4 + 1] = Math.min(255, map[m + 1] * s); px[o4 + 2] = Math.min(255, map[m + 2] * s); px[o4 + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  }
  function tick(now) {
    raf = 0;
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 0.016; last = now;
    if (!view.drag) {
      // it coasts after a spin, then settles back to its own slow turn
      view.vlon += ((o.still ? 0 : 9) - view.vlon) * Math.min(1, dt * 1.6);
      view.lon += view.vlon * dt;
    }
    paint();
    if (active) raf = requestAnimationFrame(tick); else last = 0;
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };

  // dragging: the surface follows the finger. A drag is not a click.
  const el = o.target || host;
  el.addEventListener('pointerdown', (e) => { view.drag = { x: e.clientX, y: e.clientY }; view.moved = false; view.px = e.clientX; });
  window.addEventListener('pointermove', (e) => {
    if (!view.drag) return;
    const dx = e.clientX - view.drag.x, dy = e.clientY - view.drag.y;
    if (Math.abs(e.clientX - view.px) > 6) view.moved = true;
    const k = 115 / Math.max(60, cv.clientWidth || N);
    view.lon -= dx * k; view.lat = Math.max(-55, Math.min(55, view.lat + dy * k));
    view.vlon = -dx * k * 30;
    view.drag = { x: e.clientX, y: e.clientY };
    if (!raf) paint();
  }, { passive: true });
  const up = () => { view.drag = null; };
  window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  el.addEventListener('click', (e) => { if (view.moved) { e.preventDefault(); e.stopPropagation(); view.moved = false; } }, true);
  el.addEventListener('dragstart', (e) => e.preventDefault());

  paint();
  return {
    el: cv,
    setActive(on) { if (on === active) return; active = on; if (on) wake(); },
    /** Spin up (landing on it). */
    whirl() { view.vlon = 260; active = true; wake(); },
    dispose() { active = false; if (raf) cancelAnimationFrame(raf); cv.remove(); }
  };
}
