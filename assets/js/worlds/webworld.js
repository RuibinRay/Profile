/*
 * webworld.js — Website World (websites.html): every website is a world of its own, as every game is one in
 * Pixel World.
 *
 * The websites come from data/work.js (constellation 'digital'); LANDS below gives each one its look: the
 * colours, the lettering (`face`), the way its page is laid out (`plan`) and three facts. Behind the page a
 * small canvas paints the world's own landscape (web-scenes.js) and changes from one to the next by a dither
 * that climbs the screen, as on the games page. RAY[32] opens the page and is built by ray32() below.
 * A website without an entry in LANDS still gets a world, in the plain look of DEFAULT.
 *
 * Everything moves unless the visitor chose the calm version (html.less-motion), where the landscapes hold
 * still. Jumps inside the page replace the address instead of adding history entries, so one Back is enough.
 */
import { pixelText, createPlanet } from '../pixel/pixel-kit.js?v=20261204a';
import { pixelReveal, arriving } from '../pixel/pixel-wipe.js?v=20261204a';
import { WEB_SCENES, SPECTRUM, ramp } from './web-scenes.js?v=20261224a';
import { ROOMS, SITE_URL } from './ray32-rooms.js?v=20261224a';

const RJY = window.RJY, SITE = window.SITE, h = RJY.h, has = RJY.has;
const root = document.documentElement, body = document.body;
const calm = root.classList.contains('less-motion');
const STATUS = { live: 'Live', 'in-progress': 'In progress', 'coming-soon': 'Coming soon' };

/* bg: the world's dark or light ground (also the bar at the top) · panel, ink: the text's own surface ·
   accent, on: the world's colour and what is written on it · face: the lettering · plan: the layout */
const DEFAULT = { bg: '#0b1c4a', panel: '#102660', ink: '#f3ead2', accent: '#7fd6cf', on: '#08213a', face: 'plain', plan: 'left', facts: [] };
const LANDS = {
  'ray32': { bg: '#0b0b0d', panel: '#141416', ink: '#ffffff', accent: '#ffffff', on: '#0b0b0d', facts: [] },
  'sunflower-intelligence': { bg: '#0d1f4d', panel: '#12285f', ink: '#fdf3d6', accent: '#ffc21f', on: '#2a1a05', face: 'painted', plan: 'left', facts: ['Six flowers open six rooms', '3 courses, 32 lessons', 'Your data never leaves your browser'] },
  'pura-vida': { bg: '#12402c', panel: '#f7efd9', ink: '#17382a', accent: '#d9481f', on: '#fff8ea', face: 'journal', plan: 'right', facts: ['32 species, 113 places', '548 cited sources', 'English, Spanish and Chinese'] },
  'vrfb-info': { bg: '#0a1c24', panel: '#0e2a35', ink: '#e4f7fa', accent: '#37d3e6', on: '#04191f', face: 'lab', plan: 'stage', facts: ['A 10-chapter 3D journey', '4 calculators', '18 cited references'] },
  'courtvision-ai': { bg: '#120d0a', panel: '#14100e', ink: '#fbf3ea', accent: '#ff6b26', on: '#180a03', face: 'jersey', plan: 'left', facts: ['30 team dashboards', 'Tested on 8,386 games', 'About 65% called right, against 55% for the home side'] },
  'goalvision-ai': { bg: '#061724', panel: '#08202f', ink: '#f2fbff', accent: '#c8f031', on: '#101a02', face: 'kit', plan: 'right', facts: ['96 clubs in five leagues', 'Tested on 18,166 matches', '25 lessons'] },
  'hola-ola': { bg: '#5b3a80', panel: '#fff1e2', ink: '#0f4a56', accent: '#ff7a2f', on: '#2b0f02', face: 'surf', plan: 'stage', facts: ['Six flavors, six hours', 'Three scroll films', 'Its own upright film on phones'] },
  'rica-beef': { bg: '#0d0504', panel: '#120705', ink: '#fbeae2', accent: '#ff4a2e', on: '#1c0400', face: 'whisper', plan: 'low', facts: ['Every cut has its own waveform', 'A ten-second hero you play by scrolling', 'A 45-second film, “OTO”'] },
  'yorai': { bg: '#234c39', panel: '#f8f5e8', ink: '#24382c', accent: '#b3262a', on: '#fff7ee', face: 'estate', plan: 'right', facts: ['Six places in one camera path', 'Redraw it as Anime, Pastel, Manga or Film', 'A menu, a shop and a cart'] },
  'r-b': { bg: '#0b0b10', panel: '#15151d', ink: '#f1eff8', accent: '#a48cff', on: '#120a2c', face: 'studio', plan: 'left', facts: ['186 instruments', 'Hum a tune, get the notes', 'Export WAV, MP3, stems and MIDI'] },
  'racimo': { bg: '#12472c', panel: '#0f4a2c', ink: '#fff6df', accent: '#f8cc34', on: '#2a1c00', face: 'label', plan: 'right', facts: ['One bunch, cut on four days', 'Scroll and the world ripens', 'A 3D bag to spin'] },
  'holdfast': { bg: '#171d1d', panel: '#141918', ink: '#f2f6f1', accent: '#c8ee2e', on: '#141a02', face: 'tread', plan: 'low', facts: ['Ten soles from ten animals', 'A shoe that comes apart as you scroll', 'Five pinned scenes'] },
  'kalypt': { bg: '#0f041c', panel: '#17082a', ink: '#f6e9ff', accent: '#ff3d9a', on: '#23021a', face: 'pixel', plan: 'left', facts: ['One cut, eight palettes', 'Hex, drawn on a 48 × 51 grid', 'Four levels to scroll'] },
  'fragua': { bg: '#0a0604', panel: '#100906', ink: '#efe6de', accent: '#ff8a1a', on: '#210c00', face: 'forge', plan: 'stage', facts: ['Seven folds, 2 layers to 256', 'Temper colours from real physics', 'Every blade grown from a seed'] },
  'longhand': { bg: '#1a34ae', panel: '#fff6e2', ink: '#14267f', accent: '#f04a1c', on: '#ffffff', face: 'script', plan: 'right', facts: ['1, 2, 4 … 256 strands', 'A 3D bowl that comes apart', 'Keep scrolling: the dough doubles here too'] },
  'horae': { bg: '#3a4a78', panel: '#fbf8f0', ink: '#23263a', accent: '#8a6420', on: '#fffaf0', face: 'dial', plan: 'low', facts: ['Four watches, four Greek hours', 'Scroll from first light to night', 'The clock in this sky is on your time'] },
  'ai-kingdom': { bg: '#1a1240', panel: '#1b1244', ink: '#efe8ff', accent: '#ffd66b', on: '#241700', face: 'plans', plan: 'left', facts: [] }
};

