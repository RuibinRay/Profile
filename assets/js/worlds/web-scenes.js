/*
 * web-scenes.js — the pixel landscapes behind Website World (websites.html): one for each website, taken
 * from what that site is about. Same rules as pixel/scenes.js, whose brushes they use: a scene is a
 * function (g, w, h, time, travel) that paints a small buffer in true pixels; `travel` is how far the page
 * has been scrolled through this world, in screens (about -1 when it comes in, 0 when its top reaches the
 * top of the window). Shapes come from a seed, so a world looks the same on every visit.
 */
import { rolls, sky, stars, hills, ground } from '../pixel/scenes.js?v=20261224a';

const R = Math.round, F = Math.floor, S = Math.sin, C = Math.cos, TAU = Math.PI * 2;
const mod = (a, n) => ((a % n) + n) % n;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const box = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(R(x), R(y), R(w), R(h)); };
function disc(g, c, cx, cy, r) { g.fillStyle = c; for (let y = -R(r); y <= r; y++) { const q = R(Math.sqrt(Math.max(0, r * r - y * y))); g.fillRect(R(cx) - q, R(cy) + y, q * 2 + 1, 1); } }
function ring(g, c, cx, cy, r, t) { g.fillStyle = c; const n = Math.ceil(r * 7); for (let i = 0; i < n; i++) g.fillRect(R(cx + C(i / n * TAU) * r), R(cy + S(i / n * TAU) * r), t || 1, t || 1); }
function line(g, c, x0, y0, x1, y1, t) { g.fillStyle = c; const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)))); for (let i = 0; i <= n; i++) g.fillRect(R(x0 + (x1 - x0) * i / n), R(y0 + (y1 - y0) * i / n), t || 1, t || 1); }
/** A colour between two, for the scenes whose light changes as you scroll. */
function mix(a, b, f) { const p = (s, i) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => R(p(a, i) + (p(b, i) - p(a, i)) * f).toString(16).padStart(2, '0')).join(''); }
/** The colour at 0…1 along a list. */
export function ramp(list, f) { const x = clamp(f, 0, 1) * (list.length - 1), i = Math.min(list.length - 2, F(x)); return mix(list[i], list[i + 1], x - i); }
/** Rows of short dashes: water. */
function water(g, w, h, y0, base, a, b, time, step) { box(g, base, 0, y0, w, h - y0); for (let y = y0 + 1; y < h; y += 2) for (let x = mod(y * 7 + F(time * (3 + y % 3)), step || 9) - 3; x < w; x += step || 9) box(g, y % 4 ? a : b, x, y, 2 + y % 3, 1); }

export const SPECTRUM = ['#ff5a4c', '#ff7a45', '#ffa032', '#ffd22e', '#c8ec38', '#5edc7a', '#35dcb0', '#45d8e8', '#48a8ff', '#6f86ff', '#9a78f8', '#da76ea'];

/** The start and the end of the page: a wireframe sea with small browser windows drifting over it. */
function web(g, w, h, time, travel) {
  box(g, '#0b1c4a', 0, 0, w, h);
  g.fillStyle = '#1a3f74';
  for (let x = -mod(time * 3, 16); x < w; x += 16) g.fillRect(R(x), 0, 1, h);
  for (let y = -mod(travel * 40, 12); y < h; y += 12) g.fillRect(0, R(y), w, 1);
  const n = Math.max(7, R(w * h / 4200)), r = rolls('windows', n * 6), paper = ['#f3ead2', '#7fd6cf', '#f6c443', '#ffb3cd', '#b6c1ee'];
  for (let i = 0; i < n; i++) {
    const ww = 18 + F(r[i] * 16), hh = 13 + F(r[i + n] * 10);
    const x = mod(r[i + n * 2] * w + time * (0.8 + r[i + n * 3] * 2), w + 60) - 40, y = mod(r[i + n * 4] * h - travel * h * (0.25 + r[i + n * 5] * 0.4), h + 40) - 25;
    box(g, '#27336b', x - 1, y - 1, ww + 2, hh + 2); box(g, paper[i % 5], x, y + 4, ww, hh - 4);
    ['#f0525a', '#f6c443', '#2fd07a'].forEach((c, k) => box(g, c, x + 2 + k * 2, y + 1, 1, 1));
    for (let l = 0; l < 3; l++) box(g, '#3a4688', x + 3, y + 7 + l * 2, ww - 6 - (l === 2 ? 4 : 0), 1);
  }
}

/** RAY[32]: black, with the walk of coloured halls running to a point. The prism itself is drawn on the page, sharp. */
function ray32(g, w, h, time, travel) {
  box(g, '#0b0b0d', 0, 0, w, h);
  const cx = w / 2, cy = h * 0.5, z = mod(time * 0.12 + travel * 1.6, 1);
  for (let i = 9; i >= 0; i--) {
    const d = (i + 1 - z) / 10, s = 0.10 / Math.max(0.04, d), a = clamp(1 - d, 0, 1);
    const c = mix('#0b0b0d', SPECTRUM[mod(i + F(time * 0.12 + travel * 1.6), 12)], a * 0.2), hw = w * 0.5 * s * 1.2, hh = h * 0.5 * s * 1.2;
    box(g, c, cx - hw, cy - hh, hw * 2, 1); box(g, c, cx - hw, cy + hh, hw * 2, 1); box(g, c, cx - hw, cy - hh, 1, hh * 2); box(g, c, cx + hw, cy - hh, 1, hh * 2 + 1);
  }
  const n = 32, cw = w / n;
  for (let i = 0; i < n; i++) box(g, ramp(SPECTRUM, i / 31), i * cw, h - 4, Math.max(1, cw - 1), 4);
}

