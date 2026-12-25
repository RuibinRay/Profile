/*
 * Chapter 2 — Where My Story Begins, told as a travel journal.
 * The flying house: three painted postcards (Costa Rica, China, Boston) pegged on a line that hangs from
 * the balloons, then a note on where I grew up. The blossom tree: the three languages as prayer flags on a
 * string. Then the degree on a parchment scroll, what I make and what drives me. Every sentence is from
 * data/site.js → about, education and profile.languages; each postcard opens its country in the atlas.
 * The postcard paintings, the flags' scroll and the lanterns of chapter 3 were painted with Higgsfield.
 */
const CARDS = [
  { code: 'CRI', name: 'Costa Rica', line: 'Where I was born', art: 'costa-rica' },
  { code: 'CHN', name: 'China', line: 'Where my roots are', art: 'china' },
  { code: 'USA', name: 'Boston', line: 'Where I’m building my future', art: 'boston' }
];

export function build({ ui, SITE, RJY, h, beat }) {
  const a = SITE.about, p = SITE.profile, ch = a.chapters || [];
  const pig = (name) => ((RJY.PIGMENTS || {})[name] || ['#f6c443'])[0];

  /* A — the opening: three cultures, three postcards on a line */
  const open = h('div', { class: 'beat about-open scrim' },
    h('p', { class: 'headline', 'aria-hidden': 'true', 'data-rise': true, text: 'Where my story begins' }),
    h('p', { class: 'statement', 'data-rise': true, text: a.tagline }),
    h('p', { class: 'lede', 'data-rise': true, text: a.intro[0] }));
  const line = RJY.s('svg', { class: 'postline__cord', viewBox: '0 0 600 60', preserveAspectRatio: 'none', 'aria-hidden': 'true' });
  line.appendChild(RJY.s('path', { d: 'M0 6 C150 52, 450 52, 600 2' }));
  const cards = CARDS.map((c, i) => {
    return h('a', { class: 'postcard', href: '#world/' + c.code, style: '--i:' + i, 'data-rise': true,
      'aria-label': c.name + ': ' + c.line + '. Open its photographs.' },
      h('i', { class: 'postcard__pin', 'aria-hidden': 'true' }),
      h('span', { class: 'postcard__art' },
        h('img', { src: 'assets/img/story/' + c.art + '-640.webp', srcset: 'assets/img/story/' + c.art + '-640.webp 640w, assets/img/story/' + c.art + '-1200.webp 1200w',
          sizes: '(max-width: 860px) 30vw, 220px', alt: '', loading: 'lazy', decoding: 'async', width: 640, height: 425 })),
      h('span', { class: 'postcard__stamp', 'aria-hidden': 'true' }, h('img', { src: RJY.flagSrc(c.code), alt: '', width: 30, height: 22 })),
      h('span', { class: 'postcard__text' }, h('b', { text: c.name }), h('small', { text: c.line })));
  });
  const windows = h('div', { class: 'beat postline' }, line, h('div', { class: 'postline__cards' }, cards));
  if (RJY.draft) open.appendChild(h('p', { class: 'ph', text: 'The three postcards are paintings of each place; each opens its photographs.' }));

  /* B — where I'm from: a note in the journal */
  const first = ch[0] || { text: [] };
  const roots = h('div', { class: 'beat about-roots' },
    h('blockquote', { class: 'saying' },
      h('p', { class: 'saying__big', 'data-rise': true, text: first.text[0] }),
      first.text[2] ? h('p', { class: 'saying__small', 'data-rise': true, text: first.text[2] }) : null));

  /* C — three languages, as prayer flags strung across the blossom tree */
  const second = ch[1] || { title: '', text: [] };
  const flagColours = ['#f6c443', '#ef8a2b', '#55c79a'];
  const string = RJY.s('svg', { class: 'bunting__cord', viewBox: '0 0 600 50', preserveAspectRatio: 'none', 'aria-hidden': 'true' });
  string.appendChild(RJY.s('path', { d: 'M0 4 C180 46, 420 46, 600 4' }));
  const tongues = h('div', { class: 'beat about-tongues' },
    h('div', { class: 'tongues__head scrim' },
      h('h3', { class: 'subhead', 'data-rise': true, text: second.title }),
      h('p', { class: 'lede', 'data-rise': true, text: second.text[0] })),
    h('div', { class: 'bunting' }, string,
      h('ul', { class: 'bunting__flags', 'aria-label': 'Languages' }, (p.languages || []).map((l, i) =>
        h('li', { class: 'pflag', 'data-rise': true, style: '--pc:' + flagColours[i % 3] + ';--i:' + i },
          l.native && l.native !== l.name ? h('i', { lang: l.native === '中文' ? 'zh' : 'es', text: l.native }) : h('i', { text: l.name }),
          h('b', { text: l.name }),
          h('span', { text: [l.level, l.note].filter(RJY.has).join(' · ') }))))));

  /* D — the degree on a scroll, then what I make and what drives me */
  const third = ch[2] || { list: [] };
  const edu = SITE.education || [];
  const degree = edu[0];
  const school = h('div', { class: 'beat about-school' },
    degree ? h('div', { class: 'diploma', 'data-rise': true },
      h('small', { class: 'diploma__kicker', text: 'Currently studying' }),
      h('b', { class: 'diploma__degree', text: degree.degree }),
      h('span', { class: 'diploma__school', text: degree.school + ', ' + degree.place }),
      h('span', { class: 'diploma__when', text: [degree.when].concat(degree.notes || []).join(' · ') })) : null,
    h('div', { class: 'school-card scrim' },
      edu.slice(1).map((e) => h('p', { class: 'school', 'data-rise': true },
        h('b', { text: e.degree }), h('span', { text: [e.school + ', ' + e.place, e.when].concat(e.notes || []).join(' · ') }))),
      // what I make, in order: AI creations first, then websites, then games
      h('ol', { class: 'makes', 'aria-label': 'What I make, ranked', 'data-rise': true }, (a.makes || []).map((m, i) =>
        h('li', null, h('a', { href: m.href }, h('i', { 'aria-hidden': 'true', text: String(i + 1) }), h('b', { text: m.title }), h('span', { text: m.note }))))),
      h('ul', { class: 'dabs', 'aria-label': 'What drives me', 'data-rise': true }, (third.list || []).map((it) =>
        h('li', { style: '--dc:' + pig(it.pigment), title: it.text, text: it.title }))),
      h('ul', { class: 'dabs dabs--quiet', 'aria-label': 'Off the clock', 'data-rise': true }, (a.offTheClock || []).map((x) => h('li', { text: x }))),
      h('div', { class: 'btn-set', 'data-rise': true },
        h('a', { class: 'pill pill--gold', href: '#view/story', text: 'Read the full story' }),
        SITE.links.resume ? h('a', { class: 'pill', href: SITE.links.resume, download: '', text: 'Download my résumé' }) : null)));

  [open, windows, roots, tongues, school].forEach((el) => ui.appendChild(el));
  beat(open, 0.72, 1.62);
  beat(windows, 0.86, 1.62);
  beat(roots, 1.58, 2.16);
  beat(tongues, 2.5, 3.64);
  beat(school, 3.58, 4.36);
  return {};
}