const members = (field) => SITE.work.filter((w) => w.constellation === field || (w.alsoIn || []).some((a) => a.constellation === field) || (w.tags || []).includes(field));
// the order of data/work.js, with what is not live yet at the end
const list = members('digital').sort((a, b) => (a.status === 'live' ? 0 : 1) - (b.status === 'live' ? 0 : 1));
const look = (w) => Object.assign({}, DEFAULT, LANDS[w.id]);
const host = (u) => { try { const x = new URL(u); return (x.host + x.pathname).replace(/^www\./, '').replace(/\/$/, ''); } catch (e) { return ''; } };
const ext = (url, cls, text, label) => h('a', { class: cls, href: url, target: '_blank', rel: 'noopener', 'aria-label': label ? label + ' (opens in a new tab)' : null }, text);

/* ---------- the way back ---------- */
const hud = document.querySelector('.whud');
// came from the film (or the portfolio)? then Back is the way: the browser restores that page as it was
function fromSite() {
  try { const r = new URL(document.referrer); return r.origin === location.origin && history.length > 1 && /(\/|index\.html|portfolio\.html)$/.test(r.pathname) ? r : null; } catch (e) { return null; }
}
document.querySelectorAll('[data-back]').forEach((b) => b.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
  if (fromSite()) { e.preventDefault(); history.back(); }
}));
{ const r = fromSite(); if (r && /portfolio\.html$/.test(r.pathname)) { const b = hud.querySelector('[data-back]'); b.lastChild.textContent = ' Portfolio'; b.href = 'portfolio.html#projects'; } }

