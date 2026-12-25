/*
 * play.js — the film plays by itself.
 *
 * The page's scroll position is the film's time (engine.js), so playing it is a steady hand on the
 * scrollbar and nothing more: the words are written, the paintings change and the address keeps step
 * exactly as when somebody scrolls. It only ever starts when it is asked to, and it gives the page back
 * at once: a wheel, a finger, a key, a click or a dragged scrollbar stops it where it is.
 */
import { TOTAL, TRANSITIONS } from './storyboard.js';

const READ = 0.25, MOVE = 0.42;        // screens of film a second: with words on screen, and between paintings
const smooth = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };

/** How fast the film goes at time t: slow enough to read, a little quicker through each transition. */
function pace(t) {
  let w = 0;
  TRANSITIONS.forEach((tr) => { w = Math.max(w, smooth((t - tr.span[0] + 0.15) / 0.3) * smooth((tr.span[1] + 0.15 - t) / 0.3)); });
  return READ + (MOVE - READ) * w;
}
/** The whole film's running time in seconds, worked out from the pace above. */
export function runtime() {
  let s = 0;
  for (let t = 0; t < TOTAL; t += 0.05) s += 0.05 / pace(t);
  return Math.round(s);
}

export function createPlayer({ engine, blocked }) {
  const root = document.documentElement, listeners = [];
  let on = false, t = 0, at = 0, ramp = 0, lock = null;
  const tell = () => listeners.forEach((fn) => fn(on));
  const ended = () => engine.t >= TOTAL - 0.06;

  function stop() {
    if (!on) return;
    on = false; root.classList.remove('is-playing');
    if (lock) { lock.release().catch(() => {}); lock = null; }
    tell();
  }
  function play() {
    if (on || blocked()) return;
    const go = () => {
      on = true; ramp = 0; t = engine.timeOfScroll(); at = window.pageYOffset;
      root.classList.add('is-playing');
      // a phone would dim its screen part-way through
      if (navigator.wakeLock) navigator.wakeLock.request('screen').then((l) => { if (on) lock = l; else l.release(); }).catch(() => {});
      tell();
    };
    if (ended()) engine.travel(0, { cut: true }).then(go); else go();
  }

  const mine = (e) => e.target && e.target.closest && e.target.closest('[data-play]');
  window.addEventListener('wheel', stop, { passive: true });
  window.addEventListener('touchmove', stop, { passive: true });
  window.addEventListener('pointerdown', (e) => { if (!mine(e)) stop(); }, { passive: true });
  window.addEventListener('keydown', (e) => {
    if (!on || e.key === 'Shift' || e.key === 'Tab' || e.metaKey || e.ctrlKey || e.altKey) return;
    if (mine(e) && (e.key === ' ' || e.key === 'Enter')) return;      // the button itself answers
    if (e.key === ' ') e.preventDefault();                            // the space bar pauses; it does not also turn a page
    stop();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });

  return {
    play, stop, toggle() { if (on) stop(); else play(); },
    isPlaying: () => on, ended,
    onChange(fn) { listeners.push(fn); },
    update(dt) {
      if (!on) return;
      // something else moved the page (a dragged scrollbar, a link), or something opened over the film
      if (blocked() || Math.abs(window.pageYOffset - at) > 4) { stop(); return; }
      ramp = Math.min(1, ramp + dt / 0.9);
      t = Math.min(TOTAL, t + pace(t) * smooth(ramp) * dt);
      engine.seek(t);
      at = window.pageYOffset;
      if (t >= TOTAL) stop();
    }
  };
}
