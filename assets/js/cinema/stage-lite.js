/*
 * stage-lite.js — the lighter stage: the same film without WebGL.
 *
 * Used on phones and low-power devices, when WebGL 2 is missing, when the WebGL stage cannot keep
 * up, and (in its calm form) when the visitor asks for reduced motion. Each painting is two images,
 * a far layer and a cut-out foreground (tools/prepare_paintings.py), moved with CSS transforms from
 * the same storyboard cameras; the transitions are clip-paths with a brushed edge, or plain
 * cross-fades in the calm form. Only compositor properties change while scrolling. The globe of chapter
 * four is drawn on a plain canvas (globe-flat.js).
 */
import { PAINTINGS } from './manifest.js';
import { SHOTS, sceneAt, cameraAt } from './storyboard.js';
import { clampCam, toScreen, anchorOf, ease, lerp } from './view.js';
import { best } from './formats.js';
import { createFlatGlobe } from './globe-flat.js';

// one jagged edge, reused for every brush sweep: how far each "bristle" runs ahead (fractions of the screen)
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const BRISTLES = [0.00, 0.07, 0.02, 0.11, 0.05, 0.14, 0.03, 0.09, 0.01, 0.12, 0.06, 0.10, 0.04];

export function createLiteStage(root, opts = {}) {
  const calm = !!opts.calm;
  root.classList.add('lite');
  root.innerHTML = '';
  const ring = document.createElement('div'); ring.className = 'lite__ring';
  const dimEl = document.createElement('div'); dimEl.className = 'lite__dim';
  // the burst of a star and the cloud of a gust, with a handful of petals blown across it
  const burst = document.createElement('div'); burst.className = 'lite__burst';
  const cloud = document.createElement('div'); cloud.className = 'lite__cloud';
  const puffFar = document.createElement('div'); puffFar.className = 'lite__puff lite__puff--far';
  const puffNear = document.createElement('div'); puffNear.className = 'lite__puff';
  cloud.appendChild(puffFar); cloud.appendChild(puffNear);
  let tint = '';
  const petals = [];
  for (let i = 0; i < 16; i++) { const e = document.createElement('i'); e.className = 'lite__petal'; cloud.appendChild(e); petals.push({ e, x: rnd(i), y: rnd(i + 40), s: 0.6 + rnd(i + 80) * 0.8, v: 0.7 + rnd(i + 120) * 0.6 }); }
  root.appendChild(ring); root.appendChild(burst); root.appendChild(cloud); root.appendChild(dimEl);
  // the globe of chapter four, drawn without WebGL (globe-flat.js)
  const globe = createFlatGlobe(root);
  let W = 1, H = 1;
  const pool = {};      // painting id → { el, bg, fg, ready }
  const camA = {}, camB = {};
  const state = { shot: SHOTS[0], cam: camA, shotB: null, camB: null, mix: 0 };

  function layer(id) {
    if (pool[id]) { pool[id].used = performance.now(); return pool[id]; }
    const p = PAINTINGS[id];
    const el = document.createElement('div'); el.className = 'lite__layer'; el.style.backgroundImage = `url(${p.blur})`;
    const mk = (src) => { const i = new Image(); i.decoding = 'async'; i.alt = ''; i.draggable = false; i.src = src; el.appendChild(i); return i; };
    const bg = mk(best(calm ? `${p.base}-1280` : p.layers.bg));
    const fg = calm ? null : mk(p.layers.fg);
    root.insertBefore(el, ring);
    // ready once the file has arrived; decoding ahead of the first paint is a bonus, never something to wait long for
    const done = (img) => (!img ? Promise.resolve() : new Promise((r) => { if (img.complete) r(); else { img.onload = img.onerror = r; } })
      .then(() => (img.decode ? Promise.race([img.decode().catch(() => {}), new Promise((r) => setTimeout(r, 250))]) : null)));
    const L = { el, bg, fg, used: performance.now() };
    L.ready = Promise.all([done(bg), done(fg)]).then(() => { el.classList.add('is-ready'); });
    pool[id] = L;
    return L;
  }
  function needed(t) {
    const sc = sceneAt(t), ids = [];
    const add = (s) => { if (s && ids.indexOf(s.painting) === -1) ids.push(s.painting); };
    add(sc.a); add(sc.b); add(SHOTS[(sc.b || sc.a).index + 1]); add(SHOTS[sc.a.index - 1]);
    return ids;
  }
  function ready(t) {
    const sc = sceneAt(t), ids = needed(t);
    ids.forEach(layer);
    Object.keys(pool).forEach((id) => { if (ids.indexOf(id) === -1) { pool[id].el.remove(); delete pool[id]; } });
    return Promise.all([sc.a.painting].concat(sc.b ? [sc.b.painting] : []).map((id) => layer(id).ready));
  }

  function resize() { W = root.clientWidth || window.innerWidth; H = root.clientHeight || window.innerHeight; }

  function pose(L, shot, c) {
    const ia = PAINTINGS[shot.painting].aspect;
    if (calm) { c.z = Math.min(c.z, 1.35); c.d = 0; }
    clampCam(c, ia, W / H);
    const w = W / H > ia ? W : H * ia, h = w / ia;
    const set = (img, z) => {
      if (!img) return;
      if (img._w !== w) { img.style.width = w + 'px'; img.style.height = h + 'px'; img._w = w; }
      img.style.transform = `translate3d(${(W / 2 - c.x * w * z).toFixed(2)}px,${(H / 2 - c.y * h * z).toFixed(2)}px,0) scale(${z.toFixed(4)})`;
    };
    set(L.bg, c.z);
    set(L.fg, c.z * (1 + c.d * 0.07));     // the foreground comes forward a little faster than the far layer
  }

  function wipe(m, dir) {
    // a polygon whose leading edge is ragged, like the side of a loaded brush
    const pts = [], n = BRISTLES.length, down = Math.abs(dir[1]) > Math.abs(dir[0]);
    const lead = lerp(-0.2, 1.22, m);
    if (down) {
      pts.push('0% 0%', '100% 0%');
      for (let i = n - 1; i >= 0; i--) pts.push(`${(i / (n - 1) * 100).toFixed(1)}% ${((lead + BRISTLES[i] * 1.4 - 0.1) * 100).toFixed(1)}%`);
    } else {
      pts.push('0% 0%');
      for (let i = 0; i < n; i++) pts.push(`${((lead + BRISTLES[i] - 0.06 + (i / n) * 0.08) * 100).toFixed(1)}% ${(i / (n - 1) * 100).toFixed(1)}%`);
      pts.push('0% 100%');
    }
    return `polygon(${pts.join(',')})`;
  }

  let shownA = null, shownB = null;
  function render(t) {
    const sc = sceneAt(t);
    const A = layer(sc.a.painting);
    cameraAt(sc.a, t, camA);
    pose(A, sc.a, camA);
    state.shot = sc.a; state.cam = camA; state.shotB = null; state.camB = null; state.mix = 0;
    let dim = camA.dim, B = null;
    if (sc.b) {
      B = layer(sc.b.painting);
      cameraAt(sc.b, t, camB);
      pose(B, sc.b, camB);
      const tr = sc.tr, m = sc.mix, g = ease.smooth(m);
      dim = lerp(camA.dim, camB.dim, g);
      state.shotB = sc.b; state.camB = camB; state.mix = g;
      let clip = '', op = 1, ringOp = 0, burstOp = 0, cloudOp = 0;
      if (calm) op = g;
      else if (tr.family === 'nova' || tr.family === 'gust') {
        // the camera falls into a point (a star, a cloud) and the next painting comes out of it
        const o = toScreen(camA, PAINTINGS[sc.a.painting].aspect, W, H, anchorOf(sc.a.painting, tr.a));
        // the pivot stays well inside the screen, so a turning layer never uncovers a strip at an edge
        const ox = Math.min(W * 0.82, Math.max(W * 0.18, o.x)), oy = Math.min(H * 0.82, Math.max(H * 0.18, o.y));
        const at = `${ox.toFixed(1)}px ${oy.toFixed(1)}px`;
        A.el.style.transformOrigin = at; B.el.style.transformOrigin = at;
        const zin = ease.smooth(Math.min(1, m / (tr.family === 'nova' ? 0.5 : 0.62)));
        const out = 1 - Math.pow(1 - ease.smooth(Math.max(0, (m - 0.4) / 0.6)), 2.2);
        if (tr.family === 'nova') {
          A.el.style.transform = `scale(${(1 + zin * zin * 1.6).toFixed(3)})`;
          // the house's own star is held in the heart of the burst, then the camera pulls back from it
          const ob = toScreen(camB, PAINTINGS[sc.b.painting].aspect, W, H, anchorOf(sc.b.painting, tr.b));
          const zb = 2.6 - out * 1.6, tx = -(1 - out) * zb * (ob.x - ox), ty = -(1 - out) * zb * (ob.y - oy);
          B.el.style.transform = `translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0) scale(${zb.toFixed(3)})`;
          const r = Math.pow(ease.smooth(Math.max(0, (m - 0.42) / 0.58)), 1.25) * Math.hypot(W, H) * 1.1;
          clip = `circle(${Math.max(0, r).toFixed(1)}px at ${at})`;
          const boom = ease.smooth(Math.min(1, Math.max(0, (m - 0.34) / 0.13))) * (1 - ease.smooth(Math.min(1, Math.max(0, (m - 0.52) / 0.34))));
          burstOp = Math.max(boom, zin * 0.35 * (m < 0.5 ? 1 : 0), m > 0.45 ? 0.55 * (1 - out) : 0);
          burst.style.transform = `translate3d(${ox.toFixed(1)}px,${oy.toFixed(1)}px,0) scale(${(0.4 + boom * 3.2 + zin).toFixed(3)})`;
          ringOp = m > 0.4 ? Math.sin(Math.PI * Math.min(1, (m - 0.4) / 0.55)) : 0;
          ring.style.transform = `translate3d(${ox.toFixed(1)}px,${oy.toFixed(1)}px,0) scale(${(Math.max(0, r) / 100).toFixed(3)})`;
        } else {
          A.el.style.transform = `rotate(${(zin * zin * 12).toFixed(2)}deg) scale(${(1 + zin * zin * 1.5).toFixed(3)})`;
          const z = 1 - out;
          B.el.style.transform = `rotate(${(-z * z * 10).toFixed(2)}deg) scale(${(1 + z * z * 1.6).toFixed(3)})`;
          // the swap happens while the cloud is thickest, so it is never seen
          op = ease.smooth(Math.min(1, Math.max(0, (m - 0.34) / 0.32)));
          cloudOp = Math.pow(Math.sin(Math.PI * m), 0.65);
          const want = tr.edge ? tr.edge[1] : '#ffb3cd';
          if (want !== tint) { tint = want; cloud.style.setProperty('--tint', want); }       // once per transition, never per frame
          const dir = tr.dir || [1, 0];
          // the banks of cloud blow past with the wind, the near one faster, and swell as the camera enters
          const sw = 1 + Math.sin(Math.PI * m) * 0.25;
          puffFar.style.transform = `translate3d(${((0.07 - m * 0.14) * W * dir[0]).toFixed(1)}px,${((0.04 - m * 0.08) * H).toFixed(1)}px,0) scale(${sw.toFixed(3)})`;
          puffNear.style.transform = `translate3d(${((0.13 - m * 0.26) * W * dir[0]).toFixed(1)}px,${((0.04 - m * 0.08) * H).toFixed(1)}px,0) scale(${(sw * 1.1).toFixed(3)})`;
          petals.forEach((pt, i) => {
            const k = (pt.x + m * 1.9 * pt.v) % 1.4 - 0.2, y = pt.y + Math.sin(m * 6 + i) * 0.04 + dir[1] * m * 0.4;
            pt.e.style.transform = `translate3d(${(k * W).toFixed(1)}px,${(y * H).toFixed(1)}px,0) rotate(${((m * 540 + i * 47) % 360).toFixed(0)}deg) scale(${pt.s.toFixed(2)})`;
          });
        }
      }
      else if (tr.family === 'portal') {
        const o = toScreen(camA, PAINTINGS[sc.a.painting].aspect, W, H, anchorOf(sc.a.painting, tr.a));
        const ox = lerp(Math.min(W, Math.max(0, o.x)), W / 2, g * 0.6), oy = lerp(Math.min(H, Math.max(0, o.y)), H / 2, g * 0.6);
        const r = Math.pow(m, 1.7) * Math.hypot(W, H) * 1.05;
        clip = `circle(${r.toFixed(1)}px at ${ox.toFixed(1)}px ${oy.toFixed(1)}px)`;
        ringOp = Math.sin(Math.PI * m);
        ring.style.transform = `translate3d(${ox.toFixed(1)}px,${oy.toFixed(1)}px,0) scale(${(r / 100).toFixed(3)})`;
      } else if (tr.family === 'swirl') {
        op = g;
        A.el.style.transform = `rotate(${(g * g * 10).toFixed(2)}deg) scale(${(1 + g * 0.18).toFixed(3)})`;
        B.el.style.transform = `rotate(${(-(1 - g) * (1 - g) * 10).toFixed(2)}deg) scale(${(1.18 - g * 0.18).toFixed(3)})`;
      } else clip = wipe(g, tr.dir || [1, 0]);
      B.el.style.clipPath = clip; B.el.style.webkitClipPath = clip;
      B.el.style.opacity = op;
      ring.style.opacity = ringOp;
      burst.style.opacity = burstOp.toFixed(3);
      cloud.style.opacity = cloudOp.toFixed(3);
    } else { ring.style.opacity = 0; burst.style.opacity = 0; cloud.style.opacity = 0; }
    const swirling = !!(sc.b && !calm && /^(swirl|nova|gust)$/.test(sc.tr.family));
    // while a layer zooms and turns it lives on its own compositor layer, so the phone does not repaint it every frame
    if (swirling) { A.el.classList.add('is-moving'); if (B) B.el.classList.add('is-moving'); }
    if (!swirling && wasSwirling) Object.keys(pool).forEach((id) => { const el = pool[id].el; el.style.transform = ''; el.style.transformOrigin = ''; el.classList.remove('is-moving'); });
    wasSwirling = swirling;
    // show only the layers on stage, the incoming one on top
    if (shownA !== A || shownB !== B) {
      Object.keys(pool).forEach((id) => {
        const L = pool[id], on = L === A || L === B;
        L.el.style.visibility = on ? 'visible' : 'hidden';
        L.el.style.zIndex = L === B ? 2 : 1;
        if (L !== B) { L.el.style.clipPath = ''; L.el.style.webkitClipPath = ''; L.el.style.opacity = 1; }
      });
      shownA = A; shownB = B;
    }
    state.dim = dim;
    dimEl.style.opacity = Math.min(0.75, dim * 1.15).toFixed(3);
  }
  let wasSwirling = false;

  resize();
  return {
    kind: 'lite', calm, state, globe,
    ready, render, resize,
    info() { return { tier: calm ? 'calm' : 'lite' }; },
    setPointer() {}, setPaused(p) { globe.setPaused(p || calm); }, setTier() {},
    size() { return { W, H }; },
    dispose() { globe.dispose(); root.innerHTML = ''; root.classList.remove('lite'); }
  };
}