/* ---------- the opening: the planet, and the map of its worlds ---------- */
const start = document.getElementById('world-hero');
const planet = createPlanet(start.querySelector('.wplanet'), { size: 120, theme: 'web', seed: 31 });
const live = list.filter((w) => w.status === 'live').length;
start.querySelectorAll('[data-px]').forEach((el) => { const t = el.textContent; el.textContent = ''; el.append(h('span', { class: 'visually-hidden', text: t }), pixelText(t, { shadow: true })); });
start.querySelector('.whero__kicker').textContent = live + ' live websites' + (list.length > live ? ', ' + (list.length - live) + ' being built' : '');
const map = start.querySelector('.wmap');
list.forEach((w) => { const l = look(w); map.append(h('li', w.id === 'ray32' ? { class: 'wmap__big' } : null, h('a', { href: '#' + w.id, style: '--a:' + l.accent + ';--o:' + l.on + ';--b:' + l.bg }, h('b', { text: w.short || w.title }), h('span', { text: w.id === 'ray32' ? '32 rooms, one ray of light' : w.status === 'live' ? w.when : STATUS[w.status] })))); });

/* ---------- how it was made: the full case study, folded away under each world ---------- */
const block = (label, content) => (content ? h('section', { class: 'made__block' }, h('h4', { text: label }), content) : null);
const para = (t) => (has(t) ? h('p', { text: t }) : null);
const bullets = (a, tag) => (has(a) ? h(tag || 'ul', null, a.map((x) => h('li', { text: x }))) : null);
function made(w) {
  if (!has(w.approach) && !has(w.objective)) return null;
  const bg = has(w.background) ? h('div', null, w.background.map((b) => h('p', null, b.text, ' ', has(b.sources) ? h('span', null, '(', b.sources.map((s, k) => [k ? ' · ' : '', ext(s.url, null, s.label)]), ')') : null))) : null;
  const docs = has(w.documents) ? h('ul', null, w.documents.filter((d) => has(d.url)).map((d) => h('li', null, h('a', { href: d.url, download: d.url.split('/').pop(), text: d.title + (d.size ? ' · ' + d.size : '') })))) : null;
  const pics = has(w.images) ? h('div', { class: 'made__pics' }, w.images.map((im) => h('figure', null,
    h('a', { href: RJY.img.mid(im), target: '_blank', rel: 'noopener', 'aria-label': 'Open image: ' + (im.caption || im.alt || w.title) + ' (new tab)' }, RJY.picture(im, { sizes: '(max-width: 700px) 92vw, 30vw', alt: '', full: true })),
    has(im.caption) ? h('figcaption', { text: im.caption }) : null))) : null;
  return h('details', { class: 'made' },
    h('summary', null, h('span', { text: 'How I made ' + (w.short || w.title) })),
    h('div', { class: 'made__in' },
      h('div', { class: 'made__cols' },
        h('div', null, block('The idea', para(w.context)), block('Objective', para(w.objective)), block('Approach', bullets(w.approach, 'ol'))),
        h('div', null, block('Result', bullets(w.results)), block('What I found', bullets(w.insights)), block('My role', para(w.role)), block('Tools', has(w.tools) ? h('ul', { class: 'made__tools' }, w.tools.map((t) => h('li', { text: t }))) : null), block('Background', bg), block('Documents', docs))),
      pics));
}

/* ---------- one website, one world ---------- */
const lands = document.getElementById('world-lands');
const vars = (l) => '--bg:' + l.bg + ';--panel:' + l.panel + ';--ink:' + l.ink + ';--accent:' + l.accent + ';--accent-ink:' + l.on;
const count = (i) => 'World ' + (i + 1) + ' of ' + list.length;

function land(w, i) {
  const l = look(w), url = has(w.links) && w.links[0].url, name = w.short || w.title;
  const title = h('h2', { class: 'land__title', id: w.id + '-t' });
  if (l.face === 'pixel') title.append(h('span', { class: 'visually-hidden', text: name }), pixelText(name, { shadow: true })); else title.textContent = name;
  const text = h('div', { class: 'land__text' },
    h('p', { class: 'land__no', text: count(i) + (w.when ? ' · ' + w.when : '') }),
    title,
    h('p', { class: 'land__say', text: w.tagline || '' }),
    has(l.facts) ? h('ul', { class: 'land__facts', role: 'list' }, l.facts.map((f) => h('li', { text: f }))) : w.status !== 'live' ? h('p', { class: 'land__soon', text: STATUS[w.status] + '. ' + (w.context || '') }) : null,
    has(w.links) ? h('p', { class: 'land__btns' }, w.links.map((k, n) => ext(k.url, 'lbtn' + (n ? '' : ' lbtn--go'), k.label, k.label + ': ' + name))) : null);
  const win = w.cover ? h('a', { class: 'land__win', href: url, target: '_blank', rel: 'noopener', 'aria-label': 'Open ' + name + ' (opens in a new tab)' },
    h('span', { class: 'land__bar', 'aria-hidden': 'true' }, h('i'), h('i'), h('i'), h('span', { text: host(url) })),
    RJY.picture(w.cover, { sizes: l.plan === 'left' || l.plan === 'right' ? '(max-width: 900px) 92vw, 54vw' : '(max-width: 900px) 92vw, 76vw', alt: 'The website ' + name, full: true })) : null;
  return h('section', { class: 'land land--' + l.plan + ' face--' + l.face + (win ? '' : ' land--bare'), id: w.id, 'data-scene': w.id, 'aria-labelledby': w.id + '-t', style: vars(l) }, text, win, made(w));
}

