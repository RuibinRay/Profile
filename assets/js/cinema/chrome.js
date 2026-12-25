/*
 * chrome.js — the quiet interface around the film: the top bar and chapter menu, the golden
 * brushstroke of progress with a mark for each chapter and the button that plays the film, the wall
 * label of the painting on stage with the photograph behind it (photograph.js), the pause button, and
 * travel between chapters (links, marks, previous / next, deep links).
 */
import { CHAPTERS, TOTAL } from './storyboard.js';
import { PAINTINGS } from './manifest.js';
import { runtime } from './play.js';
import { WORLDS, worldCard, openWorlds } from '../content/worlds.js';

const ICON_PAUSE = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5v9M11 3.5v9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
const ICON_PLAY = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 3.4l7 4.6-7 4.6z" fill="currentColor"/></svg>';

export function createChrome({ engine, RJY, SITE, h, getStage, panels, photo, player, calm }) {
  const root = document.documentElement;
  const $ = (id) => document.getElementById(id);

  /* ---------- menu ---------- */
  const menu = $('menu'), toggle = $('menu-toggle');
  $('menu-chapters').append(...CHAPTERS.map((c, i) => h('li', null,
    h('a', { href: '#' + c.id, 'data-travel': c.id, style: '--i:' + i },
      h('img', { src: `assets/paintings/${c.painting}-640.webp`, alt: '', loading: 'lazy', width: 640, height: 360 }),
      h('span', null, h('b', { text: c.title }), h('small', { text: c.blurb }))))));
  const quick = [
    ['portfolio.html', 'View portfolio', 'Everything on one page'],
    ['#view/projects', 'All ' + SITE.work.length + ' projects', 'Search and filter them'],
    ['#view/timeline', 'Full timeline', 'Work, school and milestones'],
    ['#view/atlas', 'World atlas', 'The map and photographs'],
    ['#view/credentials', 'Certificates', 'With links to verify them'],
    SITE.links.resume ? [SITE.links.resume, 'Résumé', SITE.links.resumeNote || 'PDF', true] : null,
    SITE.links.email ? ['mailto:' + SITE.links.email, 'Email me', SITE.links.email.replace('@', '@\u200b')] : null      // may break after the @
  ].filter(Boolean);
  $('menu-quick').append(...quick.map((q) => h('li', null, h('a', { href: q[0], download: q[3] ? '' : null }, q[1], h('span', { text: q[2] })))));
  // the worlds, each with a picture of its own first screen; they open through the same cover as from their planets
  $('menu-worlds').append(...WORLDS.map((w) => h('li', null, worldCard(h, w))));
  openWorlds($('menu-worlds'));
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
    menu.classList.toggle('is-open', open);
    root.classList.toggle('has-menu', open);
    menu.inert = !open;
    RJY.lockScroll(open);
    if (open) { const cur = menu.querySelector('[aria-current="true"]') || menu.querySelector('a'); if (cur) cur.focus({ preventScroll: true }); }
  }
  const menuOpen = () => toggle.getAttribute('aria-expanded') === 'true';
  toggle.addEventListener('click', () => setMenu(!menuOpen()));
  menu.addEventListener('click', (e) => { const a = e.target.closest('a'); if (a && !a.dataset.opens && menuOpen()) setMenu(false); });

  /* ---------- progress ---------- */
  const strokeEl = $('progress-stroke'), marks = $('progress-marks'), track = strokeEl.parentNode;
  function paintStroke() {
    const w = Math.max(200, track.clientWidth), hgt = 16;
    if (!RJY.brushURL) return;
    const url = RJY.brushURL(w, hgt, { pigment: 'gold', seed: 7, dir: 'h', dry: 0.08, texture: 0.7, inset: { across: 2, start: 0, end: 0 } });
    strokeEl.style.backgroundImage = url;
    track.querySelector('.progress__ground').style.backgroundImage = url;
  }
  paintStroke();
  marks.append(...CHAPTERS.map((c) => h('li', { style: '--at:' + (c.start / TOTAL * 100).toFixed(2) + '%' },
    h('a', { href: '#' + c.id, 'data-travel': c.id, 'aria-label': c.title }, h('span', { 'aria-hidden': 'true', text: c.title })))));
  const markLinks = Array.from(marks.querySelectorAll('a'));
  const prev = $('prev-chapter'), next = $('next-chapter');
  const index = () => CHAPTERS.indexOf(engine.chapter || CHAPTERS[0]);
  prev.addEventListener('click', () => { const i = index(); engine.toChapter(CHAPTERS[Math.max(0, engine.t > CHAPTERS[i].start + CHAPTERS[i].land + 0.4 ? i : i - 1)].id, { cut: true }); });
  next.addEventListener('click', () => { const i = index(); if (i < CHAPTERS.length - 1) engine.toChapter(CHAPTERS[i + 1].id, { cut: true }); });

  /* ---------- playing the film ---------- */
  const playBtn = $('play-toggle'), heroPlay = $('hero-play');
  const secs = runtime(), long = Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0');
  function playState(on) {
    playBtn.innerHTML = on ? ICON_PAUSE : ICON_PLAY;
    playBtn.appendChild(h('span', { text: on ? 'Pause' : 'Play' }));
    playBtn.setAttribute('aria-label', on ? 'Pause the film' : 'Play the film from here');
  }
  playState(false);
  playBtn.hidden = calm;                             // nothing travels by itself in the calm version
  player.onChange(playState);
  playBtn.addEventListener('click', () => player.toggle());
  if (heroPlay) {
    // the first button of the film; in the calm version it stays a link to the next chapter
    if (calm) heroPlay.removeAttribute('data-play');
    else {
      heroPlay.textContent = '';
      heroPlay.insertAdjacentHTML('beforeend', ICON_PLAY);
      heroPlay.append('Play the film', h('span', { class: 'pill__time', text: long }));
      heroPlay.removeAttribute('data-travel');
      heroPlay.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); e.stopPropagation(); player.play(); });
    }
  }

  /* ---------- the wall label, and the photograph behind the painting ---------- */
  const placard = $('placard'), pTitle = $('placard-title'), pLabel = $('placard-label'), holdText = $('placard-photo-text'), whole = $('placard-whole');
  // two buttons do the same: one on the label, and one in the strip below for the moments when the label has stepped aside
  const hold = $('placard-photo'), strip = $('strip-photo');
  let shown = null, swap = 0, openedAt = 0;
  function words() {
    const p = PAINTINGS[shown], on = photo.isOpen();
    if (!p) return;
    pTitle.textContent = on ? 'The photograph' : p.title;
    pLabel.textContent = on ? p.label.replace(/^Painted from my photograph/, 'Taken') : p.label;
    hold.hidden = strip.disabled = !photo.has(shown);
    holdText.textContent = !on ? 'Hold to see the photograph' : photo.isHeld() ? 'Let go to paint over it' : 'Paint over it again';
    strip.setAttribute('aria-label', holdText.textContent);
    strip.title = strip.disabled ? '' : holdText.textContent;
    whole.hidden = !on || photo.isHeld();
  }
  function label(id) {
    if (id === shown) return;
    shown = id;
    placard.classList.add('is-changing');
    clearTimeout(swap);
    swap = setTimeout(() => { words(); placard.classList.remove('is-changing'); photo.warm(id); }, 260);
  }
  photo.onChange((on) => {
    if (on) { openedAt = engine.t; player.stop(); }
    root.classList.toggle('is-photo', on);
    words();
  });
  // Press and hold: the photograph shows for as long as the button is down. A press shorter than a third of a
  // second (or Enter, or a screen reader's click) leaves it up until the next press.
  [hold, strip].forEach((btn) => {
    let downAt = 0, wasOpen = false;
    btn.addEventListener('pointerenter', () => photo.warm(shown));
    btn.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      wasOpen = photo.isOpen(); downAt = performance.now();
      try { btn.setPointerCapture(e.pointerId); } catch (err) {}
      if (!wasOpen) photo.show(true);
    });
    const lift = (e) => {
      if (!downAt) return;
      const brief = e.type === 'pointerup' && performance.now() - downAt < 330;
      downAt = 0;
      if (brief && !wasOpen) photo.show(false); else photo.hide();
    };
    btn.addEventListener('pointerup', lift);
    btn.addEventListener('pointercancel', lift);
    btn.addEventListener('contextmenu', (e) => e.preventDefault());          // a long press on a phone
    btn.addEventListener('click', (e) => { if (e.detail === 0) { if (photo.isOpen()) photo.hide(); else photo.show(false); } });
  });
  whole.addEventListener('click', () => {
    const p = PAINTINGS[shown];
    if (p && p.photo) RJY.lightbox(Object.assign({ alt: 'The photograph “' + p.title + '” was painted from' }, p.photo, { caption: 'The photograph behind “' + p.title + '”', place: p.photo.caption }));
  });
  // The P key does the same while it is held. A tap of it does nothing, so a stray letter never moves the page.
  let pKey = 0;
  const typing = (e) => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && photo.isOpen()) { if ($('lightbox').hidden) photo.hide(); return; }      // with the whole photograph open, Escape closes only that
    if (e.key.toLowerCase() !== 'p' || e.repeat || e.metaKey || e.ctrlKey || e.altKey || typing(e)) return;
    if (menuOpen() || panels.isOpen() || RJY.sheet.isOpen() || !photo.has(shown) || photo.isOpen()) return;
    photo.warm(shown);
    pKey = setTimeout(() => { pKey = -1; photo.show(true); }, 110);
  });
  const letGo = () => { if (pKey === -1) photo.hide(); else clearTimeout(pKey); pKey = 0; };
  document.addEventListener('keyup', (e) => { if (e.key.toLowerCase() === 'p' && pKey) letGo(); });
  window.addEventListener('blur', () => { if (pKey) letGo(); if (photo.isHeld()) photo.hide(); });
  // anything else that takes the focus is behind the photograph: put the painting (and its words) back
  document.addEventListener('focusin', (e) => { if (photo.isOpen() && e.target !== strip && !placard.contains(e.target) && !e.target.closest('#lightbox')) photo.hide(); });

  /* ---------- pause ---------- */
  const KEY = 'rjy-motion', mBtn = $('motion-toggle');
  let paused = false;
  try { paused = localStorage.getItem(KEY) === 'paused'; } catch (e) {}
  function setPaused(p) {
    paused = p;
    root.classList.toggle('is-paused', p);
    mBtn.innerHTML = p ? ICON_PLAY : ICON_PAUSE;
    mBtn.setAttribute('aria-label', p ? 'Play the moving paintings' : 'Pause the moving paintings');
    mBtn.title = p ? 'Play the paintings' : 'Pause the paintings';
    const st = getStage(); if (st) st.setPaused(p);
    if (p) player.stop();
    try { localStorage.setItem(KEY, p ? 'paused' : 'playing'); } catch (e) {}
  }
  mBtn.addEventListener('click', () => setPaused(!paused));
  setPaused(paused);

  /* ---------- travel ---------- */
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.defaultPrevented) return;
    const href = a.getAttribute('href');
    if (RJY.route.parse(href)) return;                 // a detail view: ui.js opens it
    const id = href.slice(1);
    if (!CHAPTERS.some((c) => c.id === id)) return;
    e.preventDefault();
    if (panels && panels.isOpen()) panels.close(true);
    if (RJY.sheet.isOpen()) RJY.sheet.close(true);
    try { history.pushState(null, '', '#' + id); } catch (err) {}
    engine.toChapter(id, { cut: true });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOpen()) { setMenu(false); toggle.focus(); }
  });

  /* ---------- chapter changes ---------- */
  const nameEl = $('chapter-name');
  engine.onChapter((c) => {
    nameEl.textContent = c.title;
    const i = CHAPTERS.indexOf(c);
    menu.querySelectorAll('.menu__chapters a').forEach((a, k) => a.setAttribute('aria-current', String(k === i)));
    markLinks.forEach((a, k) => { a.setAttribute('aria-current', String(k === i)); a.classList.toggle('is-past', k < i); });
    prev.disabled = i === 0 && engine.t < 0.2; next.disabled = i === CHAPTERS.length - 1;
    root.dataset.chapter = c.id;
    // keep the address in step, unless a detail view (a project, a country…) owns it
    if (!RJY.route.parse(location.hash) && location.hash !== '#' + c.id && !(c.id === 'home' && !location.hash)) {
      try { history.replaceState(history.state, '', c.id === 'home' ? location.pathname + location.search : '#' + c.id); } catch (err) {}
    }
  });

  engine.onResize(paintStroke);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(paintStroke);

  return {
    update(t) {
      strokeEl.style.setProperty('--p', (Math.min(1, Math.max(0, t / TOTAL)) * 100).toFixed(2) + '%');
      const st = getStage();
      if (st) {
        label((st.state.mix > 0.5 && st.state.shotB ? st.state.shotB : st.state.shot).painting);
        placard.classList.toggle('is-away', (st.state.dim || 0) > (window.innerWidth < 860 ? 0.2 : 0.33));
        if (photo.isOpen() && Math.abs(t - openedAt) > 0.1) photo.hide();         // scrolling on closes it
      }
    },
    setMenu, isMenuOpen: menuOpen, isPaused: () => paused, setPaused
  };
}
