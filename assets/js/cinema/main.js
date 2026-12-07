/*
 * main.js — puts the film together.
 *
 *   1. choose a stage: WebGL (Three.js) on capable screens; the lighter layered stage on phones,
 *      low-power devices and without WebGL 2; the calm stage when the visitor prefers reduced motion
 *   2. build the engine (one scroll-scrubbed timeline), the eight chapters, the interface and the panels
 *   3. load the first painting, then let the page be scrolled
 *
 * Address options, for testing:  ?lite  the lighter stage ·  ?calm  the reduced-motion stage ·
 *   ?gl  force WebGL ·  ?why  show which stage is running and why ·  ?draft  mark what is still to add ·
 *   ?step  no scroll smoothing (the film is exactly where the scrollbar is)
 */
import { CHAPTERS, T, TRANSITIONS, setPortrait } from './storyboard.js';
import { createEngine } from './engine.js';
import { createLiteStage } from './stage-lite.js';
import { formatsReady } from './formats.js';
import { createChrome } from './chrome.js';
import { createPanels } from './panels.js?v=20261204j';
import { buildBrushwork } from './brush-motifs.js';
import { createBrush } from './brush.js';
import * as home from './chapters/home.js?v=20261207e';
import * as about from './chapters/about.js?v=20261204g';
import * as experience from './chapters/experience.js?v=20261204j';
import * as projects from './chapters/projects.js?v=20261204j';
import * as energy from './chapters/energy.js';
import * as skills from './chapters/skills.js';
import * as contact from './chapters/contact.js';

const RJY = window.RJY, SITE = window.SITE, h = RJY.h;
const root = document.documentElement;
const params = new URLSearchParams(location.search);
const BUILDERS = { home, about, experience, projects, energy, skills, contact };

RJY.cinema = { view: null };
// content drawn by the shared components fades in as it enters the page on the plain portfolio; here it is simply shown
RJY.reveal = (scope) => (scope || document).querySelectorAll('.reveal:not(.is-in)').forEach((el) => el.classList.add('is-in'));

/* ---------- 1. which stage ---------- */
// A device can ask for less motion (macOS: Accessibility → Display → Reduce motion). The film then plays
// in its gentle form: the same paintings, alive, but the camera stays put and pictures cross-fade. A
// visitor's own choice on this site ("Play the full film" / "Calm version") outranks the device setting
// and is remembered.
const prefersLess = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let choice = null;
try { choice = localStorage.getItem('rjy.motion'); } catch (e) {}
if (params.has('gl')) choice = 'full';
const reduced = params.has('calm') || (choice === 'full' ? false : choice === 'gentle' ? true : prefersLess);
const small = window.matchMedia('(max-width: 820px), (pointer: coarse) and (max-width: 1100px)').matches;
const lowPower = (navigator.deviceMemory && navigator.deviceMemory <= 3) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) || (navigator.connection && navigator.connection.saveData);
let why = '';
let want = 'gl';
if (params.has('lite')) { want = 'lite'; why = '?lite'; }
else if (params.has('calm')) { want = 'calm'; why = '?calm'; }
else if (!params.has('gl') && (small || lowPower)) { want = reduced ? 'calm' : 'lite'; why = small ? 'a small or touch screen' : 'a low-power device'; }
const gentle = want === 'gl' && reduced;         // WebGL, with the camera held still
const calm = want === 'calm' || gentle;          // words fade in place, nothing follows the pointer
if (gentle) why = 'the device asks for less motion';
root.classList.toggle('is-calm', calm);
root.classList.toggle('is-gentle', gentle);
root.classList.toggle('is-full', choice === 'full');
if (!RJY.finePointer) root.classList.add('is-touch');
if (RJY.draft) root.classList.add('is-draft');

