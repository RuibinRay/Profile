/*
 * project-index.js — every project on one screen.
 *
 * On a computer the projects are a page of names, grouped by field, small pictures among the words. Beside
 * the search box is one stage: point at a name and its project is on it. A website shows its own first
 * screen, RAY[32] its rooms; the work that has no picture shows its main finding on paper, in the words of
 * its case study. Until someone points, the stage goes through the websites by itself. On a phone the same
 * list is rows of picture, name and one line.
 *
 * Used by the film (#view/projects) and by the plain portfolio. Everything comes from data/work.js, counts
 * included; a name opens the project's case study (#projects/<id>).
 */
export const FIELD_LABEL = { digital: 'Digital Creations', finance: 'Finance', analytics: 'Analytics & AI', storage: 'Energy Storage', strategy: 'Strategy & Consulting' };
export const FIELD_ORDER = ['digital', 'finance', 'analytics', 'storage', 'strategy'];
const STATUS = { 'in-progress': 'In progress', 'coming-soon': 'Coming soon' };
/** The fields a project belongs to: its own, any it is also drawn in, and its tags. */
export function fieldsOf(w) {
  const f = [w.constellation].concat((w.alsoIn || []).map((a) => a.constellation), w.tags || []);
  return f.filter((x, i) => FIELD_LABEL[x] && f.indexOf(x) === i);
}

const WIDE = '(min-width: 900px) and (hover: hover) and (pointer: fine)';      // the same test as in cinema.css, section 14
const EASE = 'cubic-bezier(.23, 1, .32, 1)';