/* ---------- RAY[32]: the biggest world. A prism to steer, the trailer, and the wall of 32 rooms ---------- */
const NS = 'http://www.w3.org/2000/svg';
const sv = (tag, at, ...kids) => { const e = document.createElementNS(NS, tag); Object.keys(at || {}).forEach((k) => e.setAttribute(k, at[k])); e.append(...kids); return e; };
const picOf = (r) => 'assets/media/work/ray32/rooms/' + r.id + '.webp';
const hue = (i) => ramp(SPECTRUM, i / (ROOMS.length - 1));

function ray32(w, i) {
  // The letters are the site's own, with its A as the prism: 100 units tall, the A from x 79 to 187.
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
  const strip = h('div', { class: 'r32__strip', 'aria-hidden': 'true' }, ROOMS.map((r, k) => h('i', { style: 'background:' + hue(k) })));
  let at = -1;
  function pick(k) {                                   // the room whose picture stands in the prism
    if (k === at) return;
    if (at >= 0) { strip.children[at].classList.remove('is-on'); rays[at][0].style.filter = ''; }
    at = k; strip.children[k].classList.add('is-on');
    no.textContent = String(k).padStart(2, '0'); word.textContent = ROOMS[k].word; line.textContent = ROOMS[k].line;
    face.setAttribute('href', picOf(ROOMS[k])); face.setAttribute('opacity', '1');
  }
  const stage = h('div', { class: 'r32__stage' },
    h('p', { class: 'land__no', text: count(i) + ' · ' + w.when + ' · 32 rooms' }),
    h('h2', { class: 'visually-hidden', id: w.id + '-t', text: w.title }),
    svg,
    h('p', { class: 'r32__now', 'aria-hidden': 'true' }, h('span', null, no, ' ', word), line),
    strip);
  pick(7);
  if (!calm) {
    let seen = false, held = 0, t = 0.58, tilt = 0.32, tt = t, tl = tilt, last = 0, raf = 0;
    const run = (now) => {
      raf = 0; if (!seen) return;
      if (now > held) { tt = 0.58 + Math.sin(now / 2600) * 0.09; tl = 0.32 + Math.sin(now / 3700) * 0.07; }
      t += (tt - t) * 0.07; tilt += (tl - tilt) * 0.07; shine(t, tilt);
      if (now - last > 1900 && now > held) { last = now; pick((at + 1) % ROOMS.length); }
      raf = requestAnimationFrame(run);
    };
    new IntersectionObserver((es) => { seen = es[0].isIntersecting; if (seen && !raf) raf = requestAnimationFrame(run); }).observe(stage);
    stage.addEventListener('pointermove', (e) => { const b = stage.getBoundingClientRect(); held = performance.now() + 2500; tt = 0.36 + (e.clientY - b.top) / b.height * 0.42; tl = 0.52 - (e.clientX - b.left) / b.width * 0.42; });
  }
  const along = (e) => { const b = strip.getBoundingClientRect(); pick(Math.max(0, Math.min(ROOMS.length - 1, Math.floor((e.clientX - b.left) / b.width * ROOMS.length)))); };
  strip.addEventListener('pointermove', along); strip.addEventListener('pointerdown', along);

  const wall = h('ol', { class: 'r32__wall', start: '0', 'aria-label': 'The 32 rooms' }, ROOMS.map((r, k) => {
    const a = ext(SITE_URL + 'rooms/' + r.id + '.html', 'room', [h('img', { src: picOf(r), width: 480, height: 270, loading: 'lazy', decoding: 'async', alt: '' }), h('span', { class: 'room__name' }, h('small', { text: String(k).padStart(2, '0') }), h('b', { text: r.word }))], r.word + '. ' + r.line);
    a.style.setProperty('--c', hue(k)); a.title = r.line;
    // pointing at a room plays its film, straight from the site; without it the picture simply stays
    let v = null;
    const off = () => { if (v) { v.pause(); v.removeAttribute('src'); v.load(); v.remove(); v = null; } };
    a.addEventListener('pointerenter', (e) => { if (calm || e.pointerType !== 'mouse' || v) return; v = h('video', { src: SITE_URL + 'assets/previews/' + r.id + '.mp4', loop: '', playsinline: '', 'aria-hidden': 'true' }); v.muted = true; v.addEventListener('playing', () => v && v.classList.add('is-on')); a.append(v); v.play().catch(() => {}); });
    a.addEventListener('pointerleave', off);
    return h('li', null, a);
  }));
  const film = h('video', { controls: '', playsinline: '', preload: 'none', poster: 'assets/media/work/ray32/hero-1080.webp', width: 1920, height: 1080, 'aria-label': 'The trailer of RAY[32], with sound' }, h('source', { src: SITE_URL + 'assets/trailer.mp4', type: 'video/mp4' }));
  return h('section', { class: 'land r32', id: w.id, 'data-scene': w.id, 'aria-labelledby': w.id + '-t', style: vars(look(w)) },
    stage,
    h('div', { class: 'r32__about' },
      h('div', { class: 'r32__text' },
        h('p', { class: 'r32__big', text: 'Thirty-two things AI can do with a website. Every one of them has Ray in it.' }),
        h('p', { class: 'land__say', text: 'A slime, a town in a box, a black hole, a neural network, a cat. Each room is a real word with R-A-Y inside, and the room does what its word says.' }),
        h('p', { class: 'land__btns' }, w.links.map((k, n) => ext(k.url, 'lbtn' + (n ? '' : ' lbtn--go'), k.label, k.label + ': RAY[32]')))),
      h('figure', { class: 'r32__film' }, film, h('figcaption', { text: 'The trailer' }))),
    wall, made(w));
}