const canvas = document.querySelector('.cine-stage__canvas'), liteRoot = document.querySelector('.cine-stage__lite');
// every stroke the painter's brush will lay (brush-motifs.js) is worked out once the chapters are built,
// so the motifs can keep clear of the words it writes; the stage paints them, the brush follows them
let brushwork = null, brush = null;
const painter = want !== 'calm' && !params.has('nobrush');      // not on the still stage
// The film opens with the brush writing the name (not when arriving at a later chapter, nor in the gentle
// film). The words wait hidden from the start, behind the loader, so nothing flashes before it is written.
const opening = painter && !calm && !params.has('nointro') && !/^#(?!home$).+/.test(location.hash);
if (opening) root.classList.add('is-opening');
let stage = null, lastT = -1;
function useLite(isCalm, reason) {
  if (stage && stage.kind === 'gl') stage.dispose();
  stage = createLiteStage(liteRoot, { calm: isCalm });
  root.classList.remove('is-gl'); root.classList.add('is-lite');
  why = reason || why;
  stage.setPaused(chrome ? chrome.isPaused() : false);
  lastT = -1;                                   // draw the new stage on the next frame, scrolled or not
  return stage.ready(engine ? engine.t : 0).then(() => { lastT = -1; });
}
async function useGL() {
  try {
    const { createGLStage } = await import('./stage-gl.js');
    const s = createGLStage(canvas, {
      reduced: gentle, brushwork, anyGPU: params.has('anygpu'), tier: (navigator.deviceMemory && navigator.deviceMemory <= 4) ? 'mid' : 'high',
      onTooSlow() { useLite(calm, 'WebGL could not keep up on this device'); },
      onLost() { useLite(calm, 'the graphics context was lost'); }
    });
    if (!s) return false;
    stage = s; root.classList.add('is-gl'); root.classList.remove('is-lite');
    return true;
  } catch (e) { console.warn('WebGL stage unavailable', e); return false; }
}

/* ---------- 2. engine, chapters, interface ---------- */
let engine = null, chrome = null;
const setFraming = () => setPortrait(window.innerWidth / window.innerHeight < 0.82);
setFraming();
engine = createEngine({ main: document.getElementById('film'), calm, exact: params.has('step'), paints: painter });
engine.onResize(() => { setFraming(); if (stage) stage.resize(); });
engine.setPrepare((t) => (stage ? stage.ready(t, true) : Promise.resolve()));      // behind the curtain: everything at once

const panels = createPanels({ RJY, SITE, h, engine });
const controllers = [];
CHAPTERS.forEach((c) => {
  const section = document.getElementById(c.id), ui = section && section.querySelector('.chapter__ui');
  const mod = BUILDERS[c.id];
  if (!ui || !mod) return;
  try {
    const ctl = mod.build({
      ui, section, chapter: c, SITE, RJY, h, engine, panels, calm,
      stage: () => stage,
      at: (t) => T(c.id, t),
      beat: (el, a, b, o) => engine.beat(el, T(c.id, a), b == null ? null : T(c.id, b), o)
    }) || {};
    ctl.chapter = c;
    controllers.push(ctl);
  } catch (e) { console.error('Could not build chapter ' + c.id, e); }
});
chrome = createChrome({ engine, RJY, SITE, h, getStage: () => stage, panels });
// the painter's brush: after the chapters, so it knows everything it has to write
if (painter) {
  try {
    const busy = engine.writes.map((w) => [w.t0, w.t1]).concat(engine.jobs.map((j) => [j.t0, j.t1]));
    if (!gentle) TRANSITIONS.forEach((tr) => { if (tr.type === 'brush' || tr.type === 'pour') busy.push([tr.span[0], tr.span[1]]); });
    brushwork = buildBrushwork(busy);
    brush = createBrush({ engine, getStage: () => stage, work: brushwork, reduced: gentle, writes: engine.writes });
  } catch (e) { console.warn('No brush', e); }
}

