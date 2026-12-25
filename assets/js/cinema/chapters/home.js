/*
 * Chapter 1 — Enter the Painting.
 * The name over the night ocean; the camera then finds the seated figure and pushes into the bright
 * star beside it. The words come from data/site.js.
 */
export function build({ ui, SITE, beat }) {
  const edu = (SITE.education || [])[0];
  const langs = ((SITE.about && SITE.about.glance) || []).find((g) => g.label === 'Languages');
  const intro = ui.querySelector('[data-fill="intro"]'), facts = ui.querySelector('[data-fill="facts"]');
  if (intro) intro.textContent = SITE.profile.intro;
  // three short lines: the degree, where, and when with the languages
  if (facts && edu) {
    facts.textContent = '';
    const put = (tag, to, text) => { const e = document.createElement(tag); if (text) e.textContent = text; to.append(e); return e; };
    put('span', facts, edu.degree);
    put('span', facts, edu.school + ', ' + edu.place);
    const last = put('span', facts);
    [edu.when, langs && langs.value].filter(Boolean).forEach((x) => put('i', last, x));      // a phone gives the languages their own line
  }
  const tag = ui.querySelector('.home-tagline');
  if (tag && SITE.profile.tagline) tag.textContent = SITE.profile.tagline;

  // The name, its lines and the buttons share the column between the top bar and the chapter rail. On a
  // short window (a laptop with the Dock showing, a browser with tall toolbars) the name is set smaller
  // until everything fits, rather than spilling up under the top bar.
  const col = ui.querySelector('.home-col');
  if (col) {
    // the hero's markup can be rendered again after load, so every measure looks the elements up afresh
    let name, head, foot;
    const watched = new Set();
    let own = 0;
    const refit = () => { if (performance.now() - own < 120) return; fit(); own = performance.now(); };
    const ro = 'ResizeObserver' in window ? new ResizeObserver(() => requestAnimationFrame(refit)) : null;
    const fit = () => {
      name = col.querySelector('.display'); head = name && name.closest('.beat'); foot = col.querySelector('.home-foot');
      if (ro) [col, head, foot].forEach((el) => { if (el && !watched.has(el)) { watched.add(el); ro.observe(el); } });
      if (!name || !head) return;
      name.style.fontSize = '';
      col.classList.remove('is-tight');
      const gap = parseFloat(getComputedStyle(col).rowGap) || 0;
      const scale = () => {
        const others = Array.from(col.children).filter((x) => x !== head).reduce((n, x) => n + x.offsetHeight + gap, 0);
        const room = col.clientHeight - others;                // what the name's block may take
        const nameH = name.offsetHeight, rest = head.offsetHeight - nameH;
        return head.offsetHeight <= room ? 1 : (room - rest) / nameH;   // the name scales with its font size
      };
      let k = scale();
      if (k >= 1) return;
      // a lot too tall: the small print (degree line, the 'less motion' note) steps aside first, so the name stays big
      if (k < 0.62) { col.classList.add('is-tight'); k = scale(); if (k >= 1) return; }
      name.style.fontSize = (parseFloat(getComputedStyle(name).fontSize) * Math.max(0.4, k) * 0.98).toFixed(1) + 'px';
    };
    fit();
    // the headline and the foot fill in after load (the tagline is brushed in, the facts arrive): measure again
    // whenever any of them changes size, but not in answer to the fit's own change
    if (!ro) window.addEventListener('resize', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    [600, 1800, 4000].forEach((ms) => setTimeout(fit, ms));
  }

  const q = (n) => ui.querySelector('[data-beat="' + n + '"]');
  beat(q('title'), 0, 0.95, { first: true });
  beat(q('intro'), 0, 0.85, { first: true });
  beat(q('cue'), 0, 0.3, { first: true, y: 0 });
  beat(q('line'), 1.0, 1.85);
  return {};
}
