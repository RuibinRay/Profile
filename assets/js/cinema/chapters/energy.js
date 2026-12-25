/*
 * Chapter 6 — Finance, Business Analytics and AI (the chapter keeps its old address, #energy).
 * The golden field becomes a working landscape of the three things I do: a candlestick chart rises from
 * the wheat (finance), a scatter of points with its fitted line stands in the middle (analytics), and a
 * small neural network glows toward the horizon (AI). One line runs through it all, and six projects sit
 * on it as stops. Everything written here is from data/work.js: titles, insights and results. No figure
 * is added. The internship that used to fill this chapter is told in My Journey and on the Energy
 * Storage wall of the gallery.
 */
import { span, ease } from '../view.js';

// where each stop sits on the drawing (viewBox 1200 × 460), in the order the line reaches them
const STOPS = [
  { id: 'nvidia-model', x: 150, y: 250, group: 0 },
  { id: 'meta-forecast', x: 318, y: 214, group: 0 },
  { id: 'northgate', x: 640, y: 178, group: 1 },
  { id: 'sudbury', x: 842, y: 232, group: 1 },
  { id: 'sunflower-intelligence', x: 1010, y: 196, group: 2 }
];
const FLOW = 'M40 318 C110 250 120 250 150 250 S270 214 318 214 S420 258 468 258 S560 178 640 178 S760 232 842 232 S960 196 1010 196 S1120 150 1168 132';

function drawing() {
  // finance: candles that rise from the wheat one by one — [x, top of body, body height, wick above, wick below, up?]
  const C = [[40, 392, 34, 14, 12, 1], [92, 372, 30, 12, 16, 0], [144, 350, 44, 16, 10, 1], [196, 362, 26, 18, 14, 0], [248, 330, 48, 12, 12, 1], [300, 316, 36, 16, 18, 1], [352, 334, 30, 14, 12, 0], [404, 296, 52, 18, 10, 1]];
  const candles = C.map(([x, y, hgt, wa, wb, up], i) => `<g class="e-unit" style="--i:${(i * 0.5).toFixed(1)}"><path class="f-wick" d="M${x + 13} ${y - wa}v${hgt + wa + wb}"/><rect class="f-candle f-candle--${up ? 'up' : 'dn'}" x="${x}" y="${y}" width="26" height="${hgt}" rx="2"/></g>`).join('');
  // analytics: a cloud of points and the line fitted through it
  const P = [[14, 118], [30, 96], [42, 108], [58, 82], [70, 92], [84, 66], [98, 76], [112, 50], [124, 62], [140, 38], [152, 46], [166, 22], [48, 126], [104, 96], [150, 70]];
  const points = P.map(([x, y], i) => `<circle class="a-dot${i > 11 ? ' a-dot--out' : ''}" cx="${x}" cy="${y}" r="5.5"/>`).join('');
  // AI: three layers of a small network
  const L = [[0, [20, 70, 120, 170]], [80, [45, 95, 145]], [160, [70, 120]]];
  let links = '', nodes = '';
  for (let l = 0; l < 2; l++) L[l][1].forEach((y1) => L[l + 1][1].forEach((y2) => { links += `M${L[l][0]} ${y1}L${L[l + 1][0]} ${y2}`; }));
  L.forEach(([x, ys], l) => ys.forEach((y) => { nodes += `<circle class="n-node n-node--${l}" cx="${x}" cy="${y}" r="11"/>`; }));
  return `<svg class="energy__svg" viewBox="0 0 1200 460" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <g class="e-solar">${candles}</g>
    <g class="e-battery" transform="translate(548 262)">
      <path class="a-plate" d="M-8 -6h200v156h-200z"/><path class="a-axis" d="M4 4v134h180"/>
      ${points}<path class="a-fit" d="M8 126L178 18"/>
    </g>
    <g class="e-grid-out" transform="translate(940 170)">
      <path class="n-link" d="${links}"/><path class="n-link n-link--pulse" d="${links}"/>${nodes}
    </g>
    <path class="e-flow e-flow--ground" d="${FLOW}"/>
    <path class="e-flow e-flow--lit" d="${FLOW}"/>
    <path class="e-flow e-flow--spark" d="${FLOW}"/>
  </svg>`;
}

