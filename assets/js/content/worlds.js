/*
 * worlds.js — the six worlds of this site, and the picture card that leads to each one.
 *
 * Used by the film's menu, by the plain portfolio and, as plain links, at the end of Pixel World and Game City.
 * The pictures (assets/img/worlds/, 640 × 400) are taken from each world's own first screen; the wider ones in
 * assets/img/share/ (1200 × 630) are what a shared link to that world shows.
 */
export const WORLDS = [
  { id: 'websites', href: 'websites.html', name: 'Website World', say: 'Every website I have built, each in its own look' },
  { id: 'finance', href: 'finance.html', name: 'Finance World', say: 'Company forecasts and models, with their Excel files' },
  { id: 'data', href: 'data.html', name: 'Data World', say: 'Machine learning and statistics: what the data said' },
  { id: 'games', href: 'games.html', name: 'Pixel World', say: 'Four games, four lands of one pixel world' },
  { id: 'city', href: 'city/', name: 'Game City', say: 'Fifty small games: every building is one' },
  { id: 'explored', href: 'explored.html', name: 'The World I’ve Explored', say: 'An atlas of the countries I know, with photographs' }
];

/** A world's card; `say` adds the line about what is in it (the portfolio has room for it, the menu does not). */
export function worldCard(h, w, say) {
  return h('a', { class: 'wcard', href: w.href, 'data-opens': w.name },
    h('img', { loading: 'lazy', decoding: 'async', width: 640, height: 400, alt: '', src: 'assets/img/worlds/' + w.id + '.webp' }),
    h('b', { text: w.name }), say ? h('span', { text: w.say }) : null);
}

/** Cards open their world the way its planet does: big pixels close in on the card (towers, for the city), then the page. */
export function openWorlds(list) {
  list.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-opens]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    e.preventDefault();
    const r = a.getBoundingClientRect(), at = { x: r.left + r.width / 2, y: r.top + r.height / 2 }, href = a.getAttribute('href');
    const go = () => { window.location.href = href; };
    if (/city\/$/.test(href)) import('../pixel/city-wipe.js?v=20261208b').then((m) => m.enterCity(href, at)).catch(go);
    else import('../pixel/pixel-wipe.js?v=20261204a').then((m) => m.leaveTo(href, at, true, a.dataset.opens)).catch(go);
  });
}