/** Sunflower Intelligence: a night of turning brushstrokes over a field of sunflowers. */
function sunflower(g, w, h, time, travel) {
  const hz = R(h * 0.66);
  box(g, '#10265c', 0, 0, w, hz);
  const eyes = [[0.2, 0.22, 26], [0.55, 0.13, 20], [0.83, 0.3, 30]];
  for (let y = 0; y < hz; y += 2) for (let x = (y >> 1) % 3; x < w; x += 3) {
    let v = S(x * 0.045 + y * 0.09 + time * 0.5) * 2;
    eyes.forEach(([ex, ey, er]) => { const d = Math.hypot(x - ex * w, (y - ey * h) * 1.2); if (d < er * 1.7) v = S(d * 0.55 - time * 1.6 + Math.atan2(y - ey * h, x - ex * w) * 2) * 2 + (d < er * 0.35 ? 9 : 0); });
    box(g, v > 6 ? '#ffd84a' : v > 1.2 ? '#7fa8e8' : v > 0.2 ? '#3f6cc0' : v > -1 ? '#23479a' : '#183678', x, y, 2, 1);
  }
  hills(g, w, 'sf-hill', hz - h * 0.12, h * 0.11, hz + 1, '#1d3f5c', travel * 16, 170, false, '#2f6470');
  box(g, '#2f5a28', 0, hz, w, h - hz); for (let y = hz; y < h; y += 3) for (let x = (y * 5) % 7; x < w; x += 7) box(g, '#4d8030', x, y, 1, 2);
  const r = rolls('sunflowers', 120);
  for (let row = 0; row < 3; row++) for (let i = 0; i < 12 + 3 * (2 - row); i++) {
    const k = row * 18 + i, rad = 3 + row * 2, x = mod(r[k] * (w + 40) * 1.2 - travel * (20 + row * 22), w + 24) - 12, y = hz + 2 + row * (h - hz) * 0.27 + r[k + 54] * 5, sway = S(time * 0.9 + k) * (1 + row * 0.4);
    line(g, '#7da43a', x, y + rad, x - sway, h);
    for (let p = 0; p < 18; p++) box(g, p % 3 ? '#ffc21f' : '#f08c12', x + C(p / 18 * TAU) * rad - 1, y + S(p / 18 * TAU) * rad - 1, 2 + (row > 1), 2 + (row > 1));
    disc(g, '#5a2f12', x, y, rad * 0.62); box(g, '#8a5320', x - 1, y - 1, 1, 1);
  }
}

/** Pura Vida: a volcano over the rainforest, a river, toucans. */
function puravida(g, w, h, time, travel) {
  const hz = R(h * 0.58);
  sky(g, w, h, ['#57b8c9', '#7ccdc9', '#a9ddc4', '#d9e8b6', '#f6dfa0'], hz);
  disc(g, '#fff3c0', w * 0.78, h * 0.16, 9);
  const vx = w * 0.42 - travel * 8, vh = h * 0.34;
  for (let y = 0; y < vh; y++) { const q = 4 + y * 0.95; box(g, y < 5 ? '#6f5a56' : '#4f7f7a', vx - q, hz - vh + y, q * 2, 1); box(g, '#3f6b6a', vx + q * 0.15, hz - vh + y, q * 0.85, 1); }
  for (let i = 0; i < 9; i++) { const p = mod(time * 0.09 + i / 9, 1); disc(g, p > 0.5 ? '#e9f0dc' : '#d6ddd0', vx + p * 34 + S(i * 3 + time * 0.4) * 2, hz - vh - p * 22, 2 + p * 5); }
  hills(g, w, 'pv-far', hz - h * 0.13, h * 0.13, h, '#3f9a6c', travel * 20, 150, true, '#58b27a');
  hills(g, w, 'pv-mid', hz - h * 0.02, h * 0.1, h, '#227a4c', travel * 38, 120, true, '#349660');
  water(g, w, R(h * 0.8), R(h * 0.72), '#2f9db0', '#5cc4cb', '#bdeee6', time, 11);
  hills(g, w, 'pv-near', h * 0.77, h * 0.09, h, '#0f4d31', travel * 60, 100, true, '#1c6a42');
  const r = rolls('pv', 60);
  for (let i = 0; i < 9; i++) {           // palms and broad leaves of the near bank
    const x = mod(r[i] * w * 1.4 - travel * 60, w + 40) - 20, y = h * 0.82 + r[i + 9] * 8, H = 16 + r[i + 18] * 16;
    line(g, '#5a3d22', x, y + 8, x + 2, y - H, 2);
    for (let k = 0; k < 7; k++) { const a = -2.9 + k * 0.45; for (let q = 0; q < 11; q++) box(g, k % 2 ? '#2f9a55' : '#1b7a40', x + 2 + C(a) * q, y - H + S(a) * q * 0.6 + q * q * 0.07 + S(time + i) * 0.4, 2, 1); }
  }
  for (let i = 0; i < 3; i++) {           // toucans
    const x = mod(time * (9 + i * 3) + r[i + 30] * w, w + 30) - 15, y = h * (0.2 + r[i + 40] * 0.2) + S(time * 2 + i) * 2, up = S(time * 9 + i) > 0;
    box(g, '#1a1a22', x, y, 6, 3); box(g, '#ffd23a', x + 5, y, 2, 2); box(g, '#ff7a1f', x + 7, y, 4, 2); box(g, '#1a1a22', x + 1, up ? y - 3 : y + 3, 4, 3);
  }
}

/** VRFB: two tanks of vanadium electrolyte, the stack between them, pumps that push the colour round. */
function vrfb(g, w, h, time, travel) {
  sky(g, w, h, ['#0c1c26', '#12303c', '#1a4450', '#245a64'], h);
  g.fillStyle = '#1f4a56'; for (let x = -mod(travel * 14, 14); x < w; x += 14) g.fillRect(R(x), 0, 1, h);
  const fl = R(h * 0.86); box(g, '#0a1a22', 0, fl, w, h - fl); box(g, '#37d3e6', 0, fl, w, 1);
  const tw = clamp(w * 0.17, 16, 52), th = h * 0.46, ty = fl - th, xa = w * 0.05, xb = w * 0.95 - tw, charge = 0.5 + 0.5 * S(time * 0.25);
  const A = ramp(['#3f7de0', '#35b08a', '#e8c93a'], charge), B = ramp(['#3aa564', '#3f7dc8', '#8a5ad8'], charge);     // V(IV) blue ⇄ V(V) yellow, V(III) green ⇄ V(II) violet
  [[xa, A], [xb, B]].forEach(([x, c], k) => {
    box(g, '#9fb6bf', x - 2, ty - 3, tw + 4, 3); box(g, '#2b444e', x - 2, ty, tw + 4, th); box(g, '#0f2630', x, ty, tw, th);
    const top = ty + th * 0.16; box(g, c, x, top, tw, fl - top);
    for (let i = 0; i < tw; i++) box(g, mix(c, '#ffffff', 0.45), x + i, top + S(i * 0.4 + time * 2 + k) * 1.2, 1, 1);
    for (let i = 0; i < 6; i++) box(g, mix(c, '#ffffff', 0.3), x + 3 + mod(i * 11, tw - 5), fl - mod(time * 7 + i * 17, th * 0.8), 1, 1);
    box(g, '#dff4f7', x + 2, ty + 4, 1, th - 8);
  });
  const cw = clamp(w * 0.2, 14, 64), cx = w / 2 - cw / 2, ch = h * 0.24, cy = fl - ch;
  box(g, '#c8d6da', cx - 3, cy - 2, 3, ch + 2); box(g, '#c8d6da', cx + cw, cy - 2, 3, ch + 2);
  for (let i = 0; i < cw; i += 3) { box(g, i % 2 ? '#4a5f68' : '#33464f', cx + i, cy, 2, ch); if (mod(i / 3 - F(time * 6), 6) === 0) box(g, '#7ff4ff', cx + i, cy + 2, 2, ch - 4); }
  const pipe = (x0, x1, y, c, dir) => { box(g, '#7e959e', Math.min(x0, x1), y - 1, Math.abs(x1 - x0), 4); for (let x = Math.min(x0, x1); x < Math.max(x0, x1); x++) box(g, mod(x - dir * time * 14, 8) < 5 ? c : mix(c, '#ffffff', 0.55), x, y, 1, 2); };
  pipe(xa + tw, cx - 3, cy + 4, A, 1); pipe(xa + tw, cx - 3, fl - 6, A, -1); pipe(cx + cw + 3, xb, cy + 4, B, -1); pipe(cx + cw + 3, xb, fl - 6, B, 1);
  for (let i = 0; i < 26; i++) { const r = rolls('electrons', 60); box(g, '#7ff4ff', mod(r[i] * w + time * (4 + r[i + 26] * 10), w), h * 0.06 + r[i + 26] * h * 0.26, 1, 1); }
}

