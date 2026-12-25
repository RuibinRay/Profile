/*
 * photograph.js — the photograph behind the painting.
 *
 * Six of the film's paintings were made from a photograph. Hold the button on the wall label (or the
 * P key) and the paint is wiped off in broad strokes: the photograph stands where it was painted, the
 * same house, the same tree, the same shelves, under the same camera. Let go and the paint closes over
 * it. A short press keeps the photograph up until the next one, for anybody who cannot hold.
 *
 * It is one 2D canvas laid over whichever stage is running, so it is the same on a phone as on a
 * computer. The calm version cross-fades instead of wiping.
 */
import { PAINTINGS } from './manifest.js';
import { toScreen } from './view.js';

// Where each photograph sits inside its painting: left, top and width, as fractions of the painting.
// Worked out from matching points in the two pictures (a roof corner, a peak, the tip of a shoe), with one
// scale for both directions, so the photograph itself is never stretched.
const AT = {
  house:    [0.193, -0.196, 0.557],
  blossom:  [0.017, -0.290, 0.976],
  lanterns: [0.234, -0.122, 0.531],
  bookshop: [0.126, -0.442, 0.791],
  field:    [0, -0.084, 1],
  terraces: [-0.169, -0.261, 1.254]
};
const IN = 0.78, OUT = 0.42;             // seconds: unhurried to open, quick to let go
const ROWS = 7, HAIRS = 30, LAG = 0.24;  // the strokes that wipe the paint off, and how far apart they start

