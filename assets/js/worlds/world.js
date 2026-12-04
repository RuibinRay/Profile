/*
 * world.js — the page of one planet of the gallery: websites.html, finance.html, data.html.
 *
 * <body data-world="web|finance|data">. Everything on the page is drawn from data/work.js: the planet
 * (pixel-kit.js, the same one as in the film), an index of the world's projects and a full case study for
 * each, with its documents (Preview opens over the page, Download saves the file).
 *
 * The way back: "‹ Gallery" goes back in the browser's history when the visitor came from the film, so the
 * film opens exactly where they clicked (see main.js, "the way back"). Jumps inside this page replace the
 * address instead of adding history entries, so one Back is always enough.
 */
import { pixelText, createPlanet } from '../pixel/pixel-kit.js?v=20261204a';
import { pixelReveal, arriving } from '../pixel/pixel-wipe.js?v=20261204a';
import { startBackdrop } from './backdrop.js?v=20261204a';

const RJY = window.RJY, SITE = window.SITE, h = RJY.h, has = RJY.has;
const root = document.documentElement, body = document.body;
const KEY = body.dataset.world;
const STATUS = { live: 'Live', 'in-progress': 'In progress', 'coming-soon': 'Coming soon' };

const WORLDS = {
  web: {
    field: 'digital', theme: 'web', seed: 31, name: 'Website World', page: 'websites.html',
    kicker: 'Digital Creations',
    lead: 'Every website I have designed and built, on one planet of browser windows. Each one is live: open it, or read how it was made.',
    unit: ['site', 'sites']
  },
  finance: {
    field: 'finance', theme: 'finance', seed: 77, name: 'Finance World', page: 'finance.html',
    kicker: 'Finance',
    lead: 'Company models, forecasts and valuation, on a planet of candlestick charts. Read each case, preview the report and the model, and download them.',
    unit: ['project', 'projects']
  },
  data: {
    field: 'analytics', theme: 'data', seed: 101, name: 'Data World', page: 'data.html',
    kicker: 'Analytics & AI',
    lead: 'Data, machine learning and automation, on a planet of zeros and ones. Each project: the question, the method, and what the data said.',
    unit: ['project', 'projects']
  }
};
const W = WORLDS[KEY];
const members = (field) => SITE.work.filter((w) => w.constellation === field || (w.alsoIn || []).some((a) => a.constellation === field) || (w.tags || []).includes(field));
const list = members(W.field)
  // websites first by status (live ones first), everything else keeps the order of data/work.js
  .sort((a, b) => (KEY === 'web' ? (a.status === 'live' ? 0 : 1) - (b.status === 'live' ? 0 : 1) : 0));
const consOf = (w) => SITE.constellations.find((c) => c.id === w.constellation) || {};

/* ---------- the world behind the page ---------- */
const sky = document.querySelector('.wsky');
if (sky) startBackdrop(sky, W.theme);

/* ---------- the head-up bar ---------- */
const hud = document.querySelector('.whud');
// came from the film (or the portfolio)? then Back is the way: the browser restores that page as it was
function fromSite() {
  try {
    const r = new URL(document.referrer);
    return r.origin === location.origin && history.length > 1 && /(\/|index\.html|portfolio\.html)$/.test(r.pathname) ? r : null;
  } catch (e) { return null; }
}
document.querySelectorAll('[data-back]').forEach((back) => {
  back.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    if (fromSite()) { e.preventDefault(); history.back(); }
  });
});
{
  const r = fromSite();
  if (r && /portfolio\.html$/.test(r.pathname)) {
    const b = hud.querySelector('[data-back]'); b.lastChild.textContent = ' Portfolio'; b.href = 'portfolio.html#projects';
  }
}