/** CourtVision: the arena, the hoop, a three that keeps dropping, its arc drawn dot by dot. */
function court(g, w, h, time, travel) {
  const hz = R(h * 0.6);
  sky(g, w, h, ['#0c0908', '#15100d', '#1f1612', '#2a1c14'], hz);
  const r = rolls('crowd', 200);
  for (let y = R(h * 0.2); y < hz - 3; y += 4) for (let x = (y >> 2) % 2 * 2; x < w; x += 5) { const q = r[(x * 3 + y * 7) % 200]; box(g, q > 0.86 ? '#e2632a' : q > 0.6 ? '#4a342a' : '#33251f', x, y + (S(time * 3 + q * 20) > 0.6 ? -1 : 0), 3, 3); if (q > 0.965 && S(time * 5 + q * 900) > 0.93) box(g, '#ffffff', x, y, 2, 2); }
  for (let i = 0; i < 6; i++) { const x = w * (i + 0.5) / 6; box(g, '#fff0d0', x - 3, 3, 6, 2); for (let y = 6; y < hz; y += 3) for (let k = -1; k <= 1; k++) if ((y / 3 + k) % 2) box(g, '#3d2c22', x + k * y * 0.1, y, 1, 1); }
  for (let y = hz; y < h; y++) for (let x = 0; x < w; x += 12) box(g, (F((x + y * 3) / 12) + y) % 5 === 0 ? '#b06a34' : (F(x / 12) + (y >> 3)) % 2 ? '#c67a3e' : '#cf8548', x, y, 12, 1);
  box(g, '#fff4e0', 0, hz + 3, w, 1);
  const bx = R(w * 0.86 - travel * 18), by = R(h * 0.33);
  box(g, '#3a3a42', bx + 9, by - 2, 3, hz - by + 4); box(g, '#f6f3ec', bx + 5, by - 12, 3, 19); box(g, '#e2632a', bx + 4, by - 6, 1, 8); box(g, '#ff7a35', bx - 6, by + 3, 11, 2);
  for (let i = 0; i < 5; i++) box(g, '#e9e4da', bx - 5 + i * 2 + (i > 2 ? -1 : 0), by + 5, 1, 7 - Math.abs(2 - i));
  g.fillStyle = '#fff4e0'; for (let a = 0; a < 60; a++) g.fillRect(R(bx - C(a / 59 * Math.PI) * w * 0.34), R(hz + 6 + S(a / 59 * Math.PI) * (h - hz) * 0.6), 2, 1);
  const p = mod(time * 0.34, 1.35), sx = w * 0.12, sy = hz + 4, at = (q) => [sx + (bx - sx) * q, sy + (by + 3 - sy) * q - S(q * Math.PI) * h * 0.38];
  for (let q = 0; q < Math.min(1, p); q += 0.04) { const [x, y] = at(q); box(g, '#ffb27a', x, y, 1, 1); }
  const [x, y] = p < 1 ? at(p) : [bx, by + 3 + (p - 1) * h * 0.8];
  disc(g, '#e2632a', x, y, 4); line(g, '#5a2410', x - 4, y, x + 4, y); line(g, '#5a2410', x, y - 4, x, y + 4);
}

