/*
 * data/work.js — "My Constellations": projects and case studies.
 *
 * Each project is a star; projects with the same `constellation` are drawn together.
 * Case-study fields (leave '' or [] where you have nothing documented — they stay hidden):
 *   context     the problem or opportunity
 *   objective   what the work set out to do
 *   role        your role / contribution
 *   approach    list: methods and steps
 *   tools       list: tools and technologies you actually used
 *   insights    list: what you found
 *   results     list: documented outcomes and deliverables (no invented numbers)
 *   images      list of { src, w, h, alt, caption } — WebP in assets/media/work/<project>/ (tools/prepare_media.py)
 *   links       list of { label, url } — live demo, repository, deck, write-up
 *   background  list of { text, sources: [{ label, url }] } — context researched from public sources
 *               (the market, the company, the method). Shown under "Background", always with its sources;
 *               never use it for claims about your own results.
 *   documents   list of { title, kind, url?, note?, preview?, size? } — related documents. With a url the row offers
 *               Download; with a preview (a web page, PDF or image, e.g. assets/docs/<project>/report-preview.html)
 *               it also offers Preview, which opens over the page. Without a url it becomes an "Ask for it" email
 *               to you, for work you share on request.
 *   related     connected stars: 'w:<project>', 'j:<journey entry>', 'c:<country code>', 's:<skill>'
 * `short` = label drawn next to the star;  `star` = its position in the constellation drawing (0–1 each way);
 * `magnitude` = brightness (0.6–1).
 *
 * Featured projects (the websites) carry a few more fields:
 *   featured    true — shown in "Featured projects" at the top of the section and on the homepage
 *   status      'live', 'in-progress' (an "In progress" badge, no live link until it is ready) or
 *               'coming-soon' (a "Coming soon" badge: announced, nothing to show yet)
 *   tagline     one line under the title on the card
 *   tags        other constellations the work belongs to as well, e.g. ['finance', 'analytics']
 *   cover       { src, w, h } — a screenshot of the site (assets/media/work/), used on the card and the case study
 *   glyph       how its star behaves when pointed at: 'sun' (rays), 'ripple' (rings), 'orbit' (a small moon),
 *               'flow' (two electrolyte loops), 'shot' (a ball's arc into a hoop), 'goal' (a curling shot
 *               into a goal), 'agents' (three small lights circling together)
 *   alsoIn      list of { constellation, star } — also draw the project in another constellation, at that
 *               position, and list it there too (it keeps one case study and one number)
 */
window.SITE = window.SITE || {};

SITE.constellations = [
  { id: 'storage', name: 'Long-duration storage', note: 'Overseas business development for a vanadium flow-battery company, summer 2026', hue: 'gold' },
  { id: 'finance', name: 'Finance', note: 'Valuation, accounting and risk', hue: 'ember' },
  { id: 'analytics', name: 'Analytics & AI', note: 'Data, machine learning and automation', hue: 'foam' },
  { id: 'strategy', name: 'Strategy & consulting', note: 'Markets, customers and operations', hue: 'periwinkle' },
  { id: 'digital', name: 'Digital Creations', note: 'Websites and interactive worlds I build myself', hue: 'teal' }
];