/* ---------- the opening ---------- */
const hero = document.getElementById('world-hero');
const globe = hero.querySelector('.wplanet');
const planet = createPlanet(globe, { size: 120, theme: W.theme, seed: W.seed });
const title = hero.querySelector('[data-px]');
title.textContent = '';
title.append(h('span', { class: 'visually-hidden', text: W.name }), pixelText(W.name, { shadow: true }));
hero.querySelector('.whero__kicker').textContent = W.kicker + ' · ' + list.length + ' ' + W.unit[list.length === 1 ? 0 : 1];
hero.querySelector('.whero__lead').textContent = W.lead;
if ('IntersectionObserver' in window) new IntersectionObserver((es) => planet.setActive(es[0].isIntersecting && !RJY.reducedMotion)).observe(globe);
else planet.setActive(!RJY.reducedMotion);

// the index: one line a project, a jump to its case below
const index = hero.querySelector('.windex');
list.forEach((w, i) => index.appendChild(h('li', null,
  h('a', { href: '#' + w.id },
    h('span', { class: 'windex__no', text: String(i + 1).padStart(2, '0') }),
    h('span', { class: 'windex__name', text: w.short || w.title }),
    h('span', { class: 'windex__when', text: w.status && w.status !== 'live' ? STATUS[w.status] : (w.when || '') })))));

// Finance World: a ticker tape of its projects under the opening
const tape = document.querySelector('.wtape');
if (tape) {
  const items = list.map((w, i) => h('span', null, h('b', { text: (w.short || w.title).toUpperCase() }), h('span', { class: i % 4 === 3 ? 'dn' : 'up', text: (i % 4 === 3 ? '▼ ' : '▲ ') + (w.when || STATUS[w.status] || '') })));
  const run = h('div', { class: 'wtape__run', 'aria-hidden': 'true' }, items, items.map((x) => x.cloneNode(true)));
  tape.appendChild(run);
}

/* ---------- one case study ---------- */
const host = (u) => { try { return new URL(u).host.replace(/^www\./, ''); } catch (e) { return ''; } };
const code = (w) => (w.short || w.title).replace(/[^A-Za-z0-9& ]/g, '').split(/\s+/).filter(Boolean).map((x) => x[0]).join('').slice(0, 4).toUpperCase();
function block(label, content, cls) { return content ? h('section', { class: 'wcase__block' + (cls ? ' ' + cls : '') }, h('h3', { class: 'wcase__label', text: label }), content) : null; }
const para = (t) => (has(t) ? h('p', { text: t }) : null);
const bullets = (a, ordered) => (has(a) ? h(ordered ? 'ol' : 'ul', { class: 'wcase__list' }, a.map((x) => h('li', { text: x }))) : null);

function docs(w) {
  const mail = SITE.links && SITE.links.email;
  const items = (w.documents || []).map((d) => {
    const open = has(d.url);
    const ask = mail ? 'mailto:' + mail + '?subject=' + encodeURIComponent('Request: ' + d.title) + '&body=' + encodeURIComponent('Hi Ray,\n\nI saw “' + w.title + '” on your website and would like to read “' + d.title + '”.\n\n') : null;
    return h('li', { class: 'wdoc' + (open ? '' : ' is-request') },
      h('span', { class: 'wdoc__icon', 'aria-hidden': 'true', text: /excel|model/i.test(d.kind || '') ? 'XLS' : /word|report/i.test(d.kind || '') ? 'DOC' : 'DOC' }),
      h('span', { class: 'wdoc__text' },
        h('small', { text: d.kind || 'Document' }),
        h('b', { text: d.title }),
        has(d.note) ? h('span', { text: d.note }) : null),
      h('span', { class: 'wdoc__acts' },
        open && has(d.preview) ? h('button', { type: 'button', class: 'wbtn', text: 'Preview', 'aria-label': 'Preview ' + d.title, onclick: () => RJY.preview(d) }) : null,
        open ? h('a', { class: 'wbtn wbtn--solid', href: d.url, download: d.url.split('/').pop(), text: 'Download' + (d.size ? ' · ' + d.size : ''), 'aria-label': 'Download ' + d.title + (d.size ? ', ' + d.size : '') }) : null,
        !open && ask ? h('a', { class: 'wbtn wbtn--ghost', href: ask, text: 'Ask for it', 'aria-label': 'Ask Ray for ' + d.title + ' by email' }) : null));
  });
  if (!items.length) return null;
  return h('ul', { class: 'wdocs', role: 'list' }, items);
}