/** Goalvision: a stadium at night, floodlights, a mown pitch and a free kick that bends into the corner. */
function pitch(g, w, h, time, travel) {
  const hz = R(h * 0.56);
  sky(g, w, h, ['#04101c', '#071a2a', '#0b2639', '#113549'], hz); stars(g, w, h * 0.25, R(w * 0.2), time, 'gv');
  const r = rolls('stand', 220);
  for (let y = R(hz - h * 0.2); y < hz; y += 3) for (let x = 0; x < w; x += 3) { const q = r[(x * 5 + y * 11) % 220]; box(g, q > 0.9 ? '#c8f031' : q > 0.55 ? '#1d4257' : '#143145', x, y, 2, 2); if (q > 0.985 && S(time * 6 + q * 700) > 0.9) box(g, '#ffffff', x, y, 2, 2); }
  [0.1, 0.36, 0.64, 0.9].forEach((f, k) => { const x = w * f - travel * 10; box(g, '#2c4454', x, h * 0.1, 2, hz - h * 0.12); box(g, '#eafcff', x - 8, h * 0.06, 18, 6); for (let i = 0; i < 5; i++) box(g, '#8fdcf0', x - 7 + i * 4, h * 0.06 + 2, 2, 2);
    for (let y = R(h * 0.06) + 8; y < hz; y += 2) { const q = (y - h * 0.06) * 0.42; for (let z = -q; z < q; z += 6) if ((R(z) + y + k) % 4 === 0) box(g, '#2b6076', x + z, y, 1, 1); } });
  for (let y = hz; y < h; y++) { const d = (y - hz) / (h - hz), s = 8 + d * 34; for (let x = -s; x < w; x += s) box(g, F((x - w / 2 + travel * 30 * d) / s) % 2 ? '#1f8a44' : '#28a052', x, y, s, 1); }
  const gw = clamp(w * 0.24, 26, 76), gx = w * 0.62 - travel * 16, gh = h * 0.17;
  g.fillStyle = '#5b8494'; for (let i = 0; i < gw; i += 4) g.fillRect(R(gx + i), R(hz + 4 - gh), 1, R(gh)); for (let i = 0; i < gh; i += 4) g.fillRect(R(gx), R(hz + 4 - gh + i), R(gw), 1);
  box(g, '#ffffff', gx, hz + 4 - gh, gw, 2); box(g, '#ffffff', gx, hz + 4 - gh, 2, gh); box(g, '#ffffff', gx + gw - 2, hz + 4 - gh, 2, gh);
  box(g, '#dff7e4', 0, hz + 5, w, 1); g.fillStyle = '#dff7e4'; line(g, '#dff7e4', gx - 26, hz + 5, gx - 54, h * 0.76); line(g, '#dff7e4', gx - 54, h * 0.76, gx + gw + 54, h * 0.76); line(g, '#dff7e4', gx + gw + 26, hz + 5, gx + gw + 54, h * 0.76);
  const p = mod(time * 0.36, 1.3), at = (q) => [w * 0.1 + (gx + gw - 8 - w * 0.1) * q + S(q * Math.PI) * w * 0.13, h * 0.88 + (hz + 10 - gh - h * 0.88) * q - S(q * Math.PI) * h * 0.13];
  for (let q = 0; q < Math.min(1, p); q += 0.035) { const [x, y] = at(q); box(g, '#c8f031', x, y, 1, 1); }
  const [x, y] = at(Math.min(1, p)); disc(g, '#ffffff', x, y, 3.4 - Math.min(1, p) * 1.4); box(g, '#10222c', x, y, 1, 1);
}

/** Hola Ola: one beach day. The sun sets as you scroll, the wave rolls, a can is cooling in the sand. */
function beach(g, w, h, time, travel) {
  const hz = R(h * 0.55), f = clamp(travel * 0.6 + 0.5, 0, 1);
  sky(g, w, h, [['#86c8ee', '#8f7fd0', '#3a2f78'], ['#a9d8ee', '#c08cd2', '#5b3a90'], ['#ffd9d0', '#f49bc4', '#a04c9c'], ['#ffd2a8', '#ffb09a', '#e4668c'], ['#ffc27a', '#ffc978', '#ff8f62']].map((c) => ramp(c, f)), hz);
  const sy = hz - h * 0.27 + f * h * 0.24; disc(g, ramp(['#fff6cc', '#ffe08a', '#ff7a4a'], f), w * 0.5, Math.min(sy, hz + 2), clamp(w * 0.07, 9, 20));
  water(g, w, h, hz, ramp(['#2a9db8', '#a26cb8', '#54398c'], f), ramp(['#5cc6d2', '#e59ac0', '#8a5cb0'], f), '#ffe0c0', time, 10);
  const wy = h * 0.68 + S(time * 0.7) * 3;
  for (let x = 0; x < w; x++) { const y = wy + S(x * 0.05 + time) * 3 + S(x * 0.13) * 1.2; box(g, '#ff9f5a', x, y + 4, 1, h); box(g, '#ffffff', x, y, 1, 3); box(g, '#ffd9b0', x, y + 3, 1, 4); }
  const r = rolls('sand', 160); for (let i = 0; i < 70; i++) box(g, i % 3 ? '#f08a48' : '#ffc890', r[i] * w, h * 0.8 + r[i + 70] * h * 0.2, 1, 1);
  const cx = w * 0.16 - travel * 20, cy = h * 0.92; box(g, '#c4552a', cx - 1, cy, 16, 2); box(g, '#ff7a2f', cx, cy - 21, 10, 21); box(g, '#ffa04a', cx + 1, cy - 21, 2, 21); box(g, '#ffffff', cx, cy - 13, 10, 5); box(g, '#0f5a66', cx + 2, cy - 12, 6, 1); box(g, '#0f5a66', cx + 2, cy - 10, 6, 1); box(g, '#dfe6ea', cx + 1, cy - 23, 8, 2);
  [[0.02, 1], [0.99, -1]].forEach(([px, s], k) => { const x = w * px, y = h * 0.2; for (let q = 0; q < h * 0.66; q++) box(g, q % 5 ? '#5a2f3c' : '#442231', x + s * S(q / h * 2.2) * 9, y + q, 4, 1); for (let l = 0; l < 7; l++) { const a = -2.8 + l * 0.42; for (let q = 0; q < 24; q++) box(g, l % 2 ? '#1c6a5c' : '#124c46', x + C(a) * q, y + S(a) * q * 0.5 + q * q * 0.028 + S(time * 0.9 + k + q * 0.1), 3, 2); } });
}

/** Rica Beef: a grill in the dark, embers going up, and the sound of the bite as a red wave. */
function grill(g, w, h, time, travel) {
  sky(g, w, h, ['#0a0403', '#130605', '#200907', '#360d08', '#5a150b'], h);
  const mid = h * 0.24, snap = Math.pow(Math.max(0, S(time * 1.6)), 8);
  for (let x = 0; x < w; x += 3) { const n = Math.abs(S(x * 0.31) * S(x * 0.077 + 1) + S(x * 0.9) * 0.35), a = 2 + n * h * (0.05 + 0.13 * snap) * Math.exp(-Math.pow((x / w - mod(time * 0.12, 1.2) + 0.1) * 4, 2)); box(g, a > 8 ? '#ff4a2e' : '#8a2216', x, mid - a, 2, a * 2); }
  const gy = R(h * 0.78);
  for (let y = gy; y < h; y++) for (let x = 0; x < w; x += 2) { const q = S(x * 0.21 + S(y * 0.5) * 2 + time * 0.8) + S(x * 0.07 - time * 0.5 + y * 0.3); box(g, q > 1.1 ? '#ffd27a' : q > 0.5 ? '#ff7a2a' : q > -0.3 ? '#c42e12' : '#5c140a', x, y, 2, 1); }
  for (let x = -mod(travel * 40, 11); x < w; x += 11) box(g, '#120606', x, gy - 3, 4, h); box(g, '#2c1210', 0, gy - 4, w, 3);
  const r = rolls('beef', 200), px = w * 0.2 - travel * 26;
  for (let i = 0; i < 3; i++) { const x = mod(px + i * w * 0.36, w + 40) - 20, y = gy - 9 + S(time * 2 + i) * 0.8; for (let k = 0; k < 9; k++) { const q = 11 - Math.abs(k - 4) * 1.6 + r[k + i * 9] * 3; box(g, '#8a1f12', x - q, y + k - 4, q * 2, 1); box(g, '#e8583a', x - q * 0.7 + r[k + 30] * 6, y + k - 4, 4 + r[k + 60] * 6, 1); if (k % 3 === 1) box(g, '#ffd9b8', x - 4 + r[k + 90] * 8, y + k - 4, 3, 1); } }
  for (let i = 0; i < 60; i++) { const p = mod(time * (0.08 + r[i] * 0.16) + r[i + 60], 1); box(g, p < 0.4 ? '#ffd27a' : p < 0.7 ? '#ff7a2a' : '#8a2216', r[i + 120] * w + S(time + i) * 4, gy - p * h * 0.8, 1, 1); }
}