SITE.work = [
  // ── Digital Creations (websites) ──────────────────────────────────────────────────────────────
  {
    id: 'ray32', short: 'RAY[32]', constellation: 'digital', star: [0.94, 0.08], magnitude: 1,
    featured: true, status: 'live', glyph: 'sun',
    title: 'RAY[32] — Thirty-two Things AI Can Do with a Website',
    tagline: 'One white ray goes into the A of RAY and thirty-two rooms come out: a slime, a town in a box, a black hole, a neural network, a cat. Every one has Ray in its name',
    when: 'Dec 2026', org: 'Personal project',
    cover: { src: 'assets/media/work/ray32/hero.webp', w: 2048, h: 1280 },
    context: 'Thirty-two rooms on one site, each a different answer to one question: what can AI do with a website? Every room is a real word with R-A-Y inside it (X-RAY, FORAY, TRAY … HOORAY), and the room does what its word says. They are counted like an array, 0 to 31, and stand in the order of the spectrum, because the A in RAY is a prism.',
    objective: 'Show the range of what one person can build for the web with AI, by making thirty-two finished pieces that share a name, a frame and one idea instead of a list of demos.',
    role: 'Set the idea and the brief, including ten of the rooms (the ninja, the flight, web design, the town in a box, product design, slime, coding, app design, liquid and the snow globe). Claude suggested the other twenty-two, and the site was built with it.',
    approach: [
      'The homepage is the walk through the light: into the prism, then through 32 coloured halls with a film of each room on the wall, down to the whole list',
      'The rooms are drawn live: three.js where there are models, and WebGL2, Canvas 2D, SVG and WebAudio for everything else. Every sound is worked out while you listen',
      'TRAY is a town in a box where every shop is one of my websites; FLOAT32ARRAY is a real neural network shown in full on the page; COSMIC RAY is a black hole that bends the light behind it',
      'What had to be made beforehand comes from scripts: Blender lights the halls, the town and the snow globe, and Higgsfield made the 20 pictures and 8 films behind X-RAY and FORAY',
      'Every room has a “How it works” note, a sound switch, a Reduce motion switch that is remembered, and an autopilot that plays the room until somebody touches it',
      'The project’s own scripts open the rooms on desktop and phone sizes and report errors, frame rate, contrast and text that is covered or too small'
    ],
    tools: ['HTML & CSS', 'JavaScript (ES modules)', 'three.js', 'WebGL2 (GLSL)', 'Canvas 2D', 'WebAudio', 'SVG', 'Blender', 'Node.js', 'Higgsfield (GPT Image, Kling)', 'Claude'],
    insights: [],
    results: ['Live: 32 rooms, the walk through the prism that connects them, and a trailer in wide and upright versions'],
    images: [],
    links: [
      { label: 'Walk in', url: 'https://ruibinray.github.io/Ray32/' },
      { label: 'View the code', url: 'https://github.com/RuibinRay/Ray32' }
    ],
    related: ['s:web', 's:ai']
  },
  {
    id: 'sunflower-intelligence', short: 'Sunflower Intelligence', constellation: 'digital', star: [0.22, 0.42], magnitude: 1,
    featured: true, status: 'live', glyph: 'sun', tags: ['finance', 'analytics'],
    title: 'Sunflower Intelligence',
    tagline: 'Finance, analytics and marketing tools inside a living sunflower painting',
    when: 'Oct 2026', org: 'Personal project',
    cover: { src: 'assets/media/work/sunflower-intelligence/home.webp', w: 2048, h: 1280 },
    context: 'A website of working finance, business analytics and marketing tools, set inside an animated sunflower painting after Van Gogh. The homepage is the painting: six flowers open six rooms, and every tool runs in the visitor’s browser, so uploaded data never leaves their device.',
    objective: 'Put working finance, business analytics and marketing tools in one place, for anyone to use, and give people a place to learn them.',
    role: 'Designed and built the whole site: the WebGL painting, the tools, the course platform and the content.',
    approach: [
      'Finance: cost of capital (CAPM, WACC) feeding a DCF with sensitivity tables; NPV, IRR, MIRR, payback and capital rationing for up to three projects; stock analysis with CAPM beta, Sharpe, drawdown and the efficient frontier; Value at Risk and Expected Shortfall three ways with Kupiec and Christoffersen backtests; bonds and Black–Scholes–Merton options with Greeks',
      'Business analytics: a data-quality audit, descriptive statistics, correlations and OLS with diagnostics; logistic regression, decision trees, k-nearest neighbours and random forests compared by 5-fold cross-validation; k-means, Ward clustering and PCA; Holt-Winters forecasting checked on a held-back season',
      'Marketing: survey-based market segmentation and RFM customer value; a world map of market attractiveness built on World Bank data; price elasticity and the profit-maximising price; unit economics and A/B tests with a sample-size planner',
      'Learn: a free course platform in three schools (finance and accounting, business analytics, marketing), with three complete courses of 32 lessons, labs, a glossary, a formula library and spaced review; an adaptive skills check places visitors and tracks mastery with Bayesian knowledge tracing',
      'How I build the models: the six-stage model life cycle, and an overfitting lab that shows why data is held back',
      'The painting: one WebGL shader moves the paint along its own brushstrokes and walks a raking light across the impasto; each flower is a doorway that dives into its room. Slower devices step down to a lighter shader or a still painting; reduced motion gets a calm version'
    ],
    tools: ['JavaScript (ES modules)', 'WebGL (GLSL)', 'HTML & CSS', 'SVG charts', 'Web Workers', 'GitHub Pages', 'Python & Node.js (asset and content pipelines)', 'SciPy & statsmodels (tests)'],
    insights: [],
    results: [
      'Six rooms: Finance, Business analytics, Marketing, How I build the models, Contact and Learn',
      'Every result updates as you type, and nothing a visitor pastes or uploads leaves their browser',
      'A course platform with 3 complete courses, 32 lessons, 340 glossary terms and 121 formulas; 30 more courses planned',
      'Statistics checked against SciPy and statsmodels'
    ],
    images: [
      { src: 'assets/media/work/sunflower-intelligence/finance.webp', w: 2048, h: 1280, alt: 'The Finance room: five pages from valuation to bonds and options', caption: 'The Finance room: valuation, investment decisions, stock analysis, risk management, bonds and options' },
      { src: 'assets/media/work/sunflower-intelligence/analytics.webp', w: 2048, h: 1280, alt: 'The Business analytics room: explore, supervised and unsupervised learning, forecasting', caption: 'Business analytics: explore a table, compare four machine-learning models, cluster, forecast' },
      { src: 'assets/media/work/sunflower-intelligence/marketing.webp', w: 2048, h: 1280, alt: 'The Marketing room: segmentation, market map, pricing, growth and experiments', caption: 'Marketing: segmentation, a world market map, pricing, growth and experiments' },
      { src: 'assets/media/work/sunflower-intelligence/learn.webp', w: 2048, h: 1280, alt: 'The Learn room: three schools of free courses', caption: 'Learn: free courses in three schools, with labs, a glossary and spaced review' }
    ],
    links: [
      { label: 'Open the site', url: 'https://ruibinray.github.io/sunflower-intelligence/' },
      { label: 'View the code', url: 'https://github.com/RuibinRay/sunflower-intelligence' }
    ],
    related: ['s:finance', 's:analytics', 's:data-science', 's:marketing', 's:ai', 'w:ml-cases', 'w:oecd-tax']
  },
  {
    id: 'pura-vida', short: 'Pura Vida', constellation: 'digital', star: [0.54, 0.72], magnitude: 0.9,
    featured: true, status: 'live', glyph: 'ripple', tags: ['analytics'],
    title: 'Costa Rica — Pura Vida: The Living Country',
    tagline: 'A field journal of Costa Rica in three languages: a painted walk, a 3D map and a wildlife trail',
    when: 'Oct 2026', org: 'Personal project',
    cover: { src: 'assets/media/work/pura-vida/home.webp', w: 2048, h: 1280 },
    context: 'An interactive field journal of Costa Rica, the country I come from, in English, Spanish and Simplified Chinese: its wildlife, plants, seven provinces, history, food and culture. It is a static site that runs in the browser, with no backend, no accounts and no trackers.',
    objective: 'Make one place where anyone can walk through Costa Rica province by province and learn what lives there, with every fact traced back to a source.',
    role: 'Designed and built the whole site: the research and writing, the illustrated plates, the asset pipelines, the 3D map and the code.',
    approach: [
      'The walk: the homepage is a walk of 13 stops through all seven provinces, each an illustrated plate with animals moving in short loops',
      'Explore: a 3D relief model of the country with search, filters, wildlife and food layers, a guided tour of 15 stops, and 113 places, each with its own drawn postcard',
      'The wildlife trail: nine habitats from the lowland canopy to the sea, with 31 animal stickers placed where their sources say they live; tap one for its scientific name, Red List status and sources',
      'Research first: every chapter is generated from sourced research files, and claims that could not be checked are kept apart rather than published',
      'Built for every device: full, lite, still and text-only versions, chosen to fit the device, and a diagnostics panel that shows which one a visitor got and why',
      'Three languages throughout: English, Spanish and Simplified Chinese'
    ],
    tools: ['TypeScript', 'React', 'Vite', 'React Three Fiber & Three.js', 'Vitest', 'axe-core', 'Python (Pillow, OpenCV, U²-Net) asset pipelines', 'Natural Earth map data', 'GitHub Actions & Pages'],
    insights: [],
    results: [
      'Live in three languages',
      '32 species, 113 places and 548 cited sources in the content',
      '66 automated tests in 6 files, all passing; an accessibility sweep with axe found no violations across the site',
      'No backend, no accounts and no trackers'
    ],
    images: [
      { src: 'assets/media/work/pura-vida/monteverde.webp', w: 2048, h: 1280, alt: 'A resplendent quetzal and a hummingbird in the Monteverde cloud forest, with the stop’s text panel', caption: 'A stop on the walk: Monteverde Cloud Forest Reserve, in Puntarenas' },
      { src: 'assets/media/work/pura-vida/irazu.webp', w: 2048, h: 1280, alt: 'The crater lake of Irazú volcano behind birds and orchids', caption: 'Irazú Volcano National Park, Cartago, with a “what if it erupted?” scenario' },
      { src: 'assets/media/work/pura-vida/guanacaste.webp', w: 2048, h: 1280, alt: 'A white-tailed deer and an oxcart in Guanacaste’s dry forest at sunset', caption: 'Guanacaste’s dry forest and savanna' },
      { src: 'assets/media/work/pura-vida/flavors.webp', w: 2048, h: 1280, alt: 'Five Costa Rican dishes drawn on a wooden table', caption: 'The flavors of Costa Rica: five dishes from the everyday table' },
      { src: 'assets/media/work/pura-vida/map.webp', w: 2048, h: 1280, alt: 'A 3D relief map of Costa Rica coloured by province, with filters and place markers', caption: 'Explore: the 3D relief map, its filters and the guided tour' },
      { src: 'assets/media/work/pura-vida/wildlife.webp', w: 2048, h: 1280, alt: 'The wildlife trail: a volcano above the rainforest canopy at sunrise', caption: 'The wildlife trail begins in the lowland canopy' }
    ],
    links: [
      { label: 'Open the site', url: 'https://ruibinray.github.io/Pura-Vida/' },
      { label: 'View the code', url: 'https://github.com/RuibinRay/pura-vida' }
    ],
    documents: [
      { title: 'Research sources', kind: 'Sources', url: 'https://github.com/RuibinRay/pura-vida/blob/main/docs/RESEARCH_SOURCES.md', note: 'Every source behind the content' },
      { title: 'Feature progress', kind: 'Log', url: 'https://github.com/RuibinRay/pura-vida/blob/main/docs/FEATURE_PROGRESS.md', note: 'What is built, and how' },
      { title: 'Test results', kind: 'Report', url: 'https://github.com/RuibinRay/pura-vida/blob/main/docs/TEST_RESULTS.md', note: 'Automated tests and accessibility checks' },
      { title: 'Design system', kind: 'Design', url: 'https://github.com/RuibinRay/pura-vida/blob/main/docs/DESIGN_SYSTEM.md', note: 'Type, colour and layout rules' },
      { title: 'Art style', kind: 'Design', url: 'https://github.com/RuibinRay/pura-vida/blob/main/docs/ART_STYLE.md', note: 'How the plates and postcards are drawn' }
    ],
    related: ['c:CRI', 's:ai', 's:data-science', 's:communication', 'w:sunflower-intelligence']
  },
  {
    id: 'vrfb-info', short: 'VRFB explained', constellation: 'digital', star: [0.16, 0.84], magnitude: 0.9,
    alsoIn: [{ constellation: 'storage', star: [0.08, 0.18] }],
    featured: true, status: 'live', glyph: 'flow', tags: ['storage'],
    title: 'VRFB — The Science of Flow Energy',
    tagline: 'A scroll-driven 3D documentary on vanadium flow batteries, with calculators and cited sources',
    when: 'Nov 2026', org: 'Personal project',
    cover: { src: 'assets/media/work/vrfb-info/hero.webp', w: 2048, h: 1280 },
    context: 'An educational website about vanadium redox flow batteries (VRFB), the technology I worked with at HJAT, in English, Spanish and Simplified Chinese. The homepage is a 3D documentary driven by scrolling: it zooms into a VRFB system, takes the stack apart layer by layer, dives into the electrode to show the chemistry, follows the electrolyte through the cell, rebuilds the stack, charges the tanks, and ends with the system between a solar farm and the grid.',
    objective: 'Explain how a flow battery works, what it costs and where it is used, from beginner level to the equations, with every number tied to a cited source.',
    role: 'Designed and built the whole site: the 3D models and scroll journey, the five pages, the calculators and the translations.',
    approach: [
      'The journey: ten chapters on one scroll-scrubbed timeline, so scrolling back replays everything in reverse; every component of the stack can be selected for its specification',
      'Five pillar pages — chemistry, anatomy, engineering, economics and applications — each with a beginner and an advanced level',
      'Four interactive tools: an open-circuit voltage explorer (Nernst equation), a stack, tank and pump sizing calculator, a VRFB vs. lithium-ion levelized cost of storage (LCOS) calculator, and a 24-hour solar-plus-storage dispatch simulator',
      'Sourcing: 18 references, from the original 1986 all-vanadium cell paper to U.S. Department of Energy and Lazard cost assessments; cost inputs are shown as editable assumptions, not quotes',
      'Three languages: the homepage translates in the browser, and the pillar pages are generated as static pages in each language from one template'
    ],
    tools: ['JavaScript (ES modules)', 'Three.js', 'GSAP ScrollTrigger', 'HTML & CSS', 'Python (page generator)', 'GitHub Pages'],
    insights: [],
    results: [
      'Live in English, Spanish and Simplified Chinese',
      'A 10-chapter 3D journey, 5 in-depth pages and 4 calculators',
      '18 cited references; no build step, no backend and no trackers'
    ],
    background: [
      { text: 'The all-vanadium redox flow cell was first reported in 1986 by Maria Skyllas-Kazacos and colleagues at the University of New South Wales. Because both sides use the same element, vanadium that crosses the membrane costs capacity that can be recovered by rebalancing, instead of permanently contaminating the other side.',
        sources: [
          { label: 'Journal of The Electrochemical Society, 1986', url: 'https://doi.org/10.1149/1.2108706' },
          { label: 'Skyllas-Kazacos et al., 2011 review', url: 'https://doi.org/10.1149/1.3599565' }
        ] },
      { text: 'Because energy sits in the tanks and power in the stacks, the two can be sized separately; flow batteries offer long cycle and calendar life but are less commercially mature than lithium-ion.',
        sources: [{ label: 'PNNL, Energy Storage Cost and Performance', url: 'https://www.pnnl.gov/projects/esgc-cost-performance/vanadium-redox-flow-battery' }] }
    ],
    images: [
      { src: 'assets/media/work/vrfb-info/explode.webp', w: 2048, h: 1280, alt: 'The cell stack pulled apart in 3D: end plate, felt electrodes, membranes and bipolar plates side by side, with the chapter text “Eleven layers, one cell.”', caption: 'The stack taken apart: eleven layers make one cell' },
      { src: 'assets/media/work/vrfb-info/micro.webp', w: 2048, h: 1280, alt: 'A microscopic cross-section of the cell: carbon fibres, vanadium ions and protons crossing the membrane', caption: 'Inside the electrode: four oxidation states of one metal' },
      { src: 'assets/media/work/vrfb-info/system.webp', w: 2048, h: 1280, alt: 'The two electrolyte tanks changing colour as the battery charges, violet on one side and yellow on the other', caption: 'Charging: the electrolyte changes colour in each tank' },
      { src: 'assets/media/work/vrfb-info/grid.webp', w: 2048, h: 1280, alt: 'The VRFB system set between a solar farm and the grid', caption: 'From the solar farm to the grid' },
      { src: 'assets/media/work/vrfb-info/chemistry.webp', w: 2048, h: 1280, alt: 'The open-circuit voltage explorer: sliders for state of charge, temperature and acid concentration, and a voltage curve', caption: 'Chemistry: the open-circuit voltage explorer' },
      { src: 'assets/media/work/vrfb-info/dispatch.webp', w: 2048, h: 1280, alt: 'The 24-hour dispatch simulator: solar output, load and battery charge and discharge over a day', caption: 'Applications: a 24-hour solar-plus-storage dispatch simulator' }
    ],
    links: [
      { label: 'Open the site', url: 'https://ruibinray.github.io/VRFB-Info/' },
      { label: 'View the code', url: 'https://github.com/RuibinRay/VRFB-Info' }
    ],
    documents: [
      { title: 'Sources & citations', kind: 'Sources', url: 'https://ruibinray.github.io/VRFB-Info/pillars/references.html', note: 'All 18 references, with notes on specific numbers' },
      { title: 'Economics: VRFB vs. lithium-ion LCOS', kind: 'Calculator', url: 'https://ruibinray.github.io/VRFB-Info/pillars/economics.html', note: 'Cost structure, the vanadium question and the calculator' },
      { title: 'VRFB and LCOS study guide (24 pages, bilingual)', kind: 'Guide', note: 'Written at HJAT — I can share it where the company allows' }
    ],
    related: ['j:hjat', 'c:CHN', 's:intl-bd', 's:communication', 'w:lifecycle', 'w:market-maps', 'w:study-guides', 'w:pura-vida']
  },
  {
    id: 'courtvision-ai', short: 'CourtVision AI', constellation: 'digital', star: [0.46, 0.13], magnitude: 0.95,
    alsoIn: [{ constellation: 'analytics', star: [0.46, 0.12] }],
    featured: true, status: 'live', glyph: 'shot', tags: ['analytics'],
    title: 'CourtVision AI — Beyond the Box Score',
    tagline: 'An NBA analytics lab: team and player dashboards, real shot charts and validated machine-learning forecasts',
    when: 'Nov 2026', org: 'Personal project',
    cover: { src: 'assets/media/work/courtvision-ai/hero.webp', w: 2048, h: 1280 },
    context: 'An interactive NBA analytics laboratory, built as a business analytics and data-science portfolio project: dashboards for all 30 teams, player profiles with real shot coordinates, a live game centre, a prediction lab, a data-science lab, league history since 1996-97 and an analytics academy. The homepage is a scroll-driven 3D arena where two players face off and their real shots drop onto the floor. Not affiliated with the NBA and not a betting product: forecasts are statistical estimates.',
    objective: 'Go beyond the box score: show what drives NBA results with real data, and make every number traceable. Raw statistics, calculated metrics and model outputs are labelled as such, and anything the site cannot measure is marked unavailable rather than estimated.',
    role: 'Designed and built the whole site: the data pipeline, the models and their validation, the dashboards, the 3D homepage and the lessons.',
    approach: [
      'Data: a Python pipeline pulls team, player, game, lineup and shot data from NBA Stats (through the open-source nba_api client), validates it and writes a dated snapshot that the site runs on; live scores come straight from ESPN’s public scoreboard, refreshed every 30 seconds during games and never mixed up with cached data',
      'Prediction Lab: six models — Elo, logistic regression, ridge and lasso margin models, random forest and gradient boosting — and an ensemble weighted by each model’s past out-of-sample performance; a what-if simulator, Monte Carlo, sensitivity analysis and feature importance',
      'Validation: walk-forward by season, so each season from 2019-20 on is predicted only by models trained on earlier seasons; log loss, Brier score, accuracy and calibration, all compared with simply picking the home team; automated tests guard against data leakage',
      'Team and player analytics: a dashboard for every team (season, recent form, home and away, playoffs, rolling efficiency, five-man lineups, evidence-based strengths and weaknesses), player profiles with rolling trends and consistency, and D3 shot charts compared zone by zone with the league',
      'Data Science Lab: ten modules, from shooting efficiency, possessions and the Four Factors to a ridge plus-minus demonstration, Kalman-filter player development, team similarity by PCA and player archetypes by k-means, with CSV export',
      'Learn: an analytics academy with a 95-term dictionary, a full lesson for every statistic (formula, worked example, live calculator, real NBA example, exercise) and a five-level learning path with quizzes',
      'The homepage: one scroll-driven camera move through a procedural Three.js arena, ending in an aerial view where every shot zone is tinted by the shooter’s field-goal percentage against the league'
    ],
    tools: ['JavaScript (ES modules)', 'Three.js', 'GSAP ScrollTrigger', 'Apache ECharts', 'D3', 'Python', 'pandas', 'scikit-learn', 'XGBoost', 'nba_api', 'FastAPI (optional backend)', 'pytest', 'GitHub Actions', 'GitHub Pages'],
    insights: [],
    results: [
      'Live: 30 team dashboards, player profiles, a live game centre, the Prediction Lab, the Data Science Lab, league history and the academy',
      'Tested walk-forward on 8,386 games from 2019-20 to 2026-27, the models call about 65% of games correctly, against 55% for always picking the home team (the site’s model page, November 2026 data)',
      'Every model’s accuracy, calibration and limitations are published on the site'
    ],
    background: [
      { text: 'Dean Oliver identified four factors behind winning basketball — shooting, turnovers, rebounding and free throws — and gave them approximate weights of 40%, 25%, 20% and 15%.',
        sources: [{ label: 'Basketball Reference, Four Factors', url: 'https://www.basketball-reference.com/about/factors.html' }] },
      { text: 'Elo ratings, first built for chess, were adapted to the NBA by FiveThirtyEight: ratings move after every game in proportion to the surprise and the margin, home court is worth a fixed number of rating points, and teams carry part of their rating into the next season.',
        sources: [{ label: 'FiveThirtyEight, How We Calculate NBA Elo Ratings', url: 'https://fivethirtyeight.com/features/how-we-calculate-nba-elo-ratings/' }] }
    ],
    images: [
      { src: 'assets/media/work/courtvision-ai/floor.webp', w: 2048, h: 1280, alt: 'An aerial view of the 3D court: two players’ real shots marked on each half, each zone tinted by field-goal percentage against the league, with the text “The floor becomes the chart”', caption: 'The homepage ends above the court: real shots, every zone measured against the league' },
      { src: 'assets/media/work/courtvision-ai/forecast.webp', w: 2048, h: 1280, alt: 'A pre-game forecast: win probability for each team on a gauge, projected margin and score, uncertainty and model agreement, and each model’s probability side by side', caption: 'The Prediction Lab: six models, their agreement and the forecast’s uncertainty' },
      { src: 'assets/media/work/courtvision-ai/shots.webp', w: 2048, h: 1280, alt: 'An interactive shot chart: every attempt plotted on a half court, with filters and a zone table comparing field-goal percentage with the league', caption: 'Player profiles: real shot coordinates, filtered and compared with the league zone by zone' },
      { src: 'assets/media/work/courtvision-ai/models.webp', w: 2048, h: 1280, alt: 'The model documentation page: test games, test period and accuracy, and a table of each model’s log loss, Brier score and accuracy', caption: 'How the forecasts work: walk-forward results for every model against the home-team baseline' },
      { src: 'assets/media/work/courtvision-ai/datalab.webp', w: 2048, h: 1280, alt: 'The Data Science Lab: ten modules and a shooting-efficiency calculator with its formulas', caption: 'The Data Science Lab: ten modules, from shooting efficiency to player archetypes' },
      { src: 'assets/media/work/courtvision-ai/learn.webp', w: 2048, h: 1280, alt: 'The academy’s home page, “From the box score to machine learning, one lesson at a time”, with a live true-shooting calculator', caption: 'Understand the Data: a lesson and a live calculator for every statistic' }
    ],
    links: [
      { label: 'Open the site', url: 'https://ruibinray.github.io/Courtvision-AI/' },
      { label: 'View the code', url: 'https://github.com/RuibinRay/Courtvision-AI' }
    ],
    documents: [
      { title: 'How the forecasts work', kind: 'Models', url: 'https://ruibinray.github.io/Courtvision-AI/#/models', note: 'Data, leakage controls, each model, walk-forward accuracy and limitations' },
      { title: 'Model documentation', kind: 'Docs', url: 'https://github.com/RuibinRay/Courtvision-AI/blob/main/docs/MODELS.md', note: 'Features, training and validation in detail' },
      { title: 'Data sources and pipeline', kind: 'Docs', url: 'https://github.com/RuibinRay/Courtvision-AI/blob/main/docs/DATA.md', note: 'Where every number comes from' },
      { title: 'Academy coverage report', kind: 'Report', url: 'https://github.com/RuibinRay/Courtvision-AI/blob/main/docs/ACADEMY_COVERAGE.md', note: 'Every statistic and its lesson' }
    ],
    related: ['s:analytics', 's:data-science', 's:ai', 'w:ml-cases', 'w:sunflower-intelligence']
  },
  {
    id: 'goalvision-ai', short: 'Goalvision AI', constellation: 'digital', star: [0.70, 0.52], magnitude: 0.95,
    alsoIn: [{ constellation: 'analytics', star: [0.26, 0.80] }],
    featured: true, status: 'live', glyph: 'goal', tags: ['analytics'],
    title: 'Goalvision AI — Beyond the Final Whistle',
    tagline: 'A football intelligence platform: 96 club dashboards across five leagues, a tactics lab on real event data and six backtested prediction models',
    when: 'Nov 2026', org: 'Personal project',
    cover: { src: 'assets/media/work/goalvision-ai/hero.webp', w: 2048, h: 1280 },
    context: 'An interactive football intelligence platform, built as an independent educational and data-science portfolio project: dashboards for 96 clubs in five leagues, a live match centre, a tactics lab built on real event data, a database of 1,500 player-tournaments, a prediction lab, a 25-lesson analytics course and a football time machine. The homepage is a scroll-driven 3D stadium where two players face off under the floodlights. Not affiliated with FIFA, UEFA, any league or any club, and not betting advice: forecasts are statistical estimates.',
    objective: 'Go beyond the final whistle: show what the numbers say about how football is played and won, and keep every figure honest. Nothing is presented as live unless a live source answers, and anything a source does not provide is shown as “Not available” instead of being estimated.',
    role: 'Designed and built the whole site: the data pipeline, the models and their validation, the dashboards, the 3D homepage and the lessons.',
    approach: [
      'Data: Python scripts build the site’s data from openfootball (league fixtures and results since 2010/11, every World Cup since 1930, the Champions League) and StatsBomb Open Data (event data for World Cup 2022, Euro 2024 and Copa América 2024); a registry gives each club one id, so a result or a crest cannot be attached to the wrong club',
      'Demo and live: the static site runs on a dated snapshot and says so; a Cloudflare Worker keeps the provider key, caches, rate-limits and validates, and brings in the current season from football-data.org; the site reports “live” only once that backend answers',
      'Prediction Lab: Poisson, Dixon-Coles, Elo with an ordered logit, multinomial logistic regression, gradient-boosted trees and an ensemble; a score-probability matrix, Monte Carlo, feature contributions and a what-if simulator',
      'Validation: matches are replayed in date order with every rating and feature read before kick-off; each season is forecast only by models fitted on earlier seasons, and the settings were chosen on seasons before the reported window',
      'Tactics Lab: nine pitch layers per match from real event data (passing network, team shape, shots, heat maps, pressing, ball progression, attacking zones) and a draggable formation board with shareable links',
      'Clubs and players: for each club a season line, percentile radar, rolling form, home against away, 17 seasons of history and Elo; for players, totals or per 90, a position-aware radar against peers, shot maps, match logs and similar players',
      'Data Lab and Learn: build-your-own charts with CSV export, a similarity engine (k-means and PCA) and transparent Elo rankings; 25 lessons, each with a plain explanation, the formula, a worked example, an interactive tool, its limits and a quiz',
      'The homepage: five scroll chapters through a procedural Three.js stadium, from the floodlights to an aerial view with real passing networks, ending where the pitch becomes a map of 13 competitions'
    ],
    tools: ['JavaScript (ES modules)', 'Three.js', 'GSAP ScrollTrigger', 'Apache ECharts', 'SVG', 'Python', 'Node.js', 'Cloudflare Workers', 'GitHub Pages'],
    insights: [],
    results: [
      'Live: 96 club dashboards across five leagues, a match centre, the Prediction Lab, the Tactics Lab, the Data Lab, a player database, 25 lessons and a season-by-season time machine',
      'Tested walk-forward on 18,166 matches from 2016/17 to 2026/27 in five leagues, the ensemble picks the right result (home win, draw or away win) in 53.0% of matches with a log loss of 0.982, against 44.1% and 1.071 for the historical outcome rates (the project’s README, November 2026)',
      'Every model’s validation is published on the site, with calibration and breakdowns by season and by league'
    ],
    images: [
      { src: 'assets/media/work/goalvision-ai/above.webp', w: 2048, h: 1280, alt: 'An aerial view of the 3D stadium: the passing networks of both teams in the 2022 World Cup final drawn on the pitch, with the text “Every pass, mapped”', caption: 'The homepage rises above the pitch: both passing networks of the 2022 World Cup final, from real event data' },
      { src: 'assets/media/work/goalvision-ai/forecast.webp', w: 2048, h: 1280, alt: 'A match forecast: win, draw and loss probabilities on a gauge, expected goals, the most likely score and a grid of the probability of every exact score', caption: 'The Prediction Lab: the ensemble’s forecast and the probability of every scoreline' },
      { src: 'assets/media/work/goalvision-ai/pitch.webp', w: 2048, h: 1280, alt: 'The Tactics Lab: a passing network on a pitch, each player a numbered dot at their average position, with thicker lines between pairs who passed more', caption: 'The Tactics Lab: nine layers per match, here the passing network of Argentina v France' },
      { src: 'assets/media/work/goalvision-ai/club.webp', w: 2048, h: 1280, alt: 'A club dashboard: the season record, goals, clean sheets and Elo rating in tiles, the club profile and squad, the last five results and the next five fixtures with forecast win probabilities', caption: 'One of 96 club dashboards: the season so far, the squad, and the next fixtures with their forecasts' },
      { src: 'assets/media/work/goalvision-ai/learn.webp', w: 2048, h: 1280, alt: 'The lessons page, “How to read the data”, with interactive tools such as an expected-goals calculator and a Poisson scoreline simulator', caption: 'Learn: 25 short lessons, each with a formula, a worked example and a tool to play with' }
    ],
    links: [
      { label: 'Open the site', url: 'https://ruibinray.github.io/Goalvision-AI/' },
      { label: 'View the code', url: 'https://github.com/RuibinRay/Goalvision-AI' }
    ],
    documents: [
      { title: 'Prediction models and validation', kind: 'Docs', url: 'https://github.com/RuibinRay/Goalvision-AI#prediction-models-and-validation', note: 'Walk-forward results for every model against two baselines' },
      { title: 'Data sources', kind: 'Docs', url: 'https://github.com/RuibinRay/Goalvision-AI#data-sources', note: 'Where every number comes from, and under which licence' },
      { title: 'The Prediction Lab', kind: 'Models', url: 'https://ruibinray.github.io/Goalvision-AI/#/predictions', note: 'Forecast, what-if simulator, validation and methods' }
    ],
    related: ['s:analytics', 's:data-science', 's:ai', 'w:courtvision-ai', 'w:ml-cases']
  },
  {
    id: 'hola-ola', short: 'Hola Ola', constellation: 'digital', star: [0.82, 0.30], magnitude: 0.9,
    featured: true, status: 'live', glyph: 'ripple',
    title: 'Hola Ola — The Beach, Canned',
    tagline: 'A concept brand and homepage for a sparkling beach soda: six flavors, one for every hour of a beach day, told in scroll-driven films',
    when: 'Nov 2026', org: 'Personal project · web design',
    cover: { src: 'assets/media/work/hola-ola/hero.webp', w: 2048, h: 1280 },
    context: 'A concept brand and homepage. “Hola Ola” means “hello, wave”, and the idea is a whole beach day, one can at a time: each of the six flavors belongs to an hour, from Dawn Patrol at 6 AM (cold brew and cacao) to Midnight Mora at 9 PM (blackberry and ginger).',
    objective: 'Design a brand from nothing — name, idea, palette, type, product line — and build a homepage that sells the feeling of a day by the sea.',
    role: 'Designed the brand and built the site. The cans, fruit, postcards and films were generated with AI image and video models through Higgsfield, from prompts I wrote and kept in the repository; I cut the films into frames and edited the commercial.',
    approach: [
      'Scroll films: each feature section is pinned while its own short film plays frame by frame with the scroll, drawn on a canvas; the hero is one dolly-in on the can while a whole day passes, from dawn to a glowing night',
      'Phones get their own 9:16 film, retimed so its dawn, sunset and night land under the same captions',
      'A flavor picker for the six hours, each with a looping clip of its fruit behind the can, and the page knows which flavor fits the visitor’s local time',
      'A commercial cut from the films, in a wide version and a vertical one for Reels, TikTok and Shorts',
      'Plain HTML, CSS and JavaScript with no build step; frames preload coarse first, then the rest'
    ],
    tools: ['HTML & CSS', 'JavaScript', 'Canvas', 'Higgsfield (GPT Image, Kling)', 'PowerShell', 'GitHub Pages'],
    insights: [], results: ['Live: the homepage with three scroll films, the flavor picker, the postcards and the commercial'],
    images: [
      { src: 'assets/media/work/hola-ola/flavors.webp', w: 2048, h: 1280, alt: 'The flavor picker, “Pick your hour”, showing Sunset Sandía: a pink can with watermelon and hibiscus, its calories, sugar and caffeine', caption: 'Pick your hour: six flavors, each tied to a time of day' },
      { src: 'assets/media/work/hola-ola/ad.webp', w: 2048, h: 1280, alt: 'The section “The ad”, with a video of the six cans lined up on a surfboard at sunset', caption: 'The commercial, edited from the scroll films' }
    ],
    links: [
      { label: 'Open the site', url: 'https://ruibinray.github.io/WebDesign1/' },
      { label: 'View the code', url: 'https://github.com/RuibinRay/WebDesign1' }
    ],
    related: ['s:web', 's:ai', 'w:rica-beef']
  },
  {
    id: 'rica-beef', short: 'Rica Beef', constellation: 'digital', star: [0.38, 0.56], magnitude: 0.9,
    featured: true, status: 'live', glyph: 'orbit',
    title: 'Rica Beef — Every Cut Has a Sound',
    tagline: 'A brand experience for paper-thin beef crisps from Japan, sold cut by cut, each named after the sound it makes',
    when: 'Nov 2026', org: 'Personal project · web design',
    cover: { src: 'assets/media/work/rica-beef/hero.webp', w: 2048, h: 1280 },
    context: 'A brand experience built from a brief: a Japanese brand of paper-thin dried beef crisps, seasoned with a house salt and sold cut by cut. The idea: every cut has a sound (部位ごとに、音がある). Ribeye is “Pari”, the glass snap; brisket is “Zaku”, the deep crunch. The identity, the product details and the tasting language are creative proposals, marked as such in the brand book.',
    objective: 'Make a visitor want to try it right now, by letting them hear it: sound does that faster than description.',
    role: 'Designed the identity and built the website, and directed the campaign film and photography, which were generated with AI image, video and audio models through Higgsfield from a production kit kept as data in the repository.',
    approach: [
      'A brand book: story, voice, logo, colour, type, packaging and art direction, in English and Japanese',
      'The hero is one ten-second 4K shot that the visitor plays by scrolling, with a still loop for visitors who ask for reduced motion',
      'Each cut has its own waveform and a synthesised crunch the visitor can play, 3D packs, and meters for loud, rich and light',
      'A 45-second film, “OTO”, storyboarded in fifteen frames and cut from generated takes, two music cues and seventeen sound effects',
      'One data file is the single source for the website, the pack artwork and the image prompts; missing images show a “frame pending” panel, never a broken picture'
    ],
    tools: ['React', 'Vite', 'GSAP', 'Lenis', 'Web Audio', 'Higgsfield', 'Node.js', 'GitHub Pages'],
    insights: [], results: ['Live: the website, the film, the brand book and the storyboards'],
    images: [
      { src: 'assets/media/work/rica-beef/cuts.webp', w: 2048, h: 1280, alt: 'The product page for Ribeye, “the glass snap”, on vermilion: its waveform, meters for loud, rich and light, a button to hear the snap, and the pack', caption: 'Every cut has its own page, colour, waveform and sound' },
      { src: 'assets/media/work/rica-beef/film.webp', w: 2048, h: 1280, alt: 'A frame of the film: a man on a quiet night train about to bite a crisp, beside the line “Wherever it is quiet, bring the noise.”', caption: 'A loud snack for quiet places: the film “OTO”' }
    ],
    links: [
      { label: 'Open the site', url: 'https://ruibinray.github.io/WebDesign2/' },
      { label: 'View the code', url: 'https://github.com/RuibinRay/WebDesign2' }
    ],
    documents: [
      { title: 'Brand book', kind: 'Docs', url: 'https://github.com/RuibinRay/WebDesign2/blob/main/docs/01-brand-book.md', note: 'Story, voice, logo, colour, type, packaging' },
      { title: 'Film storyboard “OTO”', kind: 'Docs', url: 'https://github.com/RuibinRay/WebDesign2/blob/main/docs/02-film-storyboard.md', note: 'Fifteen frames with prompts, sound and budget' }
    ],
    related: ['s:web', 's:ai', 'w:hola-ola']
  },
  {
    id: 'yorai', short: 'YORAI', constellation: 'digital', star: [0.42, 0.96], magnitude: 0.9,
    featured: true, status: 'live', glyph: 'ripple',
    title: 'YORAI — Café de Altura, Costa Rica',
    tagline: 'A luxury coffee site told as a scroll-driven 3D journey, from a misty plantation to the cup, with a menu, a shop and a cart',
    when: 'Nov 2026', org: 'Personal project · web design',
    cover: { src: 'assets/media/work/yorai/hero.webp', w: 2048, h: 1280 },
    context: 'A concept site for a high-altitude Costa Rican coffee brand, drawn in a cel-shaded anime style: painted skies, ink lines, bloom and light shafts. The homepage is a 3D journey through six places (the misty plantation, the harvest, the micro-mill, the roast, the pour and the cup), followed by the menu, the collection, the farm story, an interactive map of Costa Rica’s coffee regions and a contact section. The brand is a demo, and the facts invented for it are marked as placeholders in the site’s data.',
    objective: 'Sell a coffee the way it is made: take the visitor from the farm to the cup before they shop, and make the shop itself easy and pleasant to use.',
    role: 'Designed and built the whole site: the 3D journey and its look, the menu, the shop and cart, and the tests behind them.',
    approach: [
      'The journey: one camera path through six procedural Three.js places, each crossing made through mist so only one place is ever drawn; every surface uses one shared cel-shading ramp, and a post pass adds the ink lines, bloom, light shafts and grade',
      'A Look panel lets the visitor redraw the journey live as Anime, Pastel, Manga or Film, at four levels of detail',
      'Quality tiers from full WebGL down to still frames and plain text, with a watchdog that lowers the quality if the frame rate drops; a Motion button and reduced-motion support hold the scene still',
      'The shop: a menu of eight coffees with filters by method and process and a side-by-side comparison of tasting notes; four bags and a gift box with detail panels; a cart kept on the device and an email checkout (no payment is taken)',
      'Plain HTML, CSS and JavaScript with no build step, no trackers and no requests to other sites; all copy and data in one file'
    ],
    tools: ['HTML & CSS', 'JavaScript (ES modules)', 'Three.js', 'WebGL (GLSL)', 'GSAP ScrollTrigger', 'Playwright', 'axe-core', 'Lighthouse', 'GitHub Actions', 'GitHub Pages'],
    insights: [],
    results: [
      'Live: the six-chapter journey, the menu with comparison, the collection, the cart and checkout, the story, the map of coffee regions and the contact form',
      'Checked by automated tests: colour contrast for every text and background pair, an accessibility scan (axe-core) of every chapter and dialog at desktop and phone widths, and a headless sweep for console errors and layout overflow'
    ],
    images: [],
    links: [
      { label: 'Open the site', url: 'https://ruibinray.github.io/Yorai/' },
      { label: 'View the code', url: 'https://github.com/RuibinRay/Yorai' }
    ],
    related: ['s:web', 'c:CRI', 'w:pura-vida']
  },
  {
    id: 'r-b', short: 'R&B — Ray and Beat', constellation: 'digital', star: [0.12, 0.16], magnitude: 0.9,
    featured: true, status: 'live', glyph: 'orbit',
    title: 'R&B — Ray and Beat',
    tagline: 'A music studio in the browser: play 186 instruments, hum a tune into notes, split a song into stems, then record, mix and export',
    when: 'Nov 2026', org: 'Personal project',
    cover: { src: 'assets/media/work/r-b/home.webp', w: 2048, h: 1280 },
    context: 'A music production studio that runs in the browser. Projects and recordings stay on the visitor’s device; nothing is uploaded unless they point the stem separator at a server.',
    objective: 'Put the whole path from an idea to a finished track in one free tool: compose, turn a hummed melody into notes, pull a song apart, record, arrange, mix, master and export.',
    role: 'Designed and built the whole app: the instruments, the editors, the audio engine, the voice transcription and the stem separation server.',
    approach: [
      'Music Composer: 186 instruments in nine groups, each kept to its real range (the full General MIDI set, synthesizers, instruments modelled in the browser and eight drum kits), with a piano roll, a drum step grid, a chord creator and a scale assistant',
      'Voice to Instrument: a hummed, sung, whistled or beatboxed recording becomes editable notes; the app picks a detector itself (a pitch tracker for one note at a time, an onset detector for hits, Spotify’s Basic Pitch model for chords) and marks the notes it is unsure of',
      'AI Stem Separator: splits a song into 2, 4 or 6 stems with the Demucs model, run on a small FastAPI server because the model is too large for a browser tab',
      'Production Studio: a multitrack timeline for audio and MIDI with recording, a mixer, track effects, automation, pitch correction, time-stretching, automatic crossfades and track groups',
      'A video editor that lays clips against the song and exports an MP4; exports to WAV, MP3, stems per track, MIDI and a project file; Beginner and Advanced modes'
    ],
    tools: ['TypeScript', 'React', 'Tone.js', 'Web Audio', 'TensorFlow.js (Basic Pitch)', 'Python', 'FastAPI', 'Demucs', 'Vite', 'Vitest', 'GitHub Pages'],
    insights: [],
    results: [
      'Live: the composer, Voice to Instrument, the production studio, the video editor, projects and the instrument library run in the browser; the stem separator works with its server running',
      'Automated tests cover the note detection, articulation and arrangement code'
    ],
    images: [],
    links: [
      { label: 'Open the studio', url: 'https://ruibinray.github.io/R-B/' },
      { label: 'View the code', url: 'https://github.com/RuibinRay/R-B' }
    ],
    related: ['s:web', 's:ai']
  },
  {
    id: 'racimo', short: 'Racimo', constellation: 'digital', star: [0.30, 0.28], magnitude: 0.85,
    featured: true, status: 'live', glyph: 'sun',
    title: 'Racimo — Ripeness Is the Recipe',
    tagline: 'A concept plantain chip brand from Talamanca, Costa Rica: one bunch cut on four days as it ripens, four chips, and a site that ripens as you scroll',
    when: 'Nov 2026', org: 'Personal project · web design',
    cover: { src: 'assets/media/work/racimo/hero.webp', w: 2048, h: 1280 },
    context: 'Racimo is a concept brand, not a real company. It sells plantain chips from Talamanca, Costa Rica. One bunch of plantains (a racimo) is cut on four different days as it ripens, and each day makes a different chip: Verde (day 1), Pintón (day 5), Maduro (day 9) and Miel (day 12). The prices, nutrition figures and grower details on the site are placeholders.',
    objective: 'Build a brand and a site where the product idea, ripeness, drives the design: the colours, the pack and the main scroll scene all follow the plantain from green to honey.',
    role: 'Designed and built the brand and the site: the pack drawn in code, a 3D bag, a scroll-film engine, a page for each chip, and a script that generates the photos and films with AI.',
    approach: [
      'The hero is a time-lapse film of the bunch ripening, scrubbed frame by frame as you scroll',
      'Every bag is a real-time three.js 3D bag wrapped in the label drawn in code: drag it to spin it, double-click to flip it, and it falls back to the flat drawing without WebGL',
      'The four peel colours were sampled from the generated photos, so each photo, drawn bag and section background match; the scroll between days is blended in OKLab',
      'All 33 photos and both scroll films were generated on Higgsfield (GPT Image, Soul Cinematic, Kling); the bag fronts drawn in code went in as reference images, so the label in every photo is the real design',
      'A page for each chip, plus a breakdown page explaining every design decision and a shot sheet listing every prompt'
    ],
    tools: ['HTML & CSS', 'JavaScript', 'three.js', 'Lenis', 'Node.js', 'sharp', 'ffmpeg', 'Higgsfield (GPT Image, Kling)'],
    insights: [],
    results: ['Live: the home page, four chip pages, a design breakdown and a shot sheet'],
    images: [],
    links: [
      { label: 'Open the site', url: 'https://ruibinray.github.io/WebDesign3/' },
      { label: 'View the code', url: 'https://github.com/RuibinRay/WebDesign3' }
    ],
    related: ['s:web', 's:ai', 'c:CRI']
  },
  {
    id: 'holdfast', short: 'Holdfast', constellation: 'digital', star: [0.62, 0.30], magnitude: 0.85,
    featured: true, status: 'live', glyph: 'ripple',
    title: 'Holdfast — Shoes That Don’t Let Go',
    tagline: 'A concept shoe brand whose ten soles copy animals that grip, from kelp and geckos to cheetahs, with scroll films and 3D shoes that come apart',
    when: 'Nov 2026', org: 'Personal project · web design',
    cover: { src: 'assets/media/work/holdfast/hero.webp', w: 2048, h: 1280 },
    context: 'Holdfast is a concept shoe brand, named after the root-like knot a kelp uses to grip bare rock through storms. It has two lines. Shore has four shoes that copy animals which never slip on wet ground: kelp, gecko, octopus and limpet. Sport has six, for running, basketball, soccer, hiking, trail and court, each copying an animal that grips at speed. The prices, grip ratings and friction figures are placeholders.',
    objective: 'Turn the brief “Grip, or a better name” into a brand story and a site where each shoe’s tread is explained by the animal it was learned from.',
    role: 'Designed and built the brand and the site: the tread system, the 3D shoe, the scroll scenes, one shoe page for all ten models, and the pipeline that generates the images, films and 3D models.',
    approach: [
      'The treads are defined once as data, and that one source draws both the 2D tread drawings and the lugs on the 3D shoe',
      'A real-time three.js Kelp shoe comes apart layer by layer as you scroll (lugs, midsole, footbed, knit upper) and settles on the nearest step when you stop',
      'The pinned Sport stage turns each sport’s textured 3D model (made with Tripo) from front to back while a large outlined word slides past and the tread draws itself',
      'The Grip Lab plays a five-second film of each animal (gecko toes on glass, octopus suckers sealing) while that shoe’s tread draws line by line; phones get their own vertical hero film',
      'About 76 images, films and 3D models were generated on Higgsfield and reviewed one by one; failed shots (snails instead of limpets, a mirrored end frame) were prompted again, and the 3D models were compressed from about 45 MB to 1–4.5 MB'
    ],
    tools: ['HTML & CSS', 'JavaScript', 'three.js', 'glTF-Transform', 'View Transitions API', 'Lenis', 'Node.js', 'sharp', 'ffmpeg', 'Higgsfield (GPT Image, Kling, Tripo)'],
    insights: [],
    results: ['Live: the home page with five pinned scroll scenes, and a page for each of the ten shoes'],
    images: [],
    links: [
      { label: 'Open the site', url: 'https://ruibinray.github.io/WebDesign4/' },
      { label: 'View the code', url: 'https://github.com/RuibinRay/WebDesign4' }
    ],
    related: ['s:web', 's:ai']
  },
  {
    id: 'kalypt', short: 'Kalypt', constellation: 'digital', star: [0.90, 0.58], magnitude: 0.85,
    featured: true, status: 'live', glyph: 'shot',
    title: 'Kalypt — Cover Up',
    tagline: 'A concept cyberpunk hoodie brand in pixel art: one cut, eight palettes, and Hex, a pixel chameleon who walks the site with you as you scroll',
    when: 'Nov 2026', org: 'Personal project · web design',
    cover: { src: 'assets/media/work/kalypt/hero.webp', w: 2048, h: 1280 },
    context: 'Kalypt is a concept hoodie brand. The name comes from the Greek kalyptein, to cover. It sells one cut of hoodie in eight palettes, and its mascot is Hex, a veiled chameleon (Chamaeleo calyptratus, from the same root). The site is built like a game: a title screen, four “levels” and a stat sheet. The prices, fabric weights, sizes and drop date are placeholders.',
    objective: 'Build a playful store where a palette swap, the old video-game trick, is the product idea itself, and the mascot answers every scroll.',
    role: 'Designed and built the brand, the logo set and the site: a pixel engine in JavaScript, a store, a page for each hoodie and item, and the AI image and film pipeline.',
    approach: [
      'A pixel engine draws Hex from parts (tail, legs, body, head, hood, eye, arm) on a 48 × 51 grid; sprites use indexed colour, so a palette swap is a lookup, not a redraw',
      'In Level 01, scrolling picks one of 132 frames of Hex finding the hoodie, pulling up the hood and lighting its piping; a small Hex walks the bottom rail and turns round when you scroll up',
      'The title screen is a film that falls from a rooftop to the street and breaks into pixels; Level 03 turns the hoodie front to back with a second scroll film',
      'The store has category tabs and a palette picker that recolours the whole shop; every pixel scene has a text version for screen readers',
      'All 31 photos and both films were generated on Higgsfield, and a local script cuts the studio backdrop out of the hoodie photos'
    ],
    tools: ['HTML & CSS', 'JavaScript', 'Canvas', 'Lenis', 'Node.js', 'sharp', 'Higgsfield (GPT Image, Kling)'],
    insights: [],
    results: ['Live: the home page, an about page, the store, hoodie and item pages, and a brand breakdown'],
    images: [],
    links: [
      { label: 'Open the site', url: 'https://ruibinray.github.io/WebDesign5/' },
      { label: 'View the code', url: 'https://github.com/RuibinRay/WebDesign5' }
    ],
    related: ['s:web', 's:ai']
  },
  {
    id: 'fragua', short: 'Fragua', constellation: 'digital', star: [0.27, 0.68], magnitude: 0.85,
    featured: true, status: 'live', glyph: 'sun',
    title: 'Fragua — Fire, Folded',
    tagline: 'A concept forge of four Damascus kitchen knives, each named for the colour its steel is tempered to, with the folding and tempering played out by scroll',
    when: 'Nov 2026', org: 'Personal project · web design',
    cover: { src: 'assets/media/work/fragua/hero.webp', w: 2048, h: 1280 },
    context: 'Fragua (Spanish for “forge”) is a concept brand for a two-smith forge that makes Damascus kitchen knives. Polished steel turns straw, gold, bronze and then blue as it is tempered, and each of the four knives (Paja, Oro, Bronce, Azul) is named for its temper colour and keeps it on its spine. The temper colours are real physics; the prices, hardness figures and forge details are placeholders.',
    objective: 'Build a site where the craft itself, folding and tempering steel, is the interaction, drawn in code rather than only shown in photos.',
    role: 'Designed and built the brand and the site: the Damascus pattern generator, four pinned scroll scenes, one knife page for all four knives, and the AI image and film pipeline.',
    approach: [
      'In the pinned hero, scrolling folds a glowing bar seven times, from 2 layers to 256, with sparks and a hammer jolt on every fold, until the etched pattern appears',
      'In the temper scene, scrolling raises the heat from 175 to 293 °C and the blade takes on the oxide colour of that temperature; another scene zooms a blade cross-section from actual size to 1000×',
      'Every blade is computed in the browser from a seed in one of four Damascus patterns, at true relative size; “Fold another” draws a new one, and every drawn knife can be dragged and flipped',
      'A pinned knife-roll scene unrolls a canvas roll and drops the four knives into their pockets',
      'Photos and four scroll films were generated on Higgsfield; the optimiser finds each photo’s subject so the page crops on it, and shows a blurred preview while it loads'
    ],
    tools: ['HTML & CSS', 'JavaScript', 'Canvas', 'Lenis', 'GitHub Actions', 'Node.js', 'sharp', 'Higgsfield (GPT Image, Kling)'],
    insights: [],
    results: ['Live: the home page with four pinned scenes, a page for each knife, and a design breakdown'],
    images: [],
    links: [
      { label: 'Open the site', url: 'https://ruibinray.github.io/WebDesign6/' },
      { label: 'View the code', url: 'https://github.com/RuibinRay/WebDesign6' }
    ],
    related: ['s:web', 's:ai']
  },
  {
    id: 'longhand', short: 'Longhand', constellation: 'digital', star: [0.62, 0.90], magnitude: 0.85,
    featured: true, status: 'live', glyph: 'flow',
    title: 'Longhand — Pulled Eight Times, to Order',
    tagline: 'A concept hand-pulled noodle shop where scrolling pulls one rope of dough into 256 strands, with a 3D bowl and ordering by location',
    when: 'Nov 2026', org: 'Personal project · web design',
    cover: { src: 'assets/media/work/longhand/hero.webp', w: 2048, h: 1280 },
    context: 'Longhand is a concept noodle shop. After you order, one rope of dough is pulled eight times into 256 strands. That doubling (1, 2, 4 … 256) runs through the whole brand: it is the hero, a menu option and the pricing rule. The shop is planned with more than one location (“benches”); the addresses, hours, prices and map are placeholders.',
    objective: 'Let the visitor do the pulling by scrolling, and build an ordering flow that works across several locations.',
    role: 'Designed and built the brand and the site: the pull scene drawn in code, a 3D bowl, the menu and bowl pages, the order flow for each location, and the AI image and film pipeline.',
    approach: [
      'On load, a single strand writes the name; scrolling then pulls it into a rope and through eight pulls, with a 正 tally and a counter whose typeface widens with each pull, ending in a curtain of 256 strands that parts',
      'A three.js bowl built from the menu data comes apart one layer at a time as you scroll and can be dragged on every bowl page; changing the pull rebuilds the noodles',
      'Ordering belongs to a location: the menu, prices, hours and pickup or delivery come from the chosen bench, and a new shop is one object in the data file; nothing is sent or charged',
      '31 photos and two scroll films were generated on Higgsfield, with renders of the 3D bowl as reference images so the bowl in the photos matches the one on the site'
    ],
    tools: ['HTML & CSS', 'JavaScript', 'three.js', 'Canvas', 'Lenis', 'GitHub Actions', 'Node.js', 'sharp', 'Higgsfield (GPT Image, Kling)'],
    insights: [],
    results: ['Live: the home page, six bowl pages, an order flow, a brand breakdown and a shot sheet'],
    images: [],
    links: [
      { label: 'Open the site', url: 'https://ruibinray.github.io/WebDeign7/' },
      { label: 'View the code', url: 'https://github.com/RuibinRay/WebDeign7' }
    ],
    related: ['s:web', 's:ai']
  },
  {
    id: 'horae', short: 'Horæ', constellation: 'digital', star: [0.07, 0.50], magnitude: 0.85,
    featured: true, status: 'live', glyph: 'orbit',
    title: 'Horæ — Every Hour Has a Name',
    tagline: 'A concept luxury watch brand with four watches for four named Greek hours, where scrolling runs a full day from first light to night',
    when: 'Nov 2026', org: 'Personal project · web design',
    cover: { src: 'assets/media/work/horae/hero.webp', w: 2048, h: 1280 },
    context: 'Horæ is a concept luxury watch brand. Before hours were numbers the Greeks named them, and Hyginus lists twelve Horae. The brand makes one watch for each of four of those hours: Anatole (sunrise), Mesembria (noon), Hesperis (evening) and Arktos (night). The hour sets each watch’s dial, metal and thickness. Prices, dimensions, movements and production numbers are placeholders.',
    objective: 'Build a luxury product site where scrolling is the clock, and the watches on screen are photographs that still tell the visitor’s own time.',
    role: 'Designed and built the brand and the site: the scroll-driven day, live watch faces, the calibre and presentation-box scenes, one watch page for all four, a wrist-fit tool, and the AI image and film pipeline.',
    approach: [
      'In the pinned “One day” scene the page opens on the visitor’s own time, winds back to dawn and runs the day: the sky changes, the hands cast real shadows and the dial changes watch at each one’s hour, over three chained day films',
      'Each watch is an AI-generated photo with its hands removed and its background cut out; the hands are drawn in code on top, so it tells the time, and the Arktos lume glows at night',
      'A 4K scroll film takes the Arktos apart into nine labelled layers, and the presentation box opens on film while the four watches drop into its cushions',
      'An “On your wrist” slider compares each watch’s lug-to-lug length with your wrist size; View Transitions carry the clicked watch into its page',
      'Speed work cut the first load from 23.5 MB to about 5 MB by loading film frames coarse-first and only when needed'
    ],
    tools: ['HTML & CSS', 'JavaScript', 'SVG', 'View Transitions API', 'Lenis', 'GitHub Actions', 'Node.js', 'sharp', 'ffmpeg', 'Higgsfield (GPT Image, Kling)'],
    insights: [],
    results: ['Live: the home page, four watch pages, a brand breakdown and a custom 404 page'],
    images: [],
    links: [
      { label: 'Open the site', url: 'https://ruibinray.github.io/WebDesign8/' },
      { label: 'View the code', url: 'https://github.com/RuibinRay/WebDesign8' }
    ],
    related: ['s:web', 's:ai']
  },
  {
    id: 'ai-kingdom', short: 'AI Kingdom', constellation: 'digital', star: [0.82, 0.88], magnitude: 0.85,
    featured: true, status: 'coming-soon', glyph: 'agents',
    title: 'AI Kingdom',
    tagline: 'A multi-agent workspace',
    when: '', org: 'Personal project',
    cover: null,
    context: 'A multi-agent workspace, now being built. More will be added here when it is ready to show.',
    objective: '', role: '',
    approach: [], tools: [], insights: [], results: [],
    images: [], links: [],
    related: ['s:ai']
  },

  // ── Long-duration storage (HJAT internship, Shenyang, Jun – Aug 2026) ──────────────────────
  {
    id: 'market-maps', short: 'Market maps', constellation: 'storage', star: [0.18, 0.62], magnitude: 1,
    title: 'Mapping overseas markets for flow batteries',
    when: 'Jun – Aug 2026', org: 'HJAT (恒久安泰), Shenyang',
    context: 'HJAT makes vanadium redox flow batteries (VRFB) for long-duration energy storage and was building its overseas business.',
    objective: 'Map the companies and organizations relevant to HJAT in priority markets, and the wider long-duration storage landscape.',
    role: 'Overseas Sales / Business Development Intern',
    approach: [
      'Mapped 50+ potential clients and partners across Australia and Saudi Arabia',
      'Co-authored an industry report profiling 17 Chinese VRFB companies',
      'Wrote a global market intelligence report on long-duration storage and flow batteries, in nine sections'
    ],
    tools: [],
    insights: [],
    results: [
      'Market map of 34 companies in Australia',
      'Market map of 18 entities in Saudi Arabia',
      'Industry report on 17 Chinese VRFB companies',
      'Global long-duration energy storage market report',
      'Coverage across the Middle East, Australia, Europe, Southeast Asia and Latin America',
      'Caught a misattributed product and inflated market data before they went into deliverables'
    ],
    background: [
      { text: 'Vanadium redox flow batteries store energy in liquid electrolyte held in tanks, so the energy they hold (the tanks) and the power they deliver (the cell stacks) can be sized separately. They offer long cycle and calendar life, but are less commercially mature than lithium-ion.',
        sources: [{ label: 'PNNL, Energy Storage Cost and Performance', url: 'https://www.pnnl.gov/projects/esgc-cost-performance/vanadium-redox-flow-battery' }] },
      { text: 'Projects are getting larger: in December 2024 Rongke Power announced the completion of a 175 MW / 700 MWh vanadium flow battery in Ushi, China, described as the largest in the world.',
        sources: [{ label: 'Energy-Storage.news', url: 'https://energy-storage.news/rongke-power-completes-grid-forming-175mw-700mwh-vanadium-flow-battery-in-China-worlds-largest' }] }
    ],
    documents: [
      { title: 'Market map: Australia (34 companies)', kind: 'Spreadsheet', note: 'Internal to HJAT — I can share a summary where the company allows' },
      { title: 'Market map: Saudi Arabia (18 entities)', kind: 'Spreadsheet', note: 'Internal to HJAT — I can share a summary where the company allows' },
      { title: 'Industry report: 17 Chinese VRFB companies', kind: 'Report', note: 'Internal to HJAT — I can share a summary where the company allows' },
      { title: 'Global long-duration storage market report', kind: 'Report', note: 'Internal to HJAT — I can share a summary where the company allows' }
    ],
    images: [], links: [],
    related: ['j:hjat', 'c:CHN', 's:market-research', 's:intl-bd', 'w:tenders', 'w:lifecycle']
  },
  {
    id: 'tenders', short: 'Tender evaluation', constellation: 'storage', star: [0.42, 0.30], magnitude: 0.85,
    title: 'Evaluating tenders in Australia and Papua New Guinea',
    when: 'Jun – Aug 2026', org: 'HJAT (恒久安泰), Shenyang',
    context: 'Tender evaluation for two projects: the Kalgoorlie VBESS in Western Australia and the Kainantu solar + battery storage microgrid in Papua New Guinea.',
    objective: 'Read each tender against what HJAT’s flow batteries can offer, and decide where and how the company should take part.',
    role: 'Overseas Sales / Business Development Intern',
    approach: [
      'Kalgoorlie: assessed how HJAT could take part as the technology partner in an Australian-led consortium',
      'Kainantu: read the specification for a 16 MWp solar plant with at least 10 MW / 10 MWh of battery storage, and flagged that a one-hour duration favours lithium-ion over flow batteries'
    ],
    tools: [], insights: [],
    results: ['Evaluated the Kalgoorlie VBESS tender (Western Australia)', 'Evaluated the PNG Kainantu solar + BESS microgrid tender'],
    background: [
      { text: 'The Kalgoorlie Vanadium Battery Energy Storage System is a 50 MW / 500 MWh (10-hour) project backed by AU$150 million from the Western Australian government. Its stage-one expression of interest opened in November 2025 and asks for vanadium flow-battery technology made in Western Australia, with locally sourced and processed vanadium; completion is targeted for 2029.',
        sources: [
          { label: 'Energy-Storage.news', url: 'https://www.energy-storage.news/?p=91083' },
          { label: 'Government of Western Australia', url: 'https://stateofenergy.wa.gov.au/news/stage-one-expression-of-interest-open-for-landmark-kalgoorlie-vanadium-battery-project' }
        ] }
    ],
    documents: [
      { title: 'Tender evaluation: Kalgoorlie VBESS', kind: 'Memo', note: 'Internal to HJAT — I can share a summary where the company allows' },
      { title: 'Tender evaluation: PNG Kainantu microgrid', kind: 'Memo', note: 'Internal to HJAT — I can share a summary where the company allows' }
    ],
    images: [], links: [],
    related: ['j:hjat', 'w:market-maps', 'w:lifecycle', 's:intl-bd']
  },
  {
    id: 'lifecycle', short: 'VRFB vs. LFP cost', constellation: 'storage', star: [0.66, 0.20], magnitude: 0.9,
    title: 'VRFB vs. lithium (LFP): lifecycle cost',
    when: 'Jun – Aug 2026', org: 'HJAT (恒久安泰), Shenyang',
    context: 'A lifecycle cost comparison between vanadium redox flow batteries and lithium iron phosphate (LFP) batteries.',
    objective: 'Show customers when a flow battery costs less over its life than lithium, and when it does not.',
    role: 'Overseas Sales / Business Development Intern',
    approach: [
      'Compared the levelized cost of storage (LCOS) of the two technologies across storage durations',
      'Wrote a 24-page bilingual study guide on VRFB and LCOS'
    ],
    tools: [],
    insights: ['Duration decides it: in the comparison, the flow battery came out ahead at 8 hours of storage and LFP at 4 hours'],
    results: ['VRFB vs. LFP lifecycle cost comparison', 'A 24-page bilingual VRFB and LCOS study guide'],
    background: [
      { text: 'Because a flow battery’s energy and power scale independently, adding hours of storage mostly means adding electrolyte and tanks — one reason flow batteries are usually pitched for long durations, while lithium-ion dominates shorter ones.',
        sources: [{ label: 'PNNL, Energy Storage Cost and Performance', url: 'https://www.pnnl.gov/projects/esgc-cost-performance/vanadium-redox-flow-battery' }] }
    ],
    documents: [
      { title: 'VRFB and LCOS study guide (24 pages, bilingual)', kind: 'Guide', note: 'Internal to HJAT — I can share a summary where the company allows' },
      { title: 'VRFB vs. LFP lifecycle cost comparison', kind: 'Model', note: 'Internal to HJAT — I can share a summary where the company allows' }
    ],
    images: [], links: [],
    related: ['j:hjat', 'w:tenders', 's:finance', 's:analytics']
  },
  {
    id: 'proposals', short: 'Trilingual proposals', constellation: 'storage', star: [0.84, 0.48], magnitude: 0.8,
    title: 'Partnership proposals in three languages',
    when: 'Jun – Aug 2026', org: 'HJAT (恒久安泰), Shenyang',
    context: 'Partnership proposals for overseas contacts, in English, Spanish and Mandarin.',
    objective: 'Give the sales team proposals they could send in the reader’s own language, and a template to make the next one faster.',
    role: 'Overseas Sales / Business Development Intern',
    approach: ['A business plan for Australia', 'A market proposal for Belgium', 'A bilingual proposal for Saudi Arabia', 'A global partnership template to adapt for any market'],
    tools: [], insights: [],
    results: ['Partnership proposals in English, Spanish and Mandarin', 'A reusable proposal template'],
    documents: [
      { title: 'Global partnership proposal template', kind: 'Template', note: 'Internal to HJAT — I can share a summary where the company allows' },
      { title: 'Australia business plan', kind: 'Proposal', note: 'Internal to HJAT — I can share a summary where the company allows' }
    ],
    images: [], links: [],
    related: ['j:hjat', 's:intl-bd', 's:communication']
  },
  {
    id: 'study-guides', short: '30 study guides', constellation: 'storage', star: [0.62, 0.78], magnitude: 0.85,
    title: '30 study guides from one pipeline',
    when: 'Jun – Aug 2026', org: 'HJAT (恒久安泰), Shenyang',
    context: 'Energy storage study guides covering 10 technologies in 3 languages.',
    objective: 'Help the team explain every storage technology a customer might compare HJAT’s flow batteries with.',
    role: 'Overseas Sales / Business Development Intern',
    approach: [
      'Ten technologies: lithium-ion, sodium-ion, flow batteries, sodium-sulfur, iron-air, zinc-based, pumped hydro, compressed air (CAES), hydrogen and thermal storage',
      'Built an automated Node.js pipeline that writes each guide as a Word document in all three languages'
    ],
    tools: ['Node.js', 'docx (Word generation)'],
    insights: [],
    results: ['30 guides: 10 technologies × 3 languages'],
    documents: [
      { title: 'A sample study guide', kind: 'Guide', note: 'I can send one on request' }
    ],
    images: [], links: [],
    related: ['j:hjat', 's:ai', 's:communication']
  },
  {
    id: 'outreach', short: 'Outreach & training', constellation: 'storage', star: [0.36, 0.86], magnitude: 0.75,
    title: 'LinkedIn outreach and AI training',
    when: 'Jun – Aug 2026', org: 'HJAT (恒久安泰), Shenyang',
    context: 'Building the department’s overseas network, and helping colleagues adopt new tools.',
    objective: '',
    role: 'Overseas Sales / Business Development Intern',
    approach: [], tools: ['LinkedIn'], insights: [],
    results: [
      'Ranked 1st in the department for LinkedIn outreach, with 200+ connections across 6+ countries',
      'Taught colleagues to use LinkedIn, VPN and AI tools',
      'Wrote a Mandarin guide to AI tools'
    ],
    documents: [
      { title: 'A guide to AI tools (in Mandarin)', kind: 'Guide', note: 'Written for colleagues — I can send it on request' }
    ],
    images: [], links: [],
    related: ['j:hjat', 's:intl-bd', 's:ai', 's:communication']
  },

  // ── Finance ────────────────────────────────────────────────────────────────────────────────
  {
    id: 'nvidia-model', short: 'NVIDIA forecast model', constellation: 'finance', star: [0.56, 0.16], magnitude: 0.85,
    title: 'NVIDIA: a ten-year three-statement forecast',
    when: 'Nov 2026', org: 'Hult International Business School · Corporate Finance',
    context: 'A financial model of NVIDIA built for the Corporate Finance course: linked income statement, balance sheet and cash-flow statement from fiscal 2022 to 2031, the base for a valuation in the next assignment.',
    objective: 'Forecast NVIDIA’s statements from the size of its markets rather than from a growth rate picked by hand, and show how much the answer depends on the assumptions.',
    role: 'Built the model in Excel.',
    approach: [
      'Revenue built top down: forecast spending on data-centre systems and devices (Gartner) multiplied by an assumed NVIDIA share of each market',
      'The three statements linked, so the balance sheet balances in every year',
      'Base, Bull and Bear cases side by side',
      'Comparable-company multiples as a first cross-check on value'
    ],
    tools: ['Excel'],
    insights: [],
    results: [
      'Base case: revenue from $215.9 billion (fiscal 2026, actual) to $904.3 billion in fiscal 2031, a compound growth rate of 33.2% — an assumption-driven forecast, shown beside the Bull and Bear cases',
      'A balanced, linked three-statement model with zero balance-sheet differences in every forecast year'
    ],
    documents: [
      { title: 'The NVIDIA model', kind: 'Model', note: 'Excel workbook — I can send it on request' }
    ],
    images: [], links: [],
    related: ['s:finance', 'w:sunflower-intelligence']
  },

  {
    id: 'meta-forecast', short: 'Meta forecast', constellation: 'finance', star: [0.34, 0.20], magnitude: 0.8,
    title: 'Meta Platforms: a quarterly budgeting and forecasting model',
    when: 'Oct 2024', org: 'Hult International Business School · Finance 1',
    context: 'The final project of Finance 1: forecast a listed company’s income statement, balance sheet and cash-flow statement for the next four quarters. I chose Meta Platforms. This is the corrected edition (v2) of the model and report I submitted on 25 October 2024, rebuilt with only the information that was public on 4 October 2024: the 10-Q to 30 June 2024, the 31 July 2024 earnings call and the share price at that day’s close.',
    objective: 'Forecast Meta’s three statements from September 2024 to June 2025 from a statistical sales model and drivers taken from its own filings, and test how much the profit forecast depends on four judgment calls.',
    role: 'Built the Excel model and wrote the report.',
    approach: [
      'Sales: several statistical models compared on Meta’s quarterly revenue (centred moving averages, exponential smoothing, Holt’s linear trend, Holt-Winters additive and multiplicative, a time-series regression and ETS); the Holt-Winters multiplicative model drives the forecast',
      'Costs: each cost line forecast as its trailing-twelve-month share of sales from the last four 10-Q quarters, or from management’s guidance on the 31 July 2024 call (tax rate, capital expenditure)',
      'Balance sheet and cash flow: working-capital accounts move with revenue, PP&E rolls forward with capex and depreciation, and every balance-sheet change appears as a cash-flow line, so cash comes only from the cash-flow statement and nothing is plugged',
      'A Checks sheet (balance sheet, cash, retained earnings, PP&E, historical operating income against the filings) and cross-checks against management’s guidance',
      'A Bear / Base / Bull switch on four levers: the sales uplift on the statistical forecast, R&D spending, the tax rate and capital expenditure, each taken from information public by 4 October 2024'
    ],
    tools: ['Excel', 'SEC EDGAR filings', 'Earnings-call transcripts'],
    insights: [
      'The statistical model alone puts Q3-2024 revenue at about $41.3 billion, above Meta’s own guidance of $38.5–41.0 billion: a reminder that a seasonal model fitted on a strong run of quarters extrapolates the run',
      'Revenue-linked cost ratios push forecast FY2024 total expenses above management’s $96–99 billion guidance in a seasonal fourth quarter; the report flags this instead of forcing the numbers to fit'
    ],
    results: [
      'Base case, four quarters to June 2025: revenue of $178.2 billion, an operating margin of 39.3% and net income of $60.7 billion',
      'Bear to Bull, the same four quarters: net income from $55.5 billion to $65.5 billion',
      'Every model check reads OK: the balance sheet balances and the cash-flow statement ties to balance-sheet cash in every quarter',
      'A written report with the method, sources, scenarios and a list of every correction made to the first submission'
    ],
    documents: [
      { title: 'The report', kind: 'Report · Word', url: 'assets/docs/meta/Meta_Forecast_Report_v2_Ruibin_Jin_Yao.docx', size: '220 KB',
        preview: 'assets/docs/meta/report-preview.html', note: '18 pages: company and industry, the forecast, scenarios and risks, sources' },
      { title: 'The forecast model', kind: 'Model · Excel', url: 'assets/docs/meta/Meta_Forecast_Model_v2_Ruibin_Jin_Yao.xlsx', size: '185 KB',
        preview: 'assets/docs/meta/model-preview.html', note: '16 sheets with live formulas: forecast, scenarios, checks and the statistical sales models' }
    ],
    images: [], links: [],
    related: ['s:finance', 'w:nvidia-model']
  },
  // ── Analytics & AI ─────────────────────────────────────────────────────────────────────────
  {
    id: 'northgate', short: 'Fraud triage model', constellation: 'analytics', star: [0.74, 0.30], magnitude: 0.95,
    title: 'Northgate Credit Union: which messages should the fraud desk see?',
    when: 'Oct 2026', org: 'Hult International Business School · Business Analytics (BAN-0300)',
    context: 'A credit union’s member inbox: a few messages report fraud, most are routine. Staff routed messages to the fraud desk with a 13-word keyword list. The case data are simulated: 9,000 tagged messages, 7.8% of them fraud reports.',
    objective: 'Decide which messages to send to the fraud desk, judged in dollars: a callback costs $25 and a missed fraud report about $300.',
    role: 'Individual: the model, the analysis and a one-page memo to the member-services manager.',
    approach: [
      'A Multinomial Naive Bayes model on words and two-word phrases, compared with the keyword rule, logistic regression, Bernoulli Naive Bayes and a decision tree on 2,250 held-out messages',
      'The cut-off set at the break-even probability, 8.3% ($25 ÷ $300), instead of the default 50%',
      'Bootstrap confidence intervals for the gain, a learning curve to see when each model wins, and a check of whether the scores can be read as probabilities'
    ],
    tools: ['Python', 'scikit-learn', 'pandas'],
    insights: [
      'The keyword list missed 72% of real fraud reports: members write “a weird text” or “a Zelle payment to somebody I don’t know”, not “fraud”; and most messages that do say “fraud” are questions about fraud alerts',
      'The scores are not probabilities: of messages scored above 99%, only about 72% were fraud, so the score should decide whether to call, not how sure to be',
      'With little data logistic regression wins; Naive Bayes overtakes it at about 800 to 1,600 tagged messages'
    ],
    results: [
      'Recommended model: catches 94% of fraud reports (the keyword list 28%), and 70% of its callbacks are real (33%)',
      'Worth about $935,000 a year against $234,000 for the keyword rule; cross-validated, the gain is $670,000 (95% interval $607,000–$729,000). Simulated data, so treat the dollars as a range',
      'A one-page recommendation memo with roll-out steps and the model’s known blind spots'
    ],
    documents: [
      { title: 'Recommendation memo', kind: 'Memo · PDF', url: 'assets/docs/northgate/Northgate_Fraud_Triage_Memo_Ruibin_Jin_Yao.pdf', size: '303 KB',
        preview: 'assets/docs/northgate/Northgate_Fraud_Triage_Memo_Ruibin_Jin_Yao.pdf', note: 'One page to the member-services manager' },
      { title: 'The notebook', kind: 'Notebook · Python', url: 'assets/docs/northgate/Northgate_Naive_Bayes_Notebook_Ruibin_Jin_Yao.ipynb', size: '178 KB',
        preview: 'assets/docs/northgate/notebook-preview.html', note: 'Twelve parts, from the data to the bootstrap, with every output' }
    ],
    images: [], links: [],
    related: ['s:data-science', 's:analytics', 'w:sudbury', 'w:ml-cases']
  },
  {
    id: 'sudbury', short: 'Water-main breaks', constellation: 'analytics', star: [0.62, 0.70], magnitude: 0.85,
    title: 'Sudbury water mains: where to send the inspection crew',
    when: 'Nov 2026', org: 'Hult International Business School · Business Analytics (BAN-0300)',
    context: 'A city with 2,400 water-main segments and one crew that can inspect 120 a year. The case data are simulated: ten years of segment history and breaks.',
    objective: 'Rank the segments so the crew prevents as many breaks as possible, and decide whether a second crew would pay for itself.',
    role: 'Individual: the models, the comparison and the recommendation memo.',
    approach: [
      'A time-based split: trained on 2016–2022, tested on 2023–2025 (7,200 segment-years, 82 breaks)',
      'Logistic regression, a random forest and k-nearest neighbours, against the city’s current rules (oldest pipes first; most past breaks first)',
      'ROC and precision–recall curves, including one ROC curve calculated by hand, then each method judged at the crew’s real capacity of 120 segments a year',
      'Bootstrap resampling to see how often the winner stays the winner'
    ],
    tools: ['Python', 'scikit-learn', 'pandas', 'matplotlib'],
    insights: [
      'The best AUC is not the best decision: logistic regression had the highest AUC (0.856), but the random forest (0.839) caught the most breaks inside the crew’s 120 slots',
      'A second crew is not clearly worth it: the next 120 inspections are worth far less than the first, and the bootstrap range for the extra value spans zero'
    ],
    results: [
      'Random forest at capacity: about 14.7 breaks prevented a year, worth about $933,000, against 12.7 and $773,000 for the current repeat-break rule',
      'The forest beat the current rule in 96% of bootstrap resamples'
    ],
    documents: [
      { title: 'The notebook and memo', kind: 'Notebook · Python', url: 'assets/docs/sudbury/Sudbury_Water_Mains_Notebook_and_Memo_Ruibin_Jin_Yao.ipynb', size: '945 KB',
        preview: 'assets/docs/sudbury/notebook-preview.html', note: 'Nine parts and the memo to the capital-planning meeting at the end' }
    ],
    images: [], links: [],
    related: ['s:data-science', 's:analytics', 'w:northgate', 'w:oecd-tax']
  },
  {
    id: 'oecd-tax', short: 'OECD tax regression', constellation: 'analytics', star: [0.64, 0.90], magnitude: 0.85,
    title: 'Predicting tax revenue across 141 economies',
    when: '', org: 'Hult International Business School · Data Science & Machine Learning',
    context: 'The OECD’s Global Revenue Statistics, published on the World Bank’s Data360 platform: tax revenue for 141 economies, broken down into 63 kinds of tax.',
    objective: 'Predict how much of GDP each kind of tax raises in a country, and test whether the models work on countries they have never seen.',
    role: 'Individual: the data cleaning, the features, the models and the write-up.',
    approach: [
      'Cut about 2.06 million raw rows down to a modelling table of 11,932 rows (141 countries, 63 tax categories, 2023–2024)',
      'Features: log GDP, whether the country has state, local and social-security levels of government, EU membership and the tax category',
      'Split by country, not by row (112 countries to train, 29 to test), so no country appears on both sides',
      'Ten regression models, from a baseline and linear regression to support vector regression, gradient boosting and LightGBM, compared on R², MSE and MAE, then checked with grouped cross-validation'
    ],
    tools: ['Python', 'pandas', 'scikit-learn', 'LightGBM'],
    insights: [
      'The target is hard: 39% of values are zero and the distribution is very skewed, so a country-level split gives a more honest score than a random one'
    ],
    results: [
      'Best model: support vector regression, R² 0.80 on the 29 unseen countries (linear regression 0.70)',
      'Grouped cross-validation gives it a mean R² of about 0.70, a more realistic expectation for new countries'
    ],
    documents: [
      { title: 'The notebook', kind: 'Code', note: 'I can send it on request' }
    ],
    images: [], links: [],
    related: ['s:data-science', 's:analytics', 'w:sudbury']
  },
  {
    id: 'ml-cases', short: 'Breast cancer ML', constellation: 'analytics', star: [0.56, 0.50], magnitude: 0.85,
    title: 'Breast cancer diagnosis: fewer features, the same accuracy',
    when: '', org: 'Hult International Business School · Supervised Machine Learning',
    context: 'A case study on the Breast Cancer Wisconsin (Diagnostic) data: 569 tumours, each described by 30 measurements of the cell nuclei and labelled benign or malignant.',
    objective: 'Find out how many of the 30 measurements a classifier really needs, without letting the feature selection leak into the test.',
    role: '',
    approach: [
      'A stratified 80/20 split (455 tumours to train, 114 to test) and repeated 5 × 5 cross-validation',
      'Feature selection inside the pipeline, so it is redone in every fold: SelectKBest (F-test) and an L1-regularised (LASSO) logistic regression, plus their union and intersection',
      'The one-standard-error rule to prefer the simpler model when scores are statistically tied, and a dummy classifier as the floor'
    ],
    tools: ['Python', 'pandas', 'scikit-learn', 'matplotlib', 'Seaborn'],
    insights: [
      'The top models are statistically tied, so the simpler one wins: the LASSO model uses 7 measurements instead of 30 for 0.7 points less cross-validated accuracy'
    ],
    results: [
      'All 30 features: 97.4% cross-validated accuracy, 96.5% on the test set, AUC 0.996',
      'LASSO, 7 features: 97.4% test accuracy, AUC 0.997; SelectKBest, 18 features: 98.2% test accuracy with no false positives',
      'A dummy classifier scores 62.6%, the bar every model had to clear'
    ],
    background: [
      { text: 'The Breast Cancer Wisconsin (Diagnostic) dataset has 569 cases and 30 features computed from digitized images of fine-needle aspirates of breast masses — measures of the cell nuclei such as radius, texture, smoothness and concavity — each labelled malignant or benign. It was donated to the UCI Machine Learning Repository in 1995.',
        sources: [{ label: 'UCI Machine Learning Repository', url: 'https://archive.ics.uci.edu/dataset/17/breast-cancer-wisconsin-diagnostic' }] }
    ],
    documents: [
      { title: 'The notebook', kind: 'Notebook · Python', url: 'assets/docs/ml-cases/Breast_Cancer_Feature_Selection_Ruibin_Jin_Yao.ipynb', size: '1.6 MB',
        preview: 'assets/docs/ml-cases/notebook-preview.html', note: 'Exploration, KBest and LASSO feature selection, the models and the comparison' }
    ],
    images: [], links: [],
    related: ['s:data-science', 's:analytics', 'w:northgate', 'w:sunflower-intelligence']
  },
  {
    id: 'copperleaf', short: 'Copperleaf SQL case', constellation: 'analytics', star: [0.10, 0.56], magnitude: 0.8,
    title: 'Copperleaf Roasters: from a messy order sheet to a clean database',
    when: '', org: 'Hult International Business School · Managing Structured Data with SQL (BAN-0301)',
    context: 'A coffee roaster’s orders kept in one flat sheet: 145 rows covering 60 orders from 14 cafés, with the same facts typed again on every row. The case company is fictional.',
    objective: 'Find out why the totals did not agree, and redesign the data so that it cannot happen again.',
    role: 'Individual case.',
    approach: [
      'Traced a £27 gap in revenue to a single typing error (158 entered for 185)',
      'Normalised the sheet to third normal form: one fact in one place',
      'Used a SQL window function to keep only the latest version of each record'
    ],
    tools: ['SQL'],
    insights: ['Repeating a fact on every row is what made the error possible; in a normalised design the price is typed once'],
    results: ['A normalised database design and the SQL queries to rebuild the report from it'],
    documents: [
      { title: 'The case write-up', kind: 'Case · PDF', url: 'assets/docs/copperleaf/Copperleaf_Roasters_SQL_Case_Ruibin_Jin_Yao.pdf', size: '4.6 MB',
        preview: 'assets/docs/copperleaf/Copperleaf_Roasters_SQL_Case_Ruibin_Jin_Yao.pdf', note: '16 pages: every query and its result, from the flat sheet to third normal form' }
    ],
    images: [], links: [],
    related: ['s:data-science', 's:analytics']
  },

  // ── Strategy & consulting ──────────────────────────────────────────────────────────────────
  {
    id: 'duck-tours', short: 'Boston Duck Tours', constellation: 'strategy', star: [0.80, 0.74], magnitude: 0.85,
    title: 'Boston Duck Tours: the international guest’s journey',
    when: 'Spring 2026', org: 'Hult International Business School · Operations & Supply Chain Management',
    context: 'A brief from Boston Duck Tours: improve the experience of international guests, without multilingual tours or live translation, which the company had ruled out.',
    objective: 'Find where the journey breaks for an international guest and fix it with operational changes.',
    role: 'One of a team of four.',
    approach: [
      'Mystery shopping: tours from three departure points in April 2026, each scored on a 75-question form',
      'A customer journey map in eight stages, from booking to leaving, with an emotion score for each',
      'Root-cause analysis (5 Whys) of each pain point, including accessibility'
    ],
    tools: ['Mystery shopping', 'Customer journey mapping', '5 Whys'],
    insights: [
      'The low point is the wait before boarding (2 out of 10: twenty minutes outdoors in the rain) and the high point is the water (9 out of 10)',
      'Three of the four tours we took left late',
      'The company’s translation app, in nine languages, is never mentioned to guests, so the people who need it don’t know it exists'
    ],
    results: [
      'Recommendations: a standard framework, training and reviews for the narrators; build the translation app into booking, text messages, check-in and the narrator’s opening, with QR codes and messages before arrival; and raise the perceived value of the $65 ticket',
      'A client take-away document with the journey map and the root-cause analysis'
    ],
    background: [
      { text: 'Boston Duck Tours was founded in 1994 by Andrew Wilson. Its tours of Boston run in replicas of World War II DUKW amphibious vehicles; the fleet numbers 28 “Ducks”, carrying about 600,000 passengers a year.',
        sources: [{ label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Boston_Duck_Tours' }] }
    ],
    documents: [
      { title: 'The customer journey map', kind: 'Map', note: 'I can send it on request' }
    ],
    images: [], links: [],
    related: ['c:USA', 's:strategy']
  },
  {
    id: 'the-well', short: 'The Well on Maps', constellation: 'strategy', star: [0.40, 0.84], magnitude: 0.85,
    title: 'The Well Coffee House: why it ranks where it does on Google Maps',
    when: 'Nov 2026', org: 'Hult International Business School · Search & Maps',
    context: 'A field study of The Well, a café in East Boston: where it appears when people nearby search Google Maps, and why. Data collected from 30 October to 2 November 2026.',
    objective: 'Explain the café’s Maps ranking by Google’s three factors — relevance, distance and prominence — and say what would protect it.',
    role: 'Individual: searches, a visit, and interviews with the café’s marketing director and three customers.',
    approach: [
      'Searched “coffee shop” from several spots around the café and recorded the ranking and the competing profiles',
      'Compared The Well with the average of the top three on rating, number of reviews and photos',
      'Interviewed the director of marketing and three customers about how reviews come in'
    ],
    tools: ['Google Maps', 'Google Business Profile', 'Excel'],
    insights: [
      'The Well ranked first for “coffee shop” with a 4.8 rating, ahead of the top-three average of 4.63, but with 112 reviews against an average of 272: prominence is its weak point',
      'Reviews only come from social posts and a QR code: all three customers said they would leave one, and none had ever been asked',
      'The profile had no phone number, and the café is closed on Sundays'
    ],
    results: [
      'Recommendations: ask for a review at the counter, print the QR code on receipts, add photos of the room, add the phone number and Wi-Fi to the profile, and consider opening on Sundays'
    ],
    documents: [
      { title: 'The field notes', kind: 'Deck · PDF', url: 'assets/docs/the-well/The_Well_Google_Maps_Field_Notes_Ruibin_Jin_Yao.pdf', size: '6.9 MB',
        preview: 'assets/docs/the-well/The_Well_Google_Maps_Field_Notes_Ruibin_Jin_Yao.pdf', note: '18 slides: the ranking, the weak factor, the interviews, the action plan and the evidence' },
      { title: 'The ranking workbook', kind: 'Workbook · Excel', url: 'assets/docs/the-well/The_Well_Maps_Ranking_Workbook_Ruibin_Jin_Yao.xlsx', size: '28 KB',
        note: 'Relevance, distance and prominence scored against the top three' }
    ],
    images: [], links: [],
    related: ['c:USA', 's:marketing', 's:market-research', 'w:pollo-campero']
  },
  {
    id: 'pollo-campero', short: 'Pollo Campero: Search or Maps', constellation: 'strategy', star: [0.88, 0.36], magnitude: 0.85,
    title: 'Pollo Campero, East Boston: search or maps?',
    when: 'Nov 2026', org: 'Hult International Business School · Search & Maps',
    context: 'An audit of how the Pollo Campero restaurant in East Boston is found online: through Google search results or through Google Maps.',
    objective: 'Decide which channel is worth more to the restaurant, and what it should do first.',
    role: 'Individual: the keyword and Maps research, a store visit, three customer interviews and the deck.',
    approach: [
      'Search: eight keywords with about 1.17 million U.S. searches a month, the restaurant’s organic positions, and where it buys ads',
      'Maps: rankings from inside East Boston and from a search centred on Logan Airport, against the top three on reviews, rating and distance',
      'An expected-value comparison: value of a click × chance of winning it, per year, for each channel'
    ],
    tools: ['Google Search', 'Google Maps', 'Keyword Planner', 'Excel', 'PowerPoint'],
    insights: [
      'The website does not rank organically for any of the eight national keywords, only for two East Boston phrases; Campero buys ads on 10 of 15',
      'On Maps it beats the leaders on reviews (1,146 against an average of 496) and rating (4.2 against 3.67); what holds it back is distance (3.06 km against under 1 km)',
      'One limit stated in the deck: the weakest Maps ranking comes from a single Sunday scrape'
    ],
    results: [
      'Maps is worth about 1.4 times the website: about $2,300 a year in expected value against $1,700 ($5.86 a click against $0.26)',
      'Three ranked moves: test a 10 PM weekend close, keep the evening Maps ad and cut national web ads, and protect the page that already ranks'
    ],
    documents: [
      { title: 'The deck', kind: 'Deck · PDF', url: 'assets/docs/pollo-campero/Pollo_Campero_Search_or_Maps_Deck_Ruibin_Jin_Yao.pdf', size: '9.3 MB',
        preview: 'assets/docs/pollo-campero/Pollo_Campero_Search_or_Maps_Deck_Ruibin_Jin_Yao.pdf', note: '22 slides: search, Maps, the value of a click, the three moves and the evidence' },
      { title: 'The search and Maps workbook', kind: 'Workbook · Excel', url: 'assets/docs/pollo-campero/Pollo_Campero_Search_and_Maps_Workbook_Ruibin_Jin_Yao.xlsx', size: '44 KB',
        note: 'Click-through studies, web and Maps data, reviews and the expected-value comparison' }
    ],
    images: [], links: [],
    related: ['c:USA', 's:marketing', 's:market-research', 'w:the-well']
  }
];
