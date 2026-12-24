/*
 * backdrop.js — the world behind a planet page, drawn in true pixels and scaled up without smoothing.
 *   web      a wireframe sea with small browser windows drifting across it
 *   finance  candlestick charts walking from right to left, a gold average through them
 *   data     columns of zeros and ones falling, like the planet's surface
 * It moves slowly with time and a little with the scroll, stops when the tab is hidden, and holds still
 * for visitors who ask for less motion.
 */
export function startBackdrop(canvas, theme) {
  const g = canvas.getContext('2d');
  const still = (() => { try { return localStorage.getItem('rjy.motion') === 'gentle'; } catch (e) { return false; } })();
  let W = 0, H = 0, S = 4, raf = 0, t0 = performance.now(), hidden = false;
  const hex = (s) => [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];
  const css = (c, a) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (a == null ? 1 : a) + ')';
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  function size() {
    S = window.innerWidth > 1200 ? 5 : 4;
    W = Math.ceil(window.innerWidth / S); H = Math.ceil(window.innerHeight / S);
    canvas.width = W; canvas.height = H;
    setup();
  }
  /* ---- web ---- */
  let wins = [];
  const PAPER = ['#f3ead2', '#7fd6cf', '#f6c443', '#ffb3cd', '#b6c1ee'].map(hex);
  /* ---- finance ---- */
  let candles = [];
  /* ---- data ---- */
  let drops = [];
  const G0 = ['01110', '10001', '10011', '10101', '11001', '10001', '01110'], G1 = ['00100', '01100', '00100', '00100', '00100', '00100', '01110'];
  function setup() {
    seed = 7;
    if (theme === 'web') {
      wins = Array.from({ length: Math.max(6, Math.round(W * H / 5200)) }, () => ({ x: rnd() * W, y: rnd() * H, w: 18 + (rnd() * 16 | 0), h: 13 + (rnd() * 10 | 0), v: 0.6 + rnd() * 1.4, c: PAPER[(rnd() * PAPER.length) | 0], d: 0.25 + rnd() * 0.5 }));
    } else if (theme === 'finance') {
      let p = H * 0.55; candles = [];
      for (let i = 0; i < Math.ceil(W / 6) + 40; i++) { const o = p; p += (rnd() - 0.47) * 9; p = Math.max(H * 0.2, Math.min(H * 0.85, p)); candles.push({ o, c: p, hi: Math.min(o, p) - rnd() * 6, lo: Math.max(o, p) + rnd() * 6 }); }
    } else {
      drops = Array.from({ length: Math.ceil(W / 7) }, (_, i) => ({ x: i * 7, y: rnd() * H * 1.4 - H * 0.4, v: 4 + rnd() * 9, len: 4 + (rnd() * 9 | 0), bits: Array.from({ length: 30 }, () => rnd() < 0.5) }));
    }
  }
  function glyph(bits, x, y, c) {
    g.fillStyle = c;
    const rows = bits ? G1 : G0;
    for (let j = 0; j < 7; j++) for (let i = 0; i < 5; i++) if (rows[j][i] === '1') g.fillRect(x + i, y + j, 1, 1);
  }
  function draw(now) {
    raf = 0;
    const t = (now - t0) / 1000, sc = window.pageYOffset / S;
    if (theme === 'web') {
      g.fillStyle = '#0b1c4a'; g.fillRect(0, 0, W, H);
      const off = (t * 3 + sc * 0.3) % 16;
      g.fillStyle = 'rgba(42,134,168,.55)';
      for (let x = -off; x < W; x += 16) g.fillRect(Math.round(x), 0, 1, H);
      for (let y = -((sc * 0.3) % 12); y < H; y += 12) g.fillRect(0, Math.round(y), W, 1);
      wins.forEach((w) => {
        const x = Math.round(((w.x + t * w.v) % (W + 60)) - 40), y = Math.round(((w.y - sc * w.d) % (H + 40) + H + 40) % (H + 40) - 20);
        g.fillStyle = '#27336b'; g.fillRect(x - 1, y - 1, w.w + 2, w.h + 2);
        g.fillStyle = css(w.c, 0.85); g.fillRect(x, y + 4, w.w, w.h - 4);
        g.fillStyle = '#f0525a'; g.fillRect(x + 2, y + 1, 1, 1); g.fillStyle = '#f6c443'; g.fillRect(x + 4, y + 1, 1, 1); g.fillStyle = '#2fd07a'; g.fillRect(x + 6, y + 1, 1, 1);
        g.fillStyle = 'rgba(58,70,136,.8)'; for (let l = 0; l < 3; l++) g.fillRect(x + 3, y + 7 + l * 2, w.w - 6 - (l === 2 ? 4 : 0), 1);
      });
    } else if (theme === 'finance') {
      g.fillStyle = '#07130f'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#10301f';
      for (let x = 0; x < W; x += 12) g.fillRect(x, 0, 1, H);
      for (let y = 0; y < H; y += 12) g.fillRect(0, y, W, 1);
      const shift = (t * 4 + sc * 0.5) % 6, first = Math.floor((t * 4 + sc * 0.5) / 6);
      let avg = null;
      for (let k = 0; k * 6 - shift < W + 6; k++) {
        const c = candles[(((first + k) % candles.length) + candles.length) % candles.length], x = Math.round(k * 6 - shift), up = c.c <= c.o;
        g.fillStyle = up ? 'rgba(47,208,122,.75)' : 'rgba(240,82,90,.75)';
        g.fillRect(x + 1, Math.round(c.hi), 1, Math.max(1, Math.round(c.lo - c.hi)));
        g.fillRect(x, Math.round(Math.min(c.o, c.c)), 3, Math.max(2, Math.round(Math.abs(c.c - c.o))));
        const m = (c.o + c.c) / 2; avg = avg == null ? m : avg + (m - avg) * 0.2;
        g.fillStyle = 'rgba(246,196,67,.8)'; g.fillRect(x, Math.round(avg) - 12, 6, 1);
      }
    } else {
      g.fillStyle = 'rgba(3,20,11,.35)'; g.fillRect(0, 0, W, H);
      if (!draw.cleared) { g.fillStyle = '#03140b'; g.fillRect(0, 0, W, H); draw.cleared = true; }
      drops.forEach((d) => {
        const y = still ? d.y : ((d.y + t * d.v) % (H + 80)) - 40;
        for (let k = 0; k < d.len; k++) {
          const yy = Math.round(y - k * 8);
          if (yy < -8 || yy > H) continue;
          const head = k === 0;
          glyph(d.bits[(k + Math.floor(t * 2)) % d.bits.length], d.x, yy, head ? '#d6fff0' : 'rgba(39,192,106,' + (0.75 - k / d.len * 0.65).toFixed(2) + ')');
        }
      });
    }
    if (!still && !hidden) raf = requestAnimationFrame(draw);
  }
  size(); draw(performance.now());
  let rz; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { size(); draw.cleared = false; if (!raf) draw(performance.now()); }, 150); });
  document.addEventListener('visibilitychange', () => { hidden = document.hidden; if (!hidden && !raf && !still) raf = requestAnimationFrame(draw); });
  if (still) window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(draw); }, { passive: true });
}