/** YORAI: morning mist in Tarrazú, rows of coffee with red cherries. */
function coffee(g, w, h, time, travel) {
  sky(g, w, h, ['#7fa8c4', '#a3c2cc', '#c8d8cc', '#eee6c4'], h * 0.6);
  disc(g, '#fffbe0', w * 0.68, h * 0.2, 11);
  hills(g, w, 'yo-1', h * 0.2, h * 0.22, h, '#7d9aa6', travel * 8, 230, false, '#93adb4');
  const mist = (y, k) => { for (let j = 0; j < 9; j++) for (let x = 0; x < w; x++) if ((x + j * 2) % 3 && S(x * 0.03 + k + time * 0.25 + j * 0.3) > j * 0.17 - 0.5) box(g, '#e9efe4', x, y + j - 4, 1, 1); };
  mist(h * 0.42, 0);
  hills(g, w, 'yo-2', h * 0.4, h * 0.14, h, '#4c8066', travel * 20, 180, false, '#649a78'); mist(h * 0.56, 2);
  hills(g, w, 'yo-3', h * 0.55, h * 0.1, h, '#2f6a40', travel * 34, 150, false, '#438050');
  const r = rolls('cherries', 300);
  for (let row = 0; row < 5; row++) { const y = h * (0.66 + row * 0.085), s = 9 + row * 4, sh = travel * (36 + row * 14);
    box(g, '#8a5a34', 0, y + s * 0.5, w, 3 + row);
    for (let k = F(sh / s) - 1; k * s - sh < w + s; k++) { const i = mod(k, 60), x = k * s - sh, b = s * 0.62; disc(g, row % 2 ? '#1f6a34' : '#27783c', x, y, b); disc(g, '#3f9a4c', x - b * 0.25, y - b * 0.3, b * 0.45); for (let q = 0; q < 3 + row; q++) box(g, r[i + q * 11] > 0.3 ? '#e0322a' : '#f0a030', x - b * 0.7 + r[i + q * 40] * b * 1.4, y - b * 0.4 + r[i + q * 23 + 5] * b, 1 + (row > 2), 1 + (row > 2)); } }
}

/** R&B: a piano roll that never stops, the level meters under it, the keys at the bottom. */
function studio(g, w, h, time, travel) {
  box(g, '#0b0b10', 0, 0, w, h);
  const top = h * 0.1, ph = h * 0.55, lane = Math.max(4, ph / 20), cs = ['#8a6cff', '#37c8c0', '#e0587a', '#f0a840'], r = rolls('notes', 400), sh = time * 14 + travel * 60;
  for (let i = 0; i < 20; i++) box(g, i % 2 ? '#13131b' : '#101017', 0, top + i * lane, w, lane);
  for (let x = -mod(sh, 24); x < w; x += 24) box(g, '#22222e', x, top, 1, ph);
  for (let k = F(sh / 12) - 4; k * 12 - sh < w; k++) for (let v = 0; v < 4; v++) { const q = r[mod(k * 7 + v * 53, 400)]; if (q < 0.45) continue; const len = 6 + F(q * 26), y = top + (v * 5 + F(r[mod(k * 3 + v * 31, 400)] * 5)) * lane, x = k * 12 - sh, on = x < w * 0.5 && x + len > w * 0.5; box(g, on ? '#ffffff' : cs[v], x, y + 1, len, lane - 2); }
  box(g, '#ffffff', w * 0.5, top - 3, 1, ph + 6);
  const my = h * 0.86;
  for (let x = 0; x < w; x += 5) { const a = Math.abs(S(x * 0.13 + time * 3.1) * S(x * 0.041 - time * 1.7)) * h * 0.17; for (let y = 0; y < a; y += 3) box(g, y > h * 0.12 ? '#e0587a' : y > h * 0.07 ? '#f0a840' : '#37c8c0', x, my - y, 4, 2); }
  for (let i = 0; i * 7 < w; i++) { box(g, S(time * 4 + i * 5) > 0.93 ? cs[i % 4] : '#ece9f2', i * 7, h * 0.89, 6, h); if ([0, 1, 3, 4, 5].includes(i % 7)) box(g, '#15151c', i * 7 + 4, h * 0.89, 4, h * 0.065); }
}