function caseStudy(w, i) {
  const wip = w.status && w.status !== 'live';
  const link0 = (w.links || [])[0];
  // the frame around each case is the world's own: a browser window, a filing, a terminal
  const chrome = KEY === 'web'
    ? h('div', { class: 'wcase__chrome', 'aria-hidden': 'true' }, h('i'), h('i'), h('i'), h('span', { class: 'wcase__url', text: link0 ? host(link0.url) : 'ruibinjin.com/' + w.id }))
    : KEY === 'finance'
      ? h('div', { class: 'wcase__chrome', 'aria-hidden': 'true' }, h('b', { text: code(w) }), h('span', { text: (w.org || '').split('·').pop().trim() || consOf(w).name }), h('span', { class: 'wcase__tick', text: wip ? '◆ ' + STATUS[w.status] : '▲ ' + (w.when || '') }))
      : h('div', { class: 'wcase__chrome', 'aria-hidden': 'true' }, h('span', { text: '~/data-world/' + w.id + ' $ cat case.md' }));
  const head = h('header', { class: 'wcase__head' },
    h('p', { class: 'wcase__eyebrow' }, h('span', { class: 'wcase__no', text: String(i + 1).padStart(2, '0') }), [w.when, w.org].filter(has).join(' · '), wip ? h('span', { class: 'wcase__wip', text: STATUS[w.status] }) : null),
    h('h2', { class: 'wcase__title', text: w.title }),
    has(w.tagline) ? h('p', { class: 'wcase__tagline', text: w.tagline }) : null);
  const cover = w.cover ? h(link0 ? 'a' : 'div', link0 ? { class: 'wcase__cover', href: link0.url, target: '_blank', rel: 'noopener', 'aria-label': 'Open ' + w.title + ' (new tab)' } : { class: 'wcase__cover' },
    RJY.picture(w.cover, { sizes: '(max-width: 900px) 92vw, 560px', alt: w.title + ': the site', full: true })) : null;
  const links = has(w.links) ? h('p', { class: 'wcase__links' }, w.links.map((l, k) => h('a', { class: 'wbtn' + (k === 0 ? ' wbtn--solid' : ''), href: l.url, target: '_blank', rel: 'noopener', text: l.label }))) : null;
  const images = has(w.images) ? h('div', { class: 'wcase__images' }, w.images.map((im) => h('figure', null,
    h('a', { href: RJY.img.mid(im), target: '_blank', rel: 'noopener', 'aria-label': 'Open image: ' + (im.caption || im.alt || w.title) + ' (new tab)' },
      RJY.picture(im, { sizes: '(max-width: 900px) 92vw, 420px', alt: '' })),
    has(im.caption) ? h('figcaption', { text: im.caption }) : null))) : null;
  const bg = has(w.background) ? h('div', { class: 'wcase__bg' }, w.background.map((b) => h('p', null, b.text, ' ',
    has(b.sources) ? h('span', { class: 'wcase__src' }, '(', b.sources.map((s, k) => [k ? ' · ' : '', h('a', { href: s.url, target: '_blank', rel: 'noopener', text: s.label })]), ')') : null))) : null;
  const tools = has(w.tools) ? h('ul', { class: 'wcase__tools', role: 'list' }, w.tools.map((t) => h('li', { text: t }))) : null;

  const main = h('div', { class: 'wcase__main' },
    block(KEY === 'data' ? '> question' : 'The opportunity', para(w.context)),
    block(KEY === 'data' ? '> objective' : 'Objective', para(w.objective)),
    block(KEY === 'data' ? '> method' : 'Approach', bullets(w.approach, true)),
    block(KEY === 'data' ? '> findings' : 'Insights', bullets(w.insights)),
    block('Background', bg, 'wcase__block--bg'));
  const side = h('aside', { class: 'wcase__side' },
    cover, links,
    block(KEY === 'finance' ? 'Key figures' : KEY === 'data' ? '> output' : 'Results', bullets(w.results), 'wcase__block--results'),
    block('My role', para(w.role)),
    block('Tools', tools),
    block('Documents', docs(w), 'wcase__block--docs'));
  return h('article', { class: 'wcase reveal', id: w.id, 'aria-labelledby': w.id + '-t' },
    chrome, h('div', { class: 'wcase__inner' }, head, h('div', { class: 'wcase__grid' }, main, side), images));
}
const cases = document.getElementById('world-cases');
list.forEach((w, i) => { const a = caseStudy(w, i); a.querySelector('.wcase__title').id = w.id + '-t'; cases.appendChild(a); });