export function buildProjectIndex(el, { RJY, SITE, h, title, level = 2, lead = false, start = 0 }) {      // start: which website is on the stage first
  const root = document.documentElement;
  const has = RJY.has, calm = !!RJY.reducedMotion || root.classList.contains('is-calm');
  const wide = window.matchMedia(WIDE);
  const state = { q: '', field: 'all' };

  /* ---------- the projects, each once, under its own field ---------- */
  const text = (w) => [w.title, w.short, w.tagline, w.org, w.when, w.context, w.objective, w.role].concat(w.approach || [], w.tools || [], w.results || [], w.insights || [], fieldsOf(w).map((f) => FIELD_LABEL[f])).join(' ').toLowerCase();
  const items = [];
  const groups = FIELD_ORDER.map((field) => {
    const list = SITE.work.filter((w) => w.constellation === field);
    if (!list.length) return null;
    const n = h('span'), label = h('button', { type: 'button', class: 'pgroup__name', 'aria-pressed': 'false', onclick() { state.field = state.field === field ? 'all' : field; draw(); } }, FIELD_LABEL[field], ' ', n);
    const box = h('div', { class: 'pgroup' }, h('h' + (level + 1), { class: 'pgroup__head' }, label),
      h('ul', { class: 'pgroup__list', role: 'list' }, list.map((w) => {
        const name = w.short || w.title, first = lead && !items.length;
        const it = { w, name, text: text(w), fields: fieldsOf(w), when: STATUS[w.status] || w.when || '', line: has(w.tagline) ? w.tagline : ((w.results || [])[0] || w.context || ''), i: items.length };
        // beside the stage: what a website is; for the rest its full title and where it was made, since its finding is on the stage
        it.say = w.cover || w.title === name ? it.line : w.title;
        it.from = [w.cover ? '' : w.org, it.when].filter(has).join(', ');
        it.pic = w.cover ? RJY.picture(w.cover, { sizes: first ? '(max-width: 899px) 92vw, 160px' : '160px', alt: '' }) : null;
        it.a = h('a', { href: '#projects/' + w.id },
          h('span', { class: 'pitem__pic' + (it.pic ? '' : ' is-none'), 'aria-hidden': 'true' }, it.pic || h('i', { text: name.slice(0, 1) })),
          h('b', { class: 'pitem__name', text: name }),
          STATUS[w.status] ? h('small', { class: 'pitem__soon', 'aria-hidden': 'true', text: STATUS[w.status].toLowerCase() }) : null,
          h('span', { class: 'pitem__line', text: it.line }),
          h('span', { class: 'pitem__when', text: it.when }));
        it.li = h('li', { class: 'pitem' + (first ? ' pitem--lead' : '') }, it.a);
        items.push(it);
        return it.li;
      })));
    return { field, box, label, n };
  }).filter(Boolean);
  const byLink = new Map(items.map((it) => [it.a, it]));

  /* ---------- the stage ---------- */
  const stage = h('div', { class: 'pstage', 'aria-hidden': 'true' });
  const capName = h('b'), capLine = h('span', { class: 'pidx__line' }), capWhen = h('span', { class: 'pidx__when' });
  const caption = h('p', { class: 'pidx__cap', 'aria-hidden': 'true' }, capName, capLine, capWhen);
  const faces = new Map();
  let on = null, top = 0, rooms = null, roomTimer = 0, seen = false;
  // pictures change by themselves only while someone can see them, never in the calm version or after the pause button
  const panel = el.closest('.panel');      // the film's view over the paintings; none on the portfolio
  const moving = () => seen && !calm && !document.hidden && !root.classList.contains('is-paused') && (!panel || panel.classList.contains('is-open'));
  function faceOf(it) {
    if (faces.has(it)) return faces.get(it);
    const f = it.w.cover
      ? h('div', { class: 'pstage__face' }, RJY.picture(it.w.cover, { sizes: '34vw', alt: '', eager: true }))
      : h('div', { class: 'pstage__face pstage__face--paper' }, h('small', { text: [FIELD_LABEL[it.w.constellation], it.when].filter(has).join(' · ') }), h('p', { text: it.line }));
    // the small picture is already here: it stands in until the sharp one has arrived
    if (it.pic) f.style.backgroundImage = 'url("' + (it.pic.currentSrc || it.pic.src) + '")';
    stage.append(f);
    faces.set(it, f);
    return f;
  }
  function show(it, slow) {
    if (it === on) return;
    const from = on, f = faceOf(it);
    on = it;
    items.forEach((x) => x.li.classList.toggle('is-on', x === it));
    capName.textContent = it.name; capLine.textContent = it.say; capWhen.textContent = it.from;
    f.hidden = false; f.style.zIndex = String(++top);
    const others = () => { if (on === it) faces.forEach((g, k) => { if (k !== it) g.hidden = true; }); };
    if (from && f.animate) {
      // it comes in from the side its name is on: from the right for a later name, from the left for an earlier one
      const start = calm ? { opacity: 0 } : { clipPath: it.i > from.i ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' };
      f.animate([start, calm ? { opacity: 1 } : { clipPath: 'inset(0 0 0 0)' }], { duration: slow ? 620 : 260, easing: EASE }).onfinish = others;
    } else others();
    clearTimeout(roomTimer); roomTimer = 0;
    leaf();
  }
  // RAY[32] shows its rooms, one after another, for as long as it is on the stage
  function leaf() { if (on && on.w.id === 'ray32' && !roomTimer && moving()) roomTimer = setTimeout(walk, 1300, faceOf(on), on); }
  async function walk(f, it) {
    if (!rooms) { try { rooms = (await import('../worlds/ray32-rooms.js?v=20261224c')).ROOMS; } catch (e) { return; } }
    let k = f.dataset.room ? (+f.dataset.room + 1) % rooms.length : 0;
    (function next() {
      if (on !== it) return;
      if (!moving() || !stage.isConnected) { roomTimer = 0; return; }
      const img = new Image();
      img.alt = ''; img.className = 'pstage__room';
      img.onload = () => {
        if (on !== it) return;
        f.append(img); f.dataset.room = k;
        const old = f.querySelectorAll('.pstage__room');
        if (old.length > 2) old[0].remove();
        k = (k + 1) % rooms.length;
        roomTimer = setTimeout(next, 640);
      };
      img.src = 'assets/media/work/ray32/rooms/' + rooms[k].id + '.webp';
    })();
  }

  /* ---------- the names ---------- */
  const cloud = h('div', { class: 'pidx__groups' }, groups.map((g) => g.box));
  let touched = false;                                            // someone has pointed at a name: the stage is theirs from now on
  const pick = (it) => { touched = true; cloud.classList.add('is-picking'); show(it); };
  cloud.addEventListener('pointerover', (e) => { if (e.pointerType !== 'mouse' || !wide.matches) return; const it = byLink.get(e.target.closest('a')); if (it) pick(it); else cloud.classList.remove('is-picking'); });
  cloud.addEventListener('pointerleave', () => cloud.classList.remove('is-picking'));
  cloud.addEventListener('focusin', (e) => { const it = byLink.get(e.target); if (it && wide.matches && it.a.matches(':focus-visible')) pick(it); });
  cloud.addEventListener('focusout', () => cloud.classList.remove('is-picking'));
  if (RJY.brushURL) cloud.style.setProperty('--stroke', RJY.brushURL(320, 12, { pigment: 'gold', seed: 11, dir: 'h', dry: 0.12, texture: 0.7, inset: { across: 2, start: 0, end: 0 } }));

  // nobody has pointed yet: the stage goes through the websites, lighting each name in turn
  const reel = items.filter((it) => it.w.cover);
  let turn = 0;
  function tick() {
    clearTimeout(turn);
    leaf();
    if (touched || !moving() || !wide.matches || state.q || state.field !== 'all') return;
    turn = setTimeout(() => { if (!touched && moving()) show(reel[(reel.indexOf(on) + 1) % reel.length], true); tick(); }, on === reel[0] ? 6500 : 2800);
  }
  if ('IntersectionObserver' in window) new IntersectionObserver((es) => { seen = es[0].isIntersecting; tick(); }).observe(stage);
  document.addEventListener('visibilitychange', tick);

  /* ---------- search and fields ---------- */
  const input = h('input', { class: 'index__search', type: 'search', placeholder: 'Search projects, tools, methods', 'aria-label': 'Search projects', autocomplete: 'off', spellcheck: 'false', enterkeyhint: 'search' });
  const count = h('span', { 'aria-live': 'polite' });
  const all = () => { state.q = ''; state.field = 'all'; input.value = ''; draw(); };
  const reset = h('button', { type: 'button', class: 'link', hidden: true, text: 'Show all ' + items.length, onclick() { all(); input.focus(); } });
  const chips = h('div', { class: 'filters', role: 'group', 'aria-label': 'Filter by field' },
    [['all', 'All ' + items.length]].concat(groups.map((g) => [g.field, FIELD_LABEL[g.field]])).map(([id, label]) =>
      h('button', { type: 'button', class: 'chip', 'data-field': id, text: label, onclick() { state.field = id; draw(); } })));
  const empty = h('p', { class: 'index__empty', hidden: true, text: 'Nothing matches that search.' });
  let hits = items;
  function draw() {
    const words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    hits = items.filter((it) => (state.field === 'all' || it.fields.includes(state.field)) && words.every((wd) => it.text.includes(wd)));
    const inside = new Set(hits);
    items.forEach((it) => {
      const out = !inside.has(it);
      it.li.classList.toggle('is-out', out);
      if (out) { it.a.tabIndex = -1; it.li.setAttribute('aria-hidden', 'true'); } else { it.a.removeAttribute('tabindex'); it.li.removeAttribute('aria-hidden'); }
    });
    groups.forEach((g) => {
      const k = hits.filter((it) => it.w.constellation === g.field).length;
      g.n.textContent = k;
      g.box.classList.toggle('is-out', !k);
      g.label.setAttribute('aria-pressed', String(state.field === g.field));
    });
    chips.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.field === state.field)));
    const some = hits.length < items.length;
    count.textContent = some ? hits.length + ' of ' + items.length + ' projects' : items.length + ' projects';
    reset.hidden = !some; empty.hidden = hits.length > 0;
    // the first match goes on the stage; for a field, the first that is at home there
    if (some && hits.length && wide.matches && !inside.has(on)) show(hits.find((it) => it.w.constellation === state.field) || hits[0]);
    tick();
  }
  input.addEventListener('input', () => { state.q = input.value; draw(); });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && state.q && hits.length) { e.preventDefault(); hits[0].a.click(); } });      // Enter opens the first match

  el.append(h('div', { class: 'pidx' + (lead ? ' pidx--lead' : '') },
    h('div', { class: 'pidx__top' },
      h('div', { class: 'pidx__say' },
        title ? h('h' + level, { class: 'pidx__title', text: title }) : null,
        h('div', { class: 'index__bar' }, input, h('p', { class: 'index__count' }, count, reset)),
        chips, caption),
      stage),
    cloud, empty));
  draw();
  show(reel[start] || items[0]);
  return {
    focus: () => { if (wide.matches) input.focus({ preventScroll: true }); else { el.tabIndex = -1; el.focus({ preventScroll: true }); } },      // on a phone the keyboard would cover the list
    filter: (field) => { state.field = FIELD_LABEL[field] ? field : 'all'; draw(); },
    wake: tick                                                    // the view has opened or closed
  };
}