const DPR = () => Math.min(window.devicePixelRatio || 1, 1.75);
const clamp = (v) => Math.min(1, Math.max(0, v));
const smooth = (t) => t * t * (3 - 2 * t);
const rnd = (i) => { const x = Math.sin(i * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };

export function createPhotograph({ root, getStage, img, calm }) {
  const canvas = document.createElement('canvas');
  canvas.className = 'cine-stage__photo';
  canvas.hidden = true;
  root.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const mask = document.createElement('canvas'), mctx = mask.getContext('2d');
  const listeners = [];
  const shelf = {};                 // painting id → { pic, wide }
  let open = false, held = false, id = null, p = 0, last = '';

  const has = (which) => !!(AT[which] && PAINTINGS[which] && PAINTINGS[which].photo);
  const tell = () => listeners.forEach((fn) => fn(open, held));

  /** Which painting the wall label is about right now, and the camera looking at it. */
  function onStage() {
    const st = getStage(); if (!st) return null;
    const s = st.state, late = s.mix > 0.5 && s.shotB;
    return { which: (late ? s.shotB : s.shot).painting, cam: late ? s.camB : s.cam, size: st.size() };
  }

  // A photograph narrower than its painting melts into the paint at its sides.
  function feather(image, which) {
    const at = AT[which], c = document.createElement('canvas');
    c.width = image.naturalWidth; c.height = image.naturalHeight;
    const x = c.getContext('2d');
    x.drawImage(image, 0, 0);
    const soft = 0.055 / at[2], l = at[0] > 0.004, r = at[0] + at[2] < 0.996;
    if (l || r) {
      const g = x.createLinearGradient(0, 0, c.width, 0);
      g.addColorStop(0, l ? 'rgba(0,0,0,0)' : '#000'); g.addColorStop(soft, '#000');
      g.addColorStop(1 - soft, '#000'); g.addColorStop(1, r ? 'rgba(0,0,0,0)' : '#000');
      x.globalCompositeOperation = 'destination-in'; x.fillStyle = g; x.fillRect(0, 0, c.width, c.height);
    }
    return c;
  }
  function fetchInto(which, src, wide) {
    const image = new Image(); image.decoding = 'async'; image.src = src;
    return image.decode().then(() => {
      const e = shelf[which];
      if (e && !(e.wide > wide)) { e.pic = feather(image, which); e.wide = wide; last = ''; }
    }).catch(() => {});
  }
  /** Fetch a photograph ahead of the press (the middle size; the full one follows only when it is opened). */
  function warm(which) {
    if (!has(which) || shelf[which]) return;
    Object.keys(shelf).forEach((k) => { if (k !== id) delete shelf[k]; });       // one at a time in memory
    shelf[which] = { pic: null, wide: 0 };
    fetchInto(which, img.mid(PAINTINGS[which].photo), 1);
  }

  function show(asHold) {
    const on = onStage();
    if (!on || !has(on.which)) return false;
    if (id !== on.which) { id = on.which; p = 0; }
    warm(id);
    // drawn wider than the middle size is: the full photograph follows it
    const { W, H } = on.size, ia = PAINTINGS[id].aspect, wide = (toScreen(on.cam, ia, W, H, [1, 0]).x - toScreen(on.cam, ia, W, H, [0, 0]).x) * AT[id][2] * DPR();
    if (wide > 1250 && !shelf[id].full && !(navigator.connection && navigator.connection.saveData)) { shelf[id].full = true; fetchInto(id, PAINTINGS[id].photo.src, 2); }
    open = true; held = !!asHold; tell();
    return true;
  }
  function hide() { if (!open) return; open = false; held = false; tell(); }

  /* ---------- drawing ---------- */
  // Seven broad strokes, one below the other, left and right in turn, each a little curved. Each is a bundle
  // of bristles in small clumps that run ahead of or behind one another; the outer ones are thin and leave gaps.
  function wipe(v) {
    const w = mask.width, h = mask.height, th = h / ROWS, span = th * 1.75, run = 1 + (ROWS - 1) * LAG;
    mctx.clearRect(0, 0, w, h);
    mctx.lineCap = 'round'; mctx.strokeStyle = '#000';
    for (let r = 0; r < ROWS; r++) {
      const k = smooth(clamp(v * run - r * LAG));
      if (k <= 0) continue;
      const back = r % 2 === 1, bow = (0.35 + rnd(r + 3) * 0.3) * th;
      for (let j = 0; j < HAIRS; j++) {
        const n = r * 53 + j, edge = Math.abs(j / (HAIRS - 1) - 0.5) * 2;            // 0 in the middle of the brush, 1 at its side
        const behind = rnd(r * 17 + Math.floor(j / 3)) * 0.13 + rnd(n) * 0.07 + edge * edge * 0.06;
        const lead = -0.1 + k * 1.38 - behind;
        if (lead <= -0.08) continue;
        const y0 = (r + 0.5) * th + (j / (HAIRS - 1) - 0.5) * span + (rnd(n + 9) - 0.5) * th * 0.05;
        mctx.lineWidth = span / HAIRS * (edge > 0.74 ? 0.7 + rnd(n + 4) * 0.8 : 2);
        mctx.beginPath();
        for (let s = 0; s <= 10; s++) {
          const u = -0.1 + (lead + 0.1) * s / 10, x = (back ? 1 - u : u) * w, y = y0 + Math.sin(u * 2.4 + r * 1.7) * bow;
          if (s) mctx.lineTo(x, y); else mctx.moveTo(x, y);
        }
        mctx.stroke();
      }
    }
  }

  function draw(on) {
    const { W, H } = on.size, dpr = DPR();
    const cw = Math.round(W * dpr), ch = Math.round(H * dpr), pic = shelf[id].pic;
    const key = [cw, ch, p.toFixed(4), on.cam.x.toFixed(5), on.cam.y.toFixed(5), on.cam.z.toFixed(4), shelf[id].wide].join();
    if (key === last) return;
    last = key;
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, cw, ch);
    if (calm) ctx.globalAlpha = smooth(p);
    else if (p < 1) {
      const mw = Math.round(W / 2), mh = Math.round(H / 2);
      if (mask.width !== mw || mask.height !== mh) { mask.width = mw; mask.height = mh; }
      wipe(p);
      ctx.drawImage(mask, 0, 0, cw, ch);
      ctx.globalCompositeOperation = 'source-in';
    }
    // painting → screen, for the camera that is looking at it now
    const ia = PAINTINGS[id].aspect, o = toScreen(on.cam, ia, W, H, [0, 0]), x = toScreen(on.cam, ia, W, H, [1, 0]), y = toScreen(on.cam, ia, W, H, [0, 1]);
    ctx.setTransform((x.x - o.x) * dpr, (x.y - o.y) * dpr, (y.x - o.x) * dpr, (y.y - o.y) * dpr, o.x * dpr, o.y * dpr);
    const [l, t, w] = AT[id];
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(pic, l, t, w, w * ia * pic.height / pic.width);
  }

  return {
    has, warm, show, hide,
    isOpen: () => open, isHeld: () => held, showing: () => open || p > 0,
    onChange(fn) { listeners.push(fn); },
    /** Every frame: returns how much of the photograph is showing (0–1). */
    update(dt) {
      if (!open && p === 0) return 0;
      const on = onStage();
      if (!on || on.which !== id) { hide(); p = 0; }        // the film moved on to another painting
      else if (shelf[id] && shelf[id].pic) p = open ? Math.min(1, p + dt / IN) : Math.max(0, p - dt / OUT);
      else if (!open) p = 0;
      if (p > 0) { canvas.hidden = false; draw(on); }
      else if (!canvas.hidden) { canvas.hidden = true; canvas.width = canvas.height = 1; last = ''; }
      return p;
    }
  };
}