/* ---------- the motion switch ---------- */
// Shown only where it means something: on a device that asks for less motion, or after a choice was made.
if (prefersLess || choice) {
  const set = (v) => {
    try { localStorage.setItem('rjy.motion', v); } catch (e) {}
    const here = engine.chapter && engine.chapter.id !== 'home' ? '#' + engine.chapter.id : '';
    const url = new URL(location.href); url.searchParams.delete('gl'); url.searchParams.delete('calm'); url.hash = here;
    // a change of chapter mark alone does not load the page again, so ask for that outright
    if (url.pathname === location.pathname && url.search === location.search) { history.replaceState(null, '', url.toString()); location.reload(); }
    else location.replace(url.toString());
  };
  const say = reduced ? 'Play the full film' : 'Calm version';
  root.classList.add('has-switch');
  const tools = document.querySelector('.topbar__tools');
  const btn = h('button', { type: 'button', class: 'topbar__link topbar__motion', text: say,
    title: reduced ? 'This device asks for less motion, so the camera is holding still. Play everything instead.' : 'Hold the camera still and cross-fade between paintings.' });
  btn.addEventListener('click', () => set(reduced ? 'full' : 'gentle'));
  if (tools) tools.insertBefore(btn, tools.firstChild);
  // the same switch in the menu, where a phone (which has no room for it in the top bar) finds it
  const quick = document.getElementById('menu-quick');
  if (quick) {
    const item = h('a', { href: location.pathname, role: 'button' }, say, h('span', { text: reduced ? 'every camera move' : 'the camera holds still' }));
    item.addEventListener('click', (e) => { e.preventDefault(); set(reduced ? 'full' : 'gentle'); });
    quick.appendChild(h('li', null, item));
  }
  if (reduced && prefersLess) {
    // and once, in words, on the first screen: why nothing is flying
    const foot = document.querySelector('.home-foot');
    if (foot) {
      const go = h('button', { type: 'button', class: 'textlink home-note__go', text: 'Play the full film' });
      go.addEventListener('click', () => set('full'));
      foot.appendChild(h('p', { class: 'home-note' }, 'Your device asks for less motion, so the camera is holding still. ', go));
    }
  }
}

RJY.route.on('skills', (id) => {
  if (RJY.sheet.isOpen()) RJY.sheet.close(true);
  if (panels.isOpen()) panels.hide();
  const ctl = controllers.find((c) => c.chapter.id === 'skills');
  engine.travel(T('skills', 1.5), { cut: true }).then(() => { if (ctl && ctl.select) ctl.select(id); });
});

/* ---------- pointer ---------- */
if (RJY.finePointer && !calm) {
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    if (stage) stage.setPointer(e.clientX / window.innerWidth * 2 - 1, e.clientY / window.innerHeight * 2 - 1);
  }, { passive: true });
}

/* ---------- frames ---------- */
let lastPrep = 0, hidden = false;
document.addEventListener('visibilitychange', () => { hidden = document.hidden; });
engine.onFrame((t, s, dt) => {
  if (!stage || hidden) return;
  if (panels.isOpen() || chrome.isMenuOpen()) { if (brush) brush.cover(true); return; }      // the film is covered: nothing to draw
  if (brush) brush.cover(false);
  const moving = Math.abs(t - lastT) > 1e-5;
  // the WebGL paintings move by themselves; the lighter stage only changes when the page is scrolled
  if (stage.kind === 'gl' || moving) stage.render(t, s);
  if (moving && s - lastPrep > 0.25) { lastPrep = s; stage.ready(t); }
  for (let i = 0; i < controllers.length; i++) {
    const c = controllers[i];
    if (!c.update) continue;
    const on = t > c.chapter.start - 0.6 && t < c.chapter.end + 0.6;
    if (on || c.awake) { c.update(t, s, dt, on); c.awake = on; }
  }
  if (moving) chrome.update(t);
  if (brush) brush.update(t, s, dt);
  lastT = t;
});