/** Racimo: one bunch ripening. Scrolling takes the whole world from green to honey. */
function plantain(g, w, h, time, travel) {
  const f = clamp(travel * 0.55 + 0.5, 0, 1), bg = ramp(['#0f4a2c', '#5f7a1c', '#d89a18', '#7a3c12'], f), lo = mix(bg, '#000000', 0.28), hi = mix(bg, '#ffffff', 0.12);
  sky(g, w, h, [hi, bg, bg, lo], h);
  for (let i = 0; i < 9; i++) { const x = (i + 0.5) / 9 * w - travel * 12, a = S(time * 0.5 + i) * 2; for (let q = 0; q < h; q += 1) { const l = S(q / h * Math.PI) * 11; if ((q + i) % 9 < 7) box(g, i % 2 ? mix(bg, '#000000', 0.12) : mix(bg, '#000000', 0.19), x - l + a, q, l * 2, 1); } }
  const peel = ramp(['#5da032', '#b8bc2c', '#f8cc34', '#a8641c'], f), dark = mix(peel, '#000000', 0.3), lit = mix(peel, '#ffffff', 0.32), r = rolls('spots', 90);
  const bunch = (cx, s) => { line(g, mix(dark, '#000000', 0.2), cx, 0, cx, 16 * s, 2 * s); for (let row = 0; row < 3; row++) for (let i = -3; i <= 3; i++) { const bx = cx + i * 4.4 * s, by = (9 + row * 13) * s; for (let q = 0; q < 17 * s; q++) { const u = q / (17 * s), x = bx + i * (S(u * 2) * 2.6) * s, t = (2.6 + S(u * Math.PI) * 3) * s; box(g, dark, x - t / 2, by + q, t, 1); box(g, peel, x - t / 2, by + q, t * 0.75, 1); box(g, lit, x - t / 2 + t * 0.2, by + q, Math.max(1, t * 0.2), 1); if (f > 0.55 && r[(q * 3 + i * 7 + row * 11 + 40) % 90] > 1.15 - f * 0.45) box(g, '#4a2408', x - t * 0.2, by + q, 1, 1); } } };
  const s = clamp(w / 220, 0.7, 1.6); bunch(w * 0.13, s); bunch(w * 0.87, s * 1.15);
  for (let i = 0; i < 12; i++) { const p = mod(time * 0.05 + r[i], 1), x = r[i + 12] * w + S(time + i) * 5, y = p * (h + 10) - 5; box(g, mix(peel, '#ffffff', 0.4), x, y, 5, 2); box(g, peel, x + 1, y + 2, 4, 1); }
  for (let d = 0; d < 12; d++) box(g, d / 11 <= f ? lit : lo, w * 0.5 - 36 + d * 6, h - 9, 4, 4);        // the twelve days
}

/** Holdfast: storm swell on black rock, kelp that holds, rain. */
function storm(g, w, h, time, travel) {
  const hz = R(h * 0.48);
  sky(g, w, h, ['#23292c', '#353d40', '#4a5456', '#667072'], hz);
  if (S(time * 0.7) > 0.985) box(g, '#dfe8e6', 0, 0, w, hz);
  hills(g, w, 'hf-cloud', 0, h * 0.13, h * 0.02, '#1c2123', time * 3, 210, true);
  for (let k = 0; k < 4; k++) { const y0 = hz + k * h * 0.09; for (let x = 0; x < w; x++) { const y = y0 + S(x * (0.05 - k * 0.006) + time * (1 + k * 0.25) + k * 2 + travel * 3) * (3 + k * 2); box(g, ['#3d5355', '#2e4346', '#213437', '#16272a'][k], x, y, 1, h - y); if (S(x * 0.21 + k + time) > 0.1) box(g, k > 1 ? '#e6efeb' : '#93a8a6', x, y, 1, 1 + (k > 1)); } }
  hills(g, w, 'hf-rock', h * 0.74, h * 0.17, h, '#0f1312', travel * 44, 130, true, '#262d2a');
  for (let i = 0; i < 5; i++) { const x = mod(i * w / 4 - travel * 44, w + 30) - 15, p = mod(time * 0.5 + i * 0.37, 1); for (let q = 0; q < 14; q++) { const a = -Math.PI * (0.15 + q / 20), d = p * h * 0.2; box(g, '#eef6f2', x + C(a) * d, h * 0.79 + S(a) * d + p * p * h * 0.12, p < 0.6 ? 2 : 1, 1); } }
  const r = rolls('kelp', 40);
  for (let i = 0; i < 16; i++) { const x = mod(r[i] * w * 1.3 - travel * 58, w + 20) - 10, H = 16 + r[i + 16] * 26; for (let q = 0; q < H; q++) { const sx = x + S(q * 0.16 - time * 1.8 + i) * q * 0.16; box(g, i % 2 ? '#8aa81e' : '#5d7a18', sx, h - q, 2, 1); if (q % 5 === 0) box(g, '#c8ee2e', sx + (q % 10 ? 2 : -3), h - q, 3, 2); } }
  for (let i = 0; i < 80; i++) { const x = mod(i * 37.7 - time * 40, w + 10), y = mod(i * 61.3 + time * 150, h); line(g, '#8fa09e', x, y, x - 1, y + 4); }
}

/** Kalypt: a wet neon alley, the big moon, and Hex the chameleon on a wire, changing palette. */
function neon(g, w, h, time, travel) {
  const hz = R(h * 0.8);
  sky(g, w, h, ['#0a0418', '#160628', '#260a3c', '#430f56', '#6a1666'], hz);
  disc(g, '#e6d8f4', w * 0.72 - travel * 5, h * 0.17, clamp(w * 0.07, 9, 19)); disc(g, '#c3aede', w * 0.72 - travel * 5 + 4, h * 0.17 + 3, 4);
  const r = rolls('alley', 260), cs = ['#ff3d9a', '#35e6ff', '#c8ff3a', '#b05cff'];
  for (let L = 0; L < 3; L++) for (let i = -1; i < 14; i++) { const bw = 15 + L * 9, x = i * bw - mod(travel * (14 + L * 22), bw), k = mod(i + F(travel * (14 + L * 22) / bw), 20) + L * 20, side = Math.abs((x + bw / 2) / w - 0.5) * 2, H = h * (0.2 + r[k] * 0.16 + side * (0.12 + L * 0.13)); box(g, ['#2a0d40', '#1a0830', '#0d041c'][L], x, hz - H, bw - 1, H);
    for (let y = hz - H + 3; y < hz - 3; y += 5) for (let q = 2; q < bw - 4; q += 4) if (r[mod(k * 13 + R(y - hz) * 3 + q, 260)] > 0.7) box(g, L === 2 ? '#ff8ac4' : '#7a3a90', x + q, y, 2, 2);
    if (r[k + 60] > 0.55 && L) { const c = cs[k % 4], on = S(time * 7 + k * 9) > -0.93; box(g, on ? c : '#33124a', x + 3, hz - H + 6, 4, 14 + r[k + 100] * 10); for (let y = 0; y < 4; y++) box(g, '#0d041c', x + 4, hz - H + 8 + y * 4, 2, 2); } }
  box(g, '#0a0416', 0, hz, w, h - hz); for (let y = hz; y < h; y++) for (let x = (y * 3) % 4; x < w; x += 4) { const c = cs[mod(F((x + travel * 40) / 23), 4)]; if (S(x * 0.5 + y + time * 2) > 0.1) box(g, mix('#0a0416', c, 0.45), x, y, 3, 1); }
  const wy = h * 0.4; line(g, '#06020e', 0, wy, w, wy + 5);
  const pal = [['#c8ff3a', '#5f9a12'], ['#ff3d9a', '#8a1458'], ['#35e6ff', '#127a96'], ['#ffd23a', '#a8641a']][mod(F(time * 0.6), 4)], hx = w * 0.08 + mod(time * 2, w * 0.2), hy = wy - 9;
  box(g, pal[0], hx, hy + 1, 15, 7); box(g, pal[1], hx, hy + 6, 15, 2); box(g, pal[0], hx + 13, hy - 2, 8, 7); box(g, pal[1], hx + 13, hy - 5, 5, 3); box(g, '#ffffff', hx + 17, hy - 1, 3, 3); box(g, '#0a0416', hx + 18, hy, 1, 1);
  box(g, pal[1], hx + 2, hy + 8, 2, 3); box(g, pal[1], hx + 11, hy + 8, 2, 3); for (let a = 0; a < 26; a++) box(g, pal[0], hx - 4 + C(a * 0.36) * (5 - a * 0.17), hy + 6 + S(a * 0.36) * (5 - a * 0.17), 2, 2);
}