list.forEach((w, i) => lands.append(w.id === 'ray32' ? ray32(w, i) : land(w, i)));

/* ---------- the other worlds ---------- */
[['finance', 'finance.html', 'Finance World', 'Finance'], ['data', 'data.html', 'Data World', 'Analytics & AI'], ['pixel', 'games.html', 'Pixel World', 'The games'], ['earth', 'explored.html', 'The World I’ve Explored', 'Travel and photographs']]
  .forEach(([k, url, name, note]) => document.getElementById('world-others').append(h('li', null, h('a', { class: 'wother wother--' + k, href: url }, h('b', { text: name }), h('span', { text: note })))));

/* ---------- the rail: one mark for each world ---------- */
const stops = Array.from(document.querySelectorAll('[data-scene]'));
const rail = document.querySelector('.wrail');
const marks = list.map((w) => { const a = h('a', { href: '#' + w.id, style: '--a:' + (w.id === 'ray32' ? 'linear-gradient(' + SPECTRUM.join(',') + ')' : look(w).accent) }, h('span', { text: w.short || w.title })); rail.append(a); return a; });

/* ---------- the landscape behind the page ---------- */
const cv = document.querySelector('.wsky'), g = cv.getContext('2d');
const bufA = document.createElement('canvas'), bufB = document.createElement('canvas');
const ga = bufA.getContext('2d', { willReadFrequently: true }), gb = bufB.getContext('2d', { willReadFrequently: true });
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const now = hud.querySelector('.whud__now');
const paint = (id) => WEB_SCENES[id] || WEB_SCENES.web;
let bw = 1, bh = 1, mixed = null, tops = [], current = -1, lastDraw = 0;