/* ---------- the way back ---------- */
// Leaving the film for another page (a world, the games, the city) remembers the exact moment of the film.
// Coming back — with the browser's Back button, a reload, or a "back to the gallery" link on those pages —
// the film opens on that moment instead of the start of the chapter. (A page the browser keeps whole in its
// back-forward cache comes back as it was anyway.)
const RETURN = 'rjy.film.return';
const OUTSIDE = /\/(websites|finance|data|explored|games)\.html$|\/city\/(index\.html)?$/;
function remember() {
  if (!engine) return;
  try { sessionStorage.setItem(RETURN, JSON.stringify({ t: engine.t, hash: location.hash, at: Date.now() })); } catch (e) {}
}
window.addEventListener('pagehide', remember);
window.addEventListener('rjy:leaving', remember);
function returnTime() {
  let saved = null;
  try { saved = JSON.parse(sessionStorage.getItem(RETURN) || 'null'); } catch (e) {}
  if (!saved || typeof saved.t !== 'number' || Date.now() - saved.at > 6 * 3600e3) return null;
  let type = '';
  try { type = performance.getEntriesByType('navigation')[0].type; } catch (e) {}
  let ref = null;
  try { ref = new URL(document.referrer); } catch (e) {}
  const fromWorld = ref && ref.origin === location.origin && OUTSIDE.test(ref.pathname);
  if (type !== 'back_forward' && type !== 'reload' && !fromWorld) return null;
  // the same place in the film: the address it was left at (a world page's link back lands on #projects)
  const here = location.hash, there = saved.hash || '';
  const chapterOf = (h) => { const r = RJY.route.parse(h); return r ? r.section : h.slice(1); };
  if (here !== there && !(fromWorld && chapterOf(here) === chapterOf(there))) return null;
  return saved.t;
}

/* ---------- 3. go ---------- */
function startTime() {
  const back = returnTime();
  if (back != null) return back;
  const r = RJY.route.parse(location.hash);
  const id = r ? ({ projects: 'projects', world: 'projects', experience: 'experience', skills: 'skills', memories: 'projects' }[r.section] || null) : location.hash.slice(1);
  const c = CHAPTERS.find((x) => x.id === id);
  return c && c.id !== 'home' ? c.start + c.land : 0;
}
async function boot() {
  await formatsReady;      // AVIF or WebP: known before the first painting is asked for
  if (want === 'gl' && !(await useGL())) { want = 'lite'; why = 'WebGL 2 is not available, or only in software (no graphics card)'; }
  if (!stage) useLite(calm);
  const t0 = startTime();
  try { await Promise.race([stage.ready(t0, true), new Promise((r) => setTimeout(r, 6000))]); } catch (e) {}
  engine.start();
  if (t0 > 0) await engine.travel(t0, { cut: true, silent: true });
  stage.setPaused(chrome.isPaused());
  stage.render(engine.t, performance.now() / 1000);
  chrome.update(engine.t);
  if (opening && brush && t0 === 0) {
    const q = (sel) => document.querySelector('#home ' + sel);
    brush.intro([{ el: q('.display'), dur: 1.05 }, { el: q('.home-tagline'), dur: 0.5 }, { el: q('.home-intro'), dur: 0.6 }, { el: q('.home-facts'), dur: 0.5 }],
      () => root.classList.remove('is-opening'));
  } else root.classList.remove('is-opening');
  root.classList.remove('is-loading');
  if (RJY.route.parse(location.hash)) setTimeout(() => RJY.route.handle(), 80);
  if (params.has('why')) {
    const el = h('p', { class: 'why' });
    document.body.appendChild(el);
    setInterval(() => { const i = stage.info(); el.textContent = 'Stage: ' + stage.kind + ' (' + i.tier + (i.dpr ? ', ' + i.dpr.toFixed(2) + '× pixels' : '') + ')' + (why ? ' — ' + why : '') + (i.gpu ? ' — ' + i.gpu : ''); }, 800);
  }
}
// for the console and for tests: RJY.film.engine.travel(12), RJY.film.stage.info()
RJY.film = { get engine() { return engine; }, get stage() { return stage; }, get brushwork() { return brushwork; }, panels, controllers };
window.addEventListener('hashchange', () => {
  if (RJY.route.parse(location.hash)) return;
  const c = CHAPTERS.find((x) => x.id === location.hash.slice(1));
  if (c && c !== engine.chapter) engine.toChapter(c.id, { cut: true });
});
boot();