/** Fragua: the forge. The bar cools and heats, the hammer falls, sparks. */
function forge(g, w, h, time, travel) {
  sky(g, w, h, ['#060403', '#0b0604', '#140905', '#200d06'], h);
  for (let y = 0; y < h * 0.7; y += 9) for (let x = (y / 9 % 2) * 9 - 18; x < w; x += 18) box(g, '#150b07', x - mod(travel * 10, 18), y, 17, 8);
  const beat = mod(time * 0.8, 1), hit = beat < 0.12, bx = w * 0.5 - travel * 16, by = R(h * 0.8), bw = clamp(w * 0.3, 34, 100), heat = 0.75 + 0.25 * S(time * 0.8);
  for (let i = 9; i > 0; i--) { g.fillStyle = mix('#0b0604', '#ff6a1a', 0.05 * (10 - i) * heat * (hit ? 1.5 : 1) * 0.75); const q = i * h * 0.05; for (let y = -q; y < q; y += 2) { const xx = Math.sqrt(q * q - y * y) * 1.9; g.fillRect(R(bx - xx), R(by - 8 + y), R(xx * 2), 1); } }
  box(g, '#2c2624', bx - bw * 0.75, by, bw * 1.5, 8); box(g, '#48403c', bx - bw * 0.75, by, bw * 1.5, 1); box(g, '#1c1816', bx - bw * 0.35, by + 8, bw * 0.7, h); box(g, '#2c2624', bx - bw * 0.55, h - 8, bw * 1.1, 8);
  for (let y = 0; y < 9; y++) for (let x = 0; x < bw; x += 2) { const v = S(x * 0.22 + S(y * 1.1 + x * 0.05) * 1.8) * 0.5 + 0.5; box(g, ramp(['#c8340a', '#ff8a1a', '#ffd870', '#fff6d0'], v * heat), bx - bw / 2 + x, by - 9 + y, 2, 1); }
  const hy = by - 11 - (hit ? 0 : Math.min(1, (beat - 0.12) * 2.4) * h * 0.2 * (beat > 0.86 ? (1 - beat) / 0.14 : 1)); box(g, '#5c5450', bx - 9, hy - 14, 18, 14); box(g, '#8a807a', bx - 9, hy - 14, 18, 2); box(g, '#5a3a22', bx + 9, hy - 9, w, 4);
  const r = rolls('sparks', 150); for (let i = 0; i < 46; i++) { const p = beat, a = -Math.PI * r[i], v = (0.3 + r[i + 50]) * h * 0.62, x = bx + (r[i + 100] - 0.5) * bw * 0.6 + C(a) * v * p, y = by - 8 + S(a) * v * p + p * p * h * 0.42; if (p < 0.55 + r[i + 50] * 0.4) box(g, p < 0.25 ? '#fff6d0' : p < 0.5 ? '#ffb03a' : '#c8340a', x, y, p < 0.2 ? 2 : 1, 1); }
  ['#d8c070', '#d8962a', '#8a5230', '#3c6ac0'].forEach((c, i) => { const x = w * (0.08 + i * 0.055), y = h * 0.2; box(g, '#3a2a20', x, y - 9, 2, 9); for (let q = 0; q < 24; q++) box(g, q % 4 === 1 ? '#8f959a' : '#c0c6ca', x - 1, y + q, 4 * (1 - Math.max(0, q - 14) / 11), 1); box(g, c, x - 1, y, 1, 18); });
}

/** Longhand: one rope of dough that doubles as you scroll: 1, 2, 4 … 256. */
function noodle(g, w, h, time, travel) {
  box(g, '#1f3fd0', 0, 0, w, h); for (let y = 0; y < h; y += 8) for (let x = (y / 8 % 2) * 6; x < w; x += 12) box(g, '#2848da', x, y, 1, 1);
  const k = clamp(F((travel + 0.75) * 5), 0, 8), n = Math.min(64, 1 << k), span = Math.max(2, h * 0.34), cy = h * 0.24;
  for (let i = 0; i < n; i++) { const o = n === 1 ? 0 : (i / (n - 1) - 0.5), th = Math.max(1, R(11 / Math.sqrt(n * 1.7))); for (let x = 0; x < w; x++) { const u = x / w, sag = S(u * Math.PI) * h * 0.42, y = cy + sag + o * span * S(u * Math.PI) + S(x * 0.05 + time * 2 + i * 0.8) * (2.4 * S(u * Math.PI)); box(g, i % 3 === 1 ? '#ffe9a6' : '#f7d777', x, y, 1, th); if (th > 2) box(g, '#d8a840', x, y + th - 1, 1, 1); } }
  [[-1, '#f2b48c'], [w - 13, '#f2b48c']].forEach(([x, c]) => { box(g, c, x, cy - 7, 14, 15); box(g, '#d8906a', x, cy + 6, 14, 2); for (let q = 0; q < 4; q++) box(g, '#d8906a', x + (x < 0 ? 9 : 0), cy - 4 + q * 4, 5, 1); box(g, '#f4f0e6', x < 0 ? -1 : w - 5, cy - 9, 6, 19); });
  const bx = w * 0.5 - travel * 12, by = h * 0.86, bw = clamp(w * 0.17, 18, 44); for (let y = 0; y < 17; y++) { const q = bw * Math.sqrt(1 - y * y / 380); box(g, y === 4 || y === 6 ? '#e8421c' : '#fff6e2', bx - q, by + y, q * 2, 1); } box(g, '#c85a1c', bx - bw + 2, by, bw * 2 - 4, 3); for (let i = 0; i < bw * 1.6; i += 3) box(g, '#ffe9a6', bx - bw * 0.8 + i, by + 1 + (i % 2), 2, 1);
  for (let i = 0; i < 5; i++) for (let q = 0; q < 14; q++) if ((q + i + F(time * 4)) % 3) box(g, '#7f98f0', bx - bw * 0.6 + i * bw * 0.3 + S(q * 0.5 + time * 2 + i) * 2, by - 4 - q * 1.6, 1, 1);
}

