/*
 * prism.js — RAY[32]'s own opening, small enough to stand on another page.
 *
 * The letters are the site's: 100 units tall, and its A is a glass prism (x 79 to 187). One white ray goes
 * in at the left of the A and comes out as thirty-two, one for each room, in the order of the spectrum. The
 * picture inside the A is a room; its name, its line and its cell in the strip change with it. The light
 * wanders by itself and follows a pointer; drawing a finger or the mouse along the strip leafs through the
 * rooms. In the calm version it holds still, and so it does after setStill(true); the strip works all the same.
 *
 * Used by Website World (webworld.js) and by the plain portfolio (portfolio.js); each page has its own
 * layout for .prism, .r32__now and .r32__strip.
 */
import { ROOMS, hue } from './ray32-rooms.js?v=20261224c';

const NS = 'http://www.w3.org/2000/svg';
const sv = (tag, at, ...kids) => { const e = document.createElementNS(NS, tag); Object.keys(at || {}).forEach((k) => e.setAttribute(k, at[k])); e.append(...kids); return e; };
const picOf = (r) => 'assets/media/work/ray32/rooms/' + r.id + '.webp';

export function createPrism({ h, calm, still = false }) {
  const glow = sv('path', { fill: 'url(#r32-in)', opacity: '.35' }), beam = sv('path', { fill: 'url(#r32-in)' }), inside = sv('g', { opacity: '.9' }), fan = sv('g', { mask: 'url(#r32-fade)' });
  const rays = ROOMS.map((r, k) => { const c = hue(k), a = sv('path', { style: 'fill:' + c }), b = sv('path', { style: 'fill:' + c }); fan.append(a); inside.append(b); return [a, b]; });
  const face = sv('image', { x: 57, y: -2, width: 152, height: 104, preserveAspectRatio: 'xMidYMid slice', 'clip-path': 'url(#r32-a)', opacity: '0' });
  const svg = sv('svg', { class: 'prism', viewBox: '0 0 241 100', 'aria-hidden': 'true' },
    sv('defs', {},
      sv('linearGradient', { id: 'r32-in', gradientUnits: 'userSpaceOnUse', x1: -330, y1: 0, x2: 60, y2: 0 }, sv('stop', { offset: 0, 'stop-color': '#fff', 'stop-opacity': .25 }), sv('stop', { offset: 1, 'stop-color': '#fff' })),
      sv('radialGradient', { id: 'r32-g', gradientUnits: 'userSpaceOnUse', cx: 165, cy: 55, r: 330 }, sv('stop', { offset: 0, 'stop-color': '#fff' }), sv('stop', { offset: 1, 'stop-color': '#fff', 'stop-opacity': .12 })),
      sv('mask', { id: 'r32-fade', maskUnits: 'userSpaceOnUse', x: 0, y: -400, width: 900, height: 900 }, sv('rect', { x: 0, y: -400, width: 900, height: 900, fill: 'url(#r32-g)' })),
      sv('clipPath', { id: 'r32-a' }, sv('path', { d: 'M133 12L179 95H87Z' }))),
    sv('path', { fill: '#4b4b4e', d: 'M0 0H51A30 30 0 0 1 64 57L79.9 85.4L72 100H47L36 78V100H0Z' }),
    sv('path', { fill: '#4b4b4e', transform: 'translate(141)', d: 'M0 0H38L50 25L62 0H100L69 60V100H54Z' }),
    glow, beam, fan,
    sv('path', { fill: '#23252a', 'fill-opacity': .86, d: 'M133 0L187 100H79Z' }), face, inside,
    sv('path', { fill: '#6d727c', 'fill-opacity': .75, 'fill-rule': 'evenodd', d: 'M133 0L187 100H79ZM133 12L87 95H179Z' }),
    sv('path', { fill: 'none', stroke: '#c9ced8', 'stroke-width': .5, d: 'M133 0L187 100H79Z' }));
  const pt = (x, y) => x.toFixed(2) + ' ' + y.toFixed(2);
  // the light: it meets the left side of the A at `t`, leaves by the right side, and opens into 32 rays
  function shine(t, tilt) {
    const ex = 133 - 54 * t, ey = 100 * t, sx = -420, sy = ey + (ex - sx) * Math.tan(tilt), o = t * 0.9 + 0.04, n = rays.length;
    beam.setAttribute('d', 'M' + pt(sx, sy - 2.4) + 'L' + pt(ex, ey - .8) + 'L' + pt(ex, ey + .8) + 'L' + pt(sx, sy + 2.4) + 'Z');
    glow.setAttribute('d', 'M' + pt(sx, sy - 40) + 'L' + pt(ex, ey - 1.4) + 'L' + pt(ex, ey + 1.4) + 'L' + pt(sx, sy + 40) + 'Z');
    const side = (k) => { const q = o + (k / n - .5) * 0.09; return [133 + 54 * q, 100 * q]; }, out = (k) => 0.1 + tilt * 0.35 + k / n * 0.66;
    rays.forEach(([a, b], k) => {
      const p = side(k), q = side(k + 1), c = out(k), d = out(k + 1.25);
      a.setAttribute('d', 'M' + pt(...p) + 'L' + pt(p[0] + 760 * Math.cos(c), p[1] + 760 * Math.sin(c)) + 'L' + pt(q[0] + 760 * Math.cos(d), q[1] + 760 * Math.sin(d)) + 'L' + pt(...q) + 'Z');
      b.setAttribute('d', 'M' + pt(ex, ey) + 'L' + pt(...p) + 'L' + pt(...q) + 'Z');
    });
  }
  shine(0.58, 0.32);

  const no = h('b'), word = h('span', { class: 'r32__word' }), line = h('span', { class: 'r32__line' });
  const now = h('p', { class: 'r32__now', 'aria-hidden': 'true' }, h('span', null, no, ' ', word), line);
  const strip = h('div', { class: 'r32__strip', 'aria-hidden': 'true' }, ROOMS.map((r, k) => h('i', { style: 'background:' + hue(k) })));
  let at = -1;
  function pick(k) {                                   // the room whose picture stands in the prism
    if (k === at) return;
    if (at >= 0) { strip.children[at].classList.remove('is-on'); rays[at][0].style.filter = ''; }
    at = k; strip.children[k].classList.add('is-on');
    no.textContent = String(k).padStart(2, '0'); word.textContent = ROOMS[k].word; line.textContent = ROOMS[k].line;
    face.setAttribute('href', picOf(ROOMS[k])); face.setAttribute('opacity', '1');
    new Image().src = picOf(ROOMS[(k + 1) % ROOMS.length]);      // the next one, so it is there when its turn comes
  }

  let held = 0, wake = () => {};
  /** Stop the light and the rooms, or let them go on. */
  function setStill(v) { still = v; wake(); }
  /** Let the light move for as long as `stage` is on the screen. */
  function run(stage) {
    pick(7);
    const along = (e) => { const b = strip.getBoundingClientRect(); held = performance.now() + 4000; pick(Math.max(0, Math.min(ROOMS.length - 1, Math.floor((e.clientX - b.left) / b.width * ROOMS.length)))); };
    strip.addEventListener('pointermove', along); strip.addEventListener('pointerdown', along);
    if (calm) return;
    let seen = false, t = 0.58, tilt = 0.32, tt = t, tl = tilt, last = 0, raf = 0;
    const frame = (time) => {
      raf = 0; if (!seen || still) return;
      if (time > held) { tt = 0.58 + Math.sin(time / 2600) * 0.09; tl = 0.32 + Math.sin(time / 3700) * 0.07; }
      t += (tt - t) * 0.07; tilt += (tl - tilt) * 0.07; shine(t, tilt);
      if (time - last > 1900 && time > held) { last = time; pick((at + 1) % ROOMS.length); }
      raf = requestAnimationFrame(frame);
    };
    wake = () => { if (seen && !still && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    new IntersectionObserver((es) => { seen = es[0].isIntersecting; wake(); }).observe(stage);
    stage.addEventListener('pointermove', (e) => { const b = stage.getBoundingClientRect(); held = Math.max(held, performance.now() + 2500); tt = 0.36 + (e.clientY - b.top) / b.height * 0.42; tl = 0.52 - (e.clientX - b.left) / b.width * 0.42; });
  }
  return { svg, now, strip, run, setStill };
}