function measure() { tops = stops.map((s) => s.getBoundingClientRect().top + window.scrollY); }
function resize() {
  const W = window.innerWidth, H = window.innerHeight, px = Math.max(2, Math.ceil(Math.max(W / 340, H / 210)));
  const nw = Math.max(1, Math.ceil(W / px)), nh = Math.max(1, Math.ceil(H / px));
  if (nw !== bw || nh !== bh) { bw = nw; bh = nh; [cv, bufA, bufB].forEach((c) => { c.width = bw; c.height = bh; }); mixed = g.createImageData(bw, bh); }
  measure(); draw();
}
function draw(t) {
  const time = calm ? 4 : (t || performance.now()) / 1000, H = window.innerHeight, y = window.scrollY, mid = y + H * 0.5;
  let i = 0;
  for (let k = 0; k < tops.length; k++) if (mid >= tops[k]) i = k;
  const next = tops[i + 1], f = next == null ? 0 : Math.min(1, Math.max(0, (mid - (next - H * 0.55)) / (H * 0.55)));
  paint(stops[i].dataset.scene)(ga, bw, bh, time, (y - tops[i]) / H);
  if (f > 0) {
    paint(stops[i + 1].dataset.scene)(gb, bw, bh, time, (y - next) / H);
    const a = ga.getImageData(0, 0, bw, bh).data, b = gb.getImageData(0, 0, bw, bh).data, o = mixed.data;
    for (let py = 0; py < bh; py++) {
      const lift = (1 - py / bh) * 0.7;                          // the new world rises from the ground; the sky changes last
      for (let x = 0; x < bw; x++) { const k = (py * bw + x) * 4, s = f > (BAYER[(py & 3) * 4 + (x & 3)] + 0.5) / 16 * 0.3 + lift ? b : a; o[k] = s[k]; o[k + 1] = s[k + 1]; o[k + 2] = s[k + 2]; o[k + 3] = 255; }
    }
    g.putImageData(mixed, 0, 0);
  } else g.drawImage(bufA, 0, 0);
  const here = f > 0.5 ? i + 1 : i;
  if (here !== current) {
    current = here;
    const id = stops[here].dataset.scene, k = list.findIndex((w) => w.id === id), l = k < 0 ? DEFAULT : look(list[k]);
    body.style.setProperty('--bg', l.bg);
    // the bar is written on the ground colour, so a world whose accent is dark (cream pages) uses its paper there
    const light = ['pura-vida', 'yorai', 'horae'].includes(id) ? l.panel : id === 'longhand' ? '#ffe9a6' : l.accent;
    body.style.setProperty('--accent', light); body.style.setProperty('--accent-ink', light === l.accent ? l.on : l.ink);
    now.textContent = k < 0 ? 'Website World' : (k + 1) + ' / ' + list.length + ' · ' + (list[k].short || list[k].title);
    marks.forEach((m, n) => { m.classList.toggle('is-on', n === k); if (n === k) m.setAttribute('aria-current', 'true'); else m.removeAttribute('aria-current'); });
  }
  hud.classList.toggle('is-scrolled', y > 30);
  lastDraw = t || 0;
}
let ticking = false;
window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame((t) => { ticking = false; draw(t); }); } }, { passive: true });
window.addEventListener('resize', resize);
window.addEventListener('load', resize);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(resize);
if ('ResizeObserver' in window) new ResizeObserver(measure).observe(lands);     // a case study opened or closed
// pixel art does not need more than twelve pictures a second, and it leaves the scroll smooth
if (!calm) (function loop(t) { requestAnimationFrame(loop); if (!document.hidden && t - lastDraw > 80) draw(t); })(0);

/* ---------- jumps inside the page: no history entries ---------- */
function jump(id, instant) {
  const t = id && document.getElementById(id);
  if (!t) return;
  const y = Math.max(0, t.getBoundingClientRect().top + window.scrollY);
  if (instant) RJY.scrollNow(y); else window.scrollTo({ top: y, behavior: calm ? 'auto' : 'smooth' });
}
document.addEventListener('click', (e) => {
  const a = e.target.closest && e.target.closest('a[href^="#"]');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const id = a.getAttribute('href').slice(1);
  if (!id || !document.getElementById(id)) return;
  e.preventDefault();
  try { history.replaceState(history.state, '', '#' + id); } catch (err) {}
  // across many worlds a smooth scroll is a blur: go there at once, through the pixels
  const far = Math.abs(document.getElementById(id).getBoundingClientRect().top) > window.innerHeight * 3;
  jump(id, far); if (far && !calm) pixelReveal({ card: false, ms: 700 });
});

/* ---------- arriving ---------- */
if ('IntersectionObserver' in window && !calm) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-seen'); io.unobserve(e.target); } }), { threshold: 0.08 });
  lands.querySelectorAll('.land').forEach((s) => { s.classList.add('will-rise'); io.observe(s); });
  new IntersectionObserver((es) => planet.setActive(es[0].isIntersecting)).observe(start);
}
resize();
if (arriving() || root.classList.contains('is-arriving')) { pixelReveal({ label: 'Website World' }); root.classList.remove('is-arriving'); }
// a link to one website (websites.html#racimo) lands on its world; a page restored by Back keeps its own place
const nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
if (location.hash && nav.type !== 'back_forward') requestAnimationFrame(() => jump(location.hash.slice(1), true));