export function build({ ui, SITE, RJY, h, beat, at, stage }) {
  const has = RJY.has;
  const school = (SITE.education || [])[0] || {};
  const sun = RJY.findWork('sunflower-intelligence');
  const W = (id) => RJY.findWork(id) || { title: id, results: [], insights: [] };

  const head = h('div', { class: 'beat en-head scrim' },
    h('p', { class: 'headline headline--long', 'aria-hidden': 'true', 'data-rise': true, text: 'Finance, business analytics and AI' }),
    h('p', { class: 'statement', 'data-rise': true, text: [school.degree, school.school, school.place].filter(has).join(' · ') }),
    h('p', { class: 'lede', 'data-rise': true, text: 'Company models and forecasts, machine-learning projects that put a cost on every decision, and tools built with AI that run both in the browser.' }));

  const scene = h('div', { class: 'beat energy energy--fab', html: drawing() });
  const stops = STOPS.map((s, i) => {
    const w = W(s.id);
    // where its name goes on a phone (cinema.css): x runs from 0 to 1200
    const side = s.x < 360 ? ' stop--l' : s.x > 900 ? ' stop--r' : '', second = i && STOPS[i - 1].group === s.group;
    const lift = second ? ';--lift:' + Math.round(50 + Math.max(0, s.y - STOPS[i - 1].y) * 0.33) + 'px' : '';      // clear of the first name, also where its point is higher
    const a = h('a', { class: 'stop' + side + (second ? ' stop--up' : ''), href: '#projects/' + s.id, style: `left:${(s.x / 12).toFixed(2)}%;top:${(s.y / 4.6).toFixed(2)}%${lift}`, 'data-group': s.group },
      h('i', { 'aria-hidden': 'true' }), h('span', { text: w.short || w.title }));
    scene.appendChild(a);
    return { a, at: (i + 0.6) / (STOPS.length + 0.6), group: s.group };
  });

  const row = (id, n) => {
    const w = W(id), lines = (w.insights || []).concat(w.results || []).slice(0, n || 2);
    return h('li', null, h('a', { class: 'textlink', href: '#projects/' + id, text: w.title }),
      lines.length ? h('ul', null, lines.map((r) => h('li', { text: r }))) : (w.status === 'in-progress' ? h('ul', null, h('li', { text: 'Case study in progress.' })) : null));
  };

  const cards = [
    h('div', { class: 'beat en-card glass' },
      h('h3', { class: 'subhead', 'data-rise': true, text: 'Finance: valuing companies' }),
      h('ul', { class: 'en-list', 'data-rise': true }, row('nvidia-model', 2), row('meta-forecast', 2)),
      h('div', { class: 'btn-set', 'data-rise': true }, h('a', { class: 'pill', href: '#view/projects.finance', text: 'All finance projects' }))),
    h('div', { class: 'beat en-card en-card--left glass' },
      h('h3', { class: 'subhead', 'data-rise': true, text: 'Analytics: decisions from data' }),
      h('ul', { class: 'en-list', 'data-rise': true }, row('northgate', 1), row('sudbury', 1), row('oecd-tax', 1)),
      h('div', { class: 'btn-set', 'data-rise': true }, h('a', { class: 'pill', href: '#view/projects.analytics', text: 'All analytics projects' }))),
    h('div', { class: 'beat en-card en-card--left glass' },
      h('h3', { class: 'subhead', 'data-rise': true, text: 'AI: building the tools' }),
      h('ul', { class: 'en-list', 'data-rise': true }, row('sunflower-intelligence', 2), row('courtvision-ai', 1)),
      h('div', { class: 'btn-set', 'data-rise': true },
        sun && has(sun.links) ? h('a', { class: 'pill pill--gold', href: sun.links[0].url, target: '_blank', rel: 'noopener', text: 'Open Sunflower Intelligence' }) : null))
  ];
  const foot = h('div', { class: 'beat en-foot' }, h('a', { class: 'pill', href: '#view/projects', text: 'Search all projects' }));
  ui.append(head, scene, ...cards, foot);

  const lit = scene.querySelector('.e-flow--lit'), fit = scene.querySelector('.a-fit');
  let len = 0, fitLen = 0;
  function measure() { len = lit.getTotalLength(); lit.style.strokeDasharray = len; fitLen = fit.getTotalLength(); fit.style.strokeDasharray = fitLen; }
  measure();

  const A = 1.25, B = 3.55;
  let group = -1;
  function update(t) {
    const u = ease.clamp(span(t, at(A), at(B)));
    lit.style.strokeDashoffset = (len * (1 - u)).toFixed(1);
    stops.forEach((s) => s.a.classList.toggle('is-lit', u >= s.at - 0.02));
    const g = u < 0.46 ? 0 : u < 0.75 ? 1 : 2;
    if (g !== group) { group = g; scene.dataset.group = g; stops.forEach((s) => s.a.classList.toggle('is-now', s.group === g)); }
    // the line is fitted through the points while the analytics card is on stage
    fit.style.strokeDashoffset = (fitLen * (1 - ease.clamp(span(t, at(2.3), at(2.7))))).toFixed(1);
    const st = scene.style;
    st.setProperty('--rise', ease.clamp(span(t, at(1.0), at(1.7))).toFixed(3));
    // the objects stand in the field: they drift with the painting as the camera pans and arcs, the near ones most
    const sg = stage(), cam = sg && sg.state && sg.state.cam;
    if (cam && sg.state.shot && sg.state.shot.id === 'field') {
      const w = sg.size().W, drift = -(cam.x - 0.5) * w * cam.z * 0.34 - (cam.ox || 0) * 16;
      st.setProperty('--px-near', (drift * 1.12).toFixed(1) + 'px');
      st.setProperty('--px-mid', drift.toFixed(1) + 'px');
      st.setProperty('--px-far', (drift * 0.86).toFixed(1) + 'px');
    }
  }

  beat(head, 0.62, 1.42);
  beat(scene, 1.0, 3.72, { y: 0 });
  beat(cards[0], 1.42, 2.3);
  beat(cards[1], 2.3, 2.98);
  beat(cards[2], 2.98, 3.7);
  beat(foot, 1.5, 3.7, { y: 10 });
  return { update };
}