/** Horæ: a whole day over the Greek sea as you scroll, and a clock that keeps the visitor's own time. */
function hours(g, w, h, time, travel) {
  const f = clamp(travel * 0.6 + 0.42, 0, 1), hz = R(h * 0.72);
  const day = [['#5a6aa4', '#7fb6e0', '#8a78b4', '#0a1230'], ['#c890a8', '#a4cfea', '#d0889c', '#101c44'], ['#f8c49a', '#c6e2f0', '#ffae7a', '#1a2c5c'], ['#ffe2b8', '#e4f1f4', '#ffcf94', '#28407a']].map((c) => ramp(c, f));
  sky(g, w, h, day, hz); if (f > 0.75) stars(g, w, hz * 0.7, R(w * 0.3), time, 'horae');
  const a = Math.PI * (1.08 + f * 0.92), sx = w / 2 + C(a) * w * 0.44, sy = hz + S(a) * h * 0.58; if (sy < hz) disc(g, f > 0.8 ? '#ffb27a' : '#fff6d4', sx, sy, 8);
  water(g, w, h, hz, ramp(['#4a6a98', '#3f8fc0', '#6a5a90', '#0c1838'], f), ramp(['#7f90b8', '#7fc0dc', '#b88098', '#22386a'], f), ramp(['#f8c49a', '#eafaff', '#ffcf94', '#5a78b0'], f), time, 10);
  const R0 = clamp(Math.min(w * 0.2, h * 0.19), 13, 42), cx = w * 0.5, cy = h * 0.25, now = new Date();
  disc(g, '#8f8a80', cx, cy, R0 + 2); disc(g, '#e6dfcf', cx, cy, R0 + 1); disc(g, '#fbf8f0', cx, cy, R0 - 1);
  for (let i = 0; i < 12; i++) { const q = i / 12 * TAU; line(g, '#2a2a32', cx + C(q) * R0 * 0.8, cy + S(q) * R0 * 0.8, cx + C(q) * R0 * 0.92, cy + S(q) * R0 * 0.92); }
  const hand = (t, l, c, k) => { const q = t * TAU - Math.PI / 2; line(g, c, cx, cy, cx + C(q) * R0 * l, cy + S(q) * R0 * l, k); };
  hand((now.getHours() % 12 + now.getMinutes() / 60) / 12, 0.5, '#1f3f9a', 2); hand((now.getMinutes() + now.getSeconds() / 60) / 60, 0.74, '#1f3f9a', 1); hand(now.getSeconds() / 60, 0.84, '#b8893a', 1);
  const stone = ramp(['#c8a8a8', '#f4efe4', '#d8a890', '#2c3a62'], f), sh = mix(stone, '#000000', 0.2); ground(g, w, h, R(h * 0.93), stone, sh);
  [0.05, 0.17, 0.83, 0.95].forEach((q, i) => { const x = w * q - travel * 6 * (i % 2 ? 1 : 2), cw = clamp(w * 0.045, 6, 13), top = h * (i === 1 ? 0.62 : 0.34); box(g, stone, x - cw * 0.7, top - 3, cw * 1.4, 3); box(g, stone, x - cw / 2, top, cw, h * 0.94 - top); for (let l = 1; l < cw; l += 3) box(g, sh, x - cw / 2 + l, top, 1, h * 0.94 - top); });
}

/** AI Kingdom: being built. A castle in scaffolding and three small lights that carry the blocks. */
function kingdom(g, w, h, time, travel) {
  const hz = R(h * 0.78);
  sky(g, w, h, ['#150f38', '#211650', '#35206a', '#5a3286', '#8f4f96'], hz); stars(g, w, hz * 0.6, R(w * 0.35), time, 'ak');
  hills(g, w, 'ak-far', hz - h * 0.12, h * 0.1, hz + 1, '#2a1b56', travel * 14, 170, false, '#3c2a70');
  ground(g, w, h, hz, '#1b1240', '#4a3486');
  const cx = w * (w > 150 ? 0.7 : 0.5) - travel * 16, u = clamp(w / 60, 2, 5), c = ['#7a62b8', '#6450a2'];
  const tower = (x, tw, th, done) => { for (let y = 0; y < th; y++) for (let i = 0; i < tw; i++) { const on = y < th * done; box(g, on ? c[(i + y) % 2] : '#251a50', cx + (x + i) * u, hz - (y + 1) * u, u - (on ? 0 : 1), u - (on ? 0 : 1)); } if (done >= 1) for (let i = 0; i < tw; i += 2) box(g, c[0], cx + (x + i) * u, hz - (th + 1) * u, u, u); };
  tower(-12, 4, 11, 1); tower(8, 4, 13, 0.7); tower(-3, 6, 17, 0.45); tower(-8, 5, 6, 1); tower(3, 5, 6, 0.8); box(g, '#ffd66b', cx - u, hz - 3 * u, 2 * u, 3 * u);
  ['#ffd66b', '#7ff0e0', '#ff9ad0'].forEach((k, i) => { const a = time * 0.7 + i * TAU / 3, x = cx + C(a) * w * 0.3, y = h * 0.4 + S(a * 1.4) * h * 0.13; for (let q = 1; q < 8; q++) box(g, mix('#35206a', k, 0.7 - q * 0.08), cx + C(a - q * 0.06) * w * 0.3, h * 0.4 + S((a - q * 0.06) * 1.4) * h * 0.13, 1, 1); disc(g, k, x, y, 2); box(g, '#ffffff', x, y, 1, 1); box(g, c[0], x - 2, y + 4, 4, 4); });
}

export const WEB_SCENES = {
  web, ray32, 'sunflower-intelligence': sunflower, 'pura-vida': puravida, 'vrfb-info': vrfb, 'courtvision-ai': court, 'goalvision-ai': pitch,
  'hola-ola': beach, 'rica-beef': grill, yorai: coffee, 'r-b': studio, racimo: plantain, holdfast: storm, kalypt: neon, fragua: forge,
  longhand: noodle, horae: hours, 'ai-kingdom': kingdom
};