/* ---------- the other worlds ---------- */
const others = document.getElementById('world-others');
Object.keys(WORLDS).filter((k) => k !== KEY).forEach((k) => others.appendChild(h('li', null, h('a', { class: 'wother wother--' + k, href: WORLDS[k].page }, h('b', { text: WORLDS[k].name }), h('span', { text: WORLDS[k].kicker })))));
others.appendChild(h('li', null, h('a', { class: 'wother wother--pixel', href: 'games.html' }, h('b', { text: 'Pixel World' }), h('span', { text: 'The games' }))));
others.appendChild(h('li', null, h('a', { class: 'wother wother--earth', href: 'explored.html' }, h('b', { text: 'The World I’ve Explored' }), h('span', { text: 'Travel and photographs' }))));

/* ---------- jumps inside the page: no history entries ---------- */
function jump(id, instant) {
  const t = id && document.getElementById(id);
  if (!t) return;
  const y = t.getBoundingClientRect().top + window.pageYOffset - (hud.offsetHeight + 14);
  if (instant) RJY.scrollNow(Math.max(0, y)); else window.scrollTo({ top: Math.max(0, y), behavior: RJY.reducedMotion ? 'auto' : 'smooth' });
}
document.addEventListener('click', (e) => {
  const a = e.target.closest && e.target.closest('a[href^="#"]');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const id = a.getAttribute('href').slice(1);
  if (!id || !document.getElementById(id)) return;
  e.preventDefault();
  try { history.replaceState(history.state, '', '#' + id); } catch (err) {}
  jump(id);
});

/* ---------- where we are: the bar names the case in view ---------- */
const now = hud.querySelector('.whud__now');
const arts = Array.from(cases.children);
let ticking = false;
function onScroll() {
  ticking = false;
  hud.classList.toggle('is-scrolled', window.pageYOffset > 30);
  const mid = window.innerHeight * 0.35;
  const cur = arts.find((a) => { const r = a.getBoundingClientRect(); return r.top <= mid && r.bottom > mid; });
  now.textContent = cur ? (cur.querySelector('.wcase__no').textContent + ' / ' + String(arts.length).padStart(2, '0') + ' · ' + (list[arts.indexOf(cur)].short || '')) : W.name;
}
window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

/* ---------- arriving ---------- */
let rio = null;
if ('IntersectionObserver' in window && !RJY.reducedMotion) rio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); rio.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach((el) => (rio ? rio.observe(el) : el.classList.add('is-in')));

// the page was opened from the film's planet: open from the pixel cover, as Pixel World does
const flagged = arriving();
if (flagged || root.classList.contains('is-arriving')) { pixelReveal({ label: W.name }); root.classList.remove('is-arriving'); }
// a link to one case (finance.html#meta-forecast) lands on it — but a page restored by Back keeps its own place
const nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
if (location.hash && nav.type !== 'back_forward') requestAnimationFrame(() => jump(location.hash.slice(1), true));
onScroll();
