/*
 * explored.js — "The World I’ve Explored" (explored.html), the fifth planet of the Gallery of Creations.
 *
 * The page keeps the look this part had in the film: the yak rider by the lake behind everything, the
 * film's type and gold, the countries as medals. Below them, the full atlas (atlas.js: map, statistics,
 * year filter, replay) and the photo albums. #world/<CODE> opens a country's chapter over the page, just as
 * in the film, so the gallery's country chips land straight on one.
 *
 * The way back works as on the other world pages: "‹ Gallery" goes back in the browser's history when the
 * visitor came from the film, so the film opens exactly where they clicked.
 */
import { pixelReveal, arriving } from '../pixel/pixel-wipe.js?v=20261204a';

const RJY = window.RJY, SITE = window.SITE, h = RJY.h;
const root = document.documentElement;
const STATUS = { home: 'Home', visited: 'Visited', current: 'Where I live now' };
RJY.motion = { paused: RJY.reducedMotion };
RJY.atlasStays = true;      // choosing a country opens its chapter over the page, which stays where it was

/* ---------- the countries ---------- */
const known = (SITE.travel.countries || []).filter((c) => STATUS[c.status]);
const photosOf = (c) => (c.photos || []).length + (c.places || []).reduce((n, p) => n + (p.photos || []).length, 0);
const nPlaces = known.reduce((n, c) => n + (c.places || []).length, 0);
const nPhotos = known.reduce((n, c) => n + photosOf(c), 0);
document.querySelector('[data-fill="lede"]').textContent = known.length + ' countries, ' + nPlaces + ' places and ' + nPhotos +
  ' photographs so far. The lit countries are the ones I know; choose one to open its places and photographs.';
document.querySelector('[data-fill="countries"]').append(...known.map((c, i) => {
  const np = photosOf(c), n = (c.places || []).length;
  return h('li', { class: 'reveal', style: '--n:' + i },
    h('a', { class: 'medal medal--' + c.status, href: '#world/' + c.code },
      h('img', { src: RJY.flagSrc(c.code), alt: '', width: 40, height: 30 }),
      h('span', null, h('b', { text: RJY.countryName(c.code) }),
        h('small', { text: [STATUS[c.status] + (RJY.has(c.years) ? ' ' + c.years.join(', ') : ''), n + (n === 1 ? ' place' : ' places'), np ? np + ' photos' : ''].filter(Boolean).join(' · ') }))));
}));

/* ---------- the atlas and the albums (the same components as the portfolio) ---------- */
function render(name, fn) {
  const el = document.querySelector('[data-render="' + name + '"]');
  if (el && fn) { try { fn(el); } catch (e) { console.error('Could not render ' + name, e); } }
}
render('atlas', RJY.renderAtlas);
render('albums', RJY.renderAlbums);

/* ---------- the way back ---------- */
function fromSite() {
  try {
    const r = new URL(document.referrer);
    return r.origin === location.origin && history.length > 1 && /(\/|index\.html|portfolio\.html)$/.test(r.pathname) ? r : null;
  } catch (e) { return null; }
}
document.querySelectorAll('[data-back]').forEach((back) => back.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
  if (fromSite()) { e.preventDefault(); history.back(); }
}));
const hud = document.querySelector('.ehud');
{
  const r = fromSite();
  if (r && /portfolio\.html$/.test(r.pathname)) { const b = hud.querySelector('[data-back]'); b.lastChild.textContent = ' Portfolio'; b.href = 'portfolio.html#world'; }
}

/* ---------- jumps inside the page add no history entries; the bar says where we are ---------- */
function jump(id, instant) {
  const t = id && document.getElementById(id);
  if (!t) return;
  const y = t.getBoundingClientRect().top + window.pageYOffset - (id === 'explored-hero' ? 1e5 : hud.offsetHeight + 10);
  if (instant) RJY.scrollNow(Math.max(0, y)); else window.scrollTo({ top: Math.max(0, y), behavior: RJY.reducedMotion ? 'auto' : 'smooth' });
}
document.addEventListener('click', (e) => {
  const a = e.target.closest && e.target.closest('a[href^="#"]');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const id = a.getAttribute('href').slice(1);
  if (!id || RJY.route.parse('#' + id) || !document.getElementById(id)) return;
  e.preventDefault();
  try { history.replaceState(history.state, '', location.pathname + location.search); } catch (err) {}
  jump(id);
});
const now = hud.querySelector('.ehud__now');
const parts = [['explored-hero', 'The World I’ve Explored'], ['world', 'The atlas'], ['memories-sec', 'The photographs']].map(([id, name]) => [document.getElementById(id), name]);
let ticking = false;
function onScroll() {
  ticking = false;
  hud.classList.toggle('is-scrolled', window.pageYOffset > 30);
  const mid = window.innerHeight * 0.4;
  const cur = parts.filter(([el]) => el && !el.hidden && el.offsetHeight).find(([el]) => { const r = el.getBoundingClientRect(); return r.top <= mid && r.bottom > mid; });
  now.textContent = cur ? cur[1] : 'The World I’ve Explored';
}
window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

/* ---------- arriving ---------- */
let rio = null;
if ('IntersectionObserver' in window && !RJY.reducedMotion) rio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); rio.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
RJY.reveal = (scope) => (scope || document).querySelectorAll('.reveal:not(.is-in)').forEach((el) => (rio ? rio.observe(el) : el.classList.add('is-in')));
RJY.reveal();

// landed from the film's planet: the pixel cover opens onto the painting
if (arriving() || root.classList.contains('is-arriving')) { pixelReveal({ label: 'The World I’ve Explored' }); root.classList.remove('is-arriving'); }
// a link to a country (explored.html#world/CHN) opens its chapter over the page — not on a return by Back
const nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
if (RJY.route.parse(location.hash) && nav.type !== 'back_forward') setTimeout(() => RJY.route.handle(), 60);
else if (location.hash && nav.type !== 'back_forward') requestAnimationFrame(() => jump(location.hash.slice(1), true));
onScroll();
