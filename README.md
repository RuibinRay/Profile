# Beyond the Frame — the painted universe of Ray

The portfolio of **Edwin Ruibin (Ray) Jin Yao**, told as a walk through seven living Van Gogh-style paintings.

> Every journey adds another brushstroke to who I am.

- **The film:** `index.html` — a scroll-driven journey in seven chapters. **Play the film** scrolls it by itself (`assets/js/cinema/play.js`); holding the picture button, or the P key, shows the photograph a painting was made from (`photograph.js`).
- **The plain portfolio:** `portfolio.html` — the same content on one ordinary, fast page (the film's *View portfolio* and *Skip to the portfolio* go here).
- **Storyboard:** [`docs/STORYBOARD.md`](docs/STORYBOARD.md) — every chapter, camera move and transition, in words.
- **What the cinematic rebuild changed:** [`docs/CINEMATIC-REBUILD.md`](docs/CINEMATIC-REBUILD.md); the image-quality audit is [`docs/ASSET-AUDIT.md`](docs/ASSET-AUDIT.md).

Plain HTML, CSS and JavaScript modules. No build step, no framework, no backend, no trackers. Three.js and GSAP are in `assets/vendor/`; everything you'll want to change lives in `data/`.

---

## What's on the site

| Chapter | Address | What it is | Content comes from |
|---|---|---|---|
| 1. Enter the Painting | `#home` | The name over the night ocean; the camera pushes into a star. | `data/site.js` → `profile` |
| 2. Where My Story Begins | `#about` | Three cultures, three languages, school, what drives me; the full biography opens from here. | `data/site.js` → `about`, `education`, `profile.languages` |
| 3. My Journey | `#experience` | Every job, school and milestone as a lantern on one golden stroke. Something still ahead is an unlit lantern. | `data/journey.js` |
| 4. Gallery of Creations | `#projects` | Every project as a framed canvas, and five planets that open the worlds below. | `data/work.js` |
| 5. Finance, Business Analytics and AI | `#energy` | Company models, data projects and AI tools as stops on one line across the golden field. | `data/work.js` |
| 6. My Palette of Skills | `#skills` | Skills as brushstrokes: tools and the work where each shows. Languages and certificates. | `data/palette.js`, `data/site.js` → `certifications`, `coursework`, `awards` |
| 7. Beyond the Horizon | `#contact` | Every painted star is a button for one way to get in touch, then the invitation. | `data/site.js` → `links` |

**The worlds** are pages of their own. The menu, the gallery and `portfolio.html` open them, from the one list in `assets/js/content/worlds.js`:

| Page | World |
|---|---|
| `websites.html` | Website World: every website I built, each with its own landscape; RAY[32] opens it |
| `finance.html` | Finance World: company forecasts and three-statement models |
| `data.html` | Data World: data, machine learning and automation |
| `games.html` | Pixel World: the games |
| `city/` | Game City: fifty small games, one building each |
| `explored.html` | The world I've explored: the atlas, places and photographs (`data/travel.js`, `data/gallery.js`) |

**Full views** open over the film and close back to where you were:

| Address | View |
|---|---|
| `#view/story` | the whole biography, At a Glance, education, résumé |
| `#view/timeline` | the full journey with filters by kind and year |
| `#view/atlas` | the interactive world map, statistics, year filter, replay, photo albums |
| `#view/projects` | every project, with search and filters by field (`#view/projects.finance` opens it filtered) |
| `#view/credentials` | languages, tools, certificates with their verification links, coursework, awards |

**Detail links** are the ones the first site used, so old links keep working on both pages: `#projects/<id>` (a case study), `#world/<CODE>` (a country), `#experience/<id>` (a journey entry), `#skills/<id>` (a colour of the palette), `#memories/<album>`.

---

## The games page (`games.html`)

At the end of the featured websites in the gallery hangs a small **pixel planet** with a land for each game. It turns by itself, can be spun by dragging, and a click (or the button) opens `games.html`: a pixel world to scroll through, one land per game (Shattered Worlds, MoonKeeper, Blood of the North, Neo Earth 2226), each with its title screen, what it is, and Play and Code links. As the page is scrolled the landscape and its colours change by a dither that climbs the screen, the interface takes the new world's accent colour, and a small traveller walks along the bottom. Also reached from the menu and from the plain portfolio.

- `games.html` holds the words and links (it reads as a plain list without JavaScript). To add a game, copy a `<section class="screen world">`, give it a `data-world`, and add a scene of that name.
- `assets/js/pixel/scenes.js`: the landscapes, drawn in code in true pixels. `pixel-kit.js`: the 5 × 7 pixel font and the planet (its lands and colours are `BIOMES`). `games.js`: the scrolling. `assets/css/games.css`: the look.
- Screenshots: `assets/media/games/` (made with `tools/prepare_media.py`).
- A game's companion site (MoonKeeper: Beyond Earth) is shown the same way as trailers: a `<div class="reel">` of screenshots that link to it, plus a *Showcase site* button.
- Trailers: `assets/media/games/video/`, an MP4 and a poster frame each, shown in a `<div class="reel">` inside a world's section. They load only when played. Keep each file under 50 MB (GitHub's limit for a comfortable push); the Shattered Worlds trailers are re-encoded from their 1080p60 masters to stay under that.
- **The way in and out** (`assets/js/pixel/pixel-wipe.js`): pressing the planet or *Enter the pixel world* makes the planet grow while big square pixels close in on it like an iris, each flashing a world's colour; the games page then opens the same way from its centre. The links back to the portfolio close the same way. The browser's Back button shows the page uncovered.
- **The mouse leaves pixels behind it** on the games page (`assets/js/pixel/pixel-trail.js`): squares the size of the world's own pixels, in the colour of the world on screen, that drift down and go out in three steps; a press throws a ring of them.
- **The mouse pointer is pixel art** on the games page and over the planet: an arrow, a pointing hand over anything that can be pressed, an open hand over the planet (`assets/img/cursors/`, drawn by `tools/make_cursors.py`).
- Nothing on the page is downloaded from elsewhere, and none of it needs WebGL.

### Game City (`city/`)

After the four worlds, Pixel World has a fifth screen: **Game City**, a city of fifty small 2D games (puzzles, stories, arcade, rhythm and strategy) in five districts, one for each world plus a plaza in the middle. Its own page is `city/index.html`; the plan for all fifty games, and the order they will be built in, is `docs/GAME-CITY-PLAN.md`.

- **Open so far (15 of 50):** Star Catcher, Planet Spin, Pixel Painter, Circuit Rewire, Neon Runner, Memory Shards, Soft Landing, Cargo Crawler, Last Shift, Rune Square, Saga Hall, King’s Table, Signal Junction, Metro Builder and Case 2226. The rest stand in scaffolding. A game opens when its line in `city/data/games.js` gets `status: 'open'`.
- **A game** is a folder `city/games/<id>/`: `index.html` (written by `node tools/city-new-game.mjs <id> "<controls>"`), `game.js` (the game, as a plain object) and `data.js` (levels, story and tuning numbers). Every game is drawn in code on a 320 × 180 canvas.
- **The kit** (`city/kit/`): `shell.js` runs a game (clock, keys / mouse / touch, title, pause and result screens, save, best score), `puzzle.js` gives puzzles a level list, undo and reset, `story.js` runs stories from data, `draw.js` has the pixel font and sprites, `sfx.js` the synthesised sounds and the city-wide mute. Each file's opening comment says how to use it.
- **City Pass:** finishing a game (all levels, an ending, or a target score) stamps it; stamps are kept in the browser (`city:pass`) and shown on the city page.
- **Checks:** `node tools/city-check.mjs` plays every game without a browser: a random-input run, then each game's own solver, branch walker or bot. Run it after changing a game or its data.

- **The registry**, `city/data/games.js`: the districts (name, colours) and the fifty games (number, name, district, kind, phase, one-line description, `status`). Both pages are drawn from it. When a game is finished, put its page in `city/games/<id>/` and set its `status` to `'open'`: its building loses its scaffolding and lights up, and its card becomes a link.
- **The buildings**, `assets/js/pixel/city-draw.js`: one per game, drawn in code. The kind of game picks the building (puzzle: tower, story: house, arcade: arcade, rhythm: bell tower, strategy: hall), its number seeds the size, the district gives the colours. Unbuilt games stand in scaffolding, some with a crane.
- **The clickable city** on the games page (`games.js`): a window onto the whole street that pans along it by itself, faster toward the edge you point at. Pointing at a building names it; clicking it opens the city at that building's card.
- **The way in and out**, `assets/js/pixel/city-wipe.js`: the city zooms toward the point clicked while a skyline of big pixel towers in the districts' colours rises and lights its windows, then the next page opens as the towers sink. The links back to Pixel World use it too.
- **The city page** (`city/city.js`, `city/city.css`, on top of `games.css`): the night city behind it (the `game-city` scene in `scenes.js`), a map of the whole street (click a building to find its card), filters by kind, a section per district with a card per game, and a small window for a building still being built.

## Editing your content

Open a file in `data/`, change the text, save, refresh. Both pages read the same files.

Three rules the site follows:

1. **Empty means hidden.** Any `''` or `[]` is left off the public site.
2. **Draft view shows what's missing.** Add `?draft` to the address to see every empty field as a note, plus the atlas editor (on the plain portfolio) and the paintings still to supply (on the film).
3. **Nothing is invented.** Every fact came from you. Counts on screen (projects, lanterns, countries, photographs, certificates) are computed from the data files.

The data files are the ones from the first site and are documented at the top of each: `site.js` (profile, links, about, education, awards, certificates, coursework), `journey.js`, `work.js`, `palette.js`, `travel.js`, `gallery.js`. `world.js` and `regions/` are generated map data; don't edit them.

Two things changed in the data for this version:

- `profile.tagline` is now *Building Beyond the Horizon.*
- `palette.js` has a tenth colour, **Web & creative development**. Its tools and projects are the ones already listed on the Digital Creations case studies in `work.js`.

### Linking things together

Projects, journey entries, countries and skills point at each other with short references in their `related` (or `seenIn`) lists: `'j:<id>'` a journey entry, `'w:<id>'` a project, `'c:<CODE>'` a country, `'s:<id>'` a skill. Add a reference and the link appears in both places.

### Adding a project, a journey entry, a country, photos, a certificate

Exactly as before; the comments at the top of each data file have the fields. In short:

- **Project:** copy an entry in `data/work.js`. `featured: true` with a `cover` screenshot makes it one of the large canvases in chapter 5; every project appears on its field's wall and in the index.
- **Journey entry:** copy an entry in `data/journey.js`. `upcoming: true` draws it as an unlit lantern.
- **Country:** add it to `countries` in `data/travel.js` with `status: 'visited'` (or `home`, `current`, `wishlist`). Only `home`, `visited` and `current` are lit on the globe and listed. A country that isn't in the file is never shown as visited.
- **Photos:** upload to `assets/photos/<COUNTRY>/<place>/` on GitHub, or prepare them in three sizes with `python3 tools/prepare_media.py <photo> assets/media/<folder>/<name>` and list them in the data file.
- **Certificate:** add it to `certifications` in `data/site.js`; `url` is the issuer's verification page.

---

## The paintings

The paintings go through two steps, and the three folders are kept apart:

| Folder | What it holds |
|---|---|
| `tools/source/paintings/` | the paintings exactly as supplied (1376–2000 px wide); never changed |
| `tools/masters/` | 3840 px masters and 2048 px close-ups, made by `tools/upscale_paintings.py` with AI super-resolution (Real-ESRGAN), colour-locked to the supplied files |
| `assets/paintings/` | the optimised versions the site loads, made by `tools/prepare_paintings.py` from the masters |

What `assets/paintings/` contains for each painting:

| File | Used for |
|---|---|
| `<id>-3840.avif`, `<id>-2560`, `<id>-1280`, `<id>-640` (`.avif` and `.webp`) | the painting, for large screens down to thumbnails; the film picks the size and format the screen needs |
| `<id>-detail-<name>` (`.avif`, `.webp`) | a 2048 px close-up of a region the camera enters (a star, the tunnel) |
| `<id>-fill1-…`, `<id>-fill2-…` | what is behind the near layer and behind the middle layer, painted in by an inpainting model (LaMa); transparent wherever the painting itself already shows it |
| `<id>-auxa.png` | red and green: the direction the paint flows; blue: depth |
| `<id>-auxb.png` | red: the near layer's matte; green: the middle layer's matte; blue: depth with the near layer removed |
| `<id>-auxc.png` | red: where wind moves things; green: water; blue: sky |
| `<id>-bg-1280`, `<id>-fg-1280.webp` | the two flat layers of the lighter, no-WebGL stage |
| `manifest.json` (and `assets/js/cinema/manifest.js`) | sizes, formats, layer depths, close-up regions, colours, a tiny blurred preview, the wall label, the photograph it was painted from, and hand-placed anchor points (stars, the tunnel's end, the sun) that cameras and portals aim at |

The ocean of the first and the last chapter is put together from two supplied pictures: the empty night ocean (`ocean-back.png`) and the figure on his log on a transparent ground (`ocean-element.png`), laid in at the position given in `PAINTINGS`. The element is that painting's near layer and the empty ocean is what is behind it. Other versions that were supplied are in `tools/source/paintings/ocean-alternates/`.

Depth comes from Depth Anything V2 (small). None of the three models is in the repository; the top of each script has the commands to fetch them and set up Python. [`docs/ASSET-AUDIT.md`](docs/ASSET-AUDIT.md) records what the assets were, what was done and what the limits are.

### Adding or replacing a painting

1. Put the image in `tools/source/paintings/` (16:9, as large as you have: a larger original always beats the upscaler).
2. Add an entry to `PAINTINGS` in `tools/prepare_paintings.py`: an `id`, the title and label for its wall card, `alt` text, the photograph it was painted from (optional), a few `anchors`, the depths where its near and middle layers begin, and any close-up regions.
3. Run `tools/upscale_paintings.py`, then `tools/prepare_paintings.py`. They write the master, the images and the manifest.
4. Give the painting a shot in `assets/js/cinema/storyboard.js`: which chapter, where the camera looks and how it gets there. `docs/STORYBOARD.md` explains the vocabulary.

**Still to supply:** paintings of Costa Rica and Boston for chapter 2 (`AWAITING` in `storyboard.js`). Until then that chapter uses the flying house and the blossom tree, with your real photographs of the three places in its windows.

---

## How the film works

```
assets/js/cinema/
  storyboard.js     the film as data: chapters, cameras, transitions (one unit = one screen of scroll)
  engine.js         one GSAP ScrollTrigger scrubbing one master timeline; text "beats"; travel between chapters
  stage-gl.js       the WebGL stage (Three.js): the painting shader, motes in the air, quality tiers
  shaders.js        GLSL: three depth layers, focus, wind and water, close-ups, the seven transitions, the brush's strokes
  brush.js          the painter's brush: always on screen, writing the words, painting, riding the brush transitions
  paint-text.js     words written line by line: measures a text's lines and gives each a strip of brush-edged mask
  brush-motifs.js   what the brush paints, where and when: Van Gogh's swirls, halos, wheat, petals, eddies, stroke by stroke
  formats.js        AVIF or WebP, and which file of a painting to fetch
  clips.js          transition clips that are installed (generated)
  globe.js          the painted globe of the first version's world chapter (not on stage since that became explored.html)
  stage-lite.js     the lighter stage: layered images, CSS transforms and clip-paths, no WebGL
  view.js           camera maths shared by both stages
  manifest.js       the paintings (generated)
  chrome.js         top bar, menu, progress stroke, wall label, pause
  panels.js         the full views and the detail routes
  project-index.js  the searchable project list (also used by the plain portfolio)
  chapters/*.js     one small file per chapter: its words, controls and scroll behaviour
  main.js           chooses a stage and puts it together
assets/js/content/  the content components from the first site (case studies, atlas, timeline, palette,
                    certificates, contact, star chart), shared by the film's panels and portfolio.html
assets/js/portfolio.js   the plain portfolio
assets/css/         content.css (components) · cinema.css (the film) · portfolio.css (the plain page)
```

- **Everything is a function of the scroll position.** *Play the film* only moves the scroll position for the visitor (any wheel, touch or key takes it back), so scrolling back reverses every camera move, transition and piece of text.
- **The painter's brush.** A paintbrush goes through the whole film. It writes every heading and paragraph, line by line, as they appear (and the name on the first screen when the page opens); it paints Van Gogh-style strokes (the vortex of the sky, rings of light round the stars, the moon and the sun, wheat, petals, eddies) into each painting; it paints the golden stroke of the journey and lays the colours of the palette; and it rides the brush and pour transitions. Scrolling back lifts the paint and the words off again. What it paints and when is in `brush-motifs.js`; the table is in `docs/STORYBOARD.md`.
- **Three stages, one film.** WebGL on capable screens. The lighter stage on phones, small touch screens, low-memory devices and when WebGL 2 is missing; it is also where the WebGL stage hands over if it cannot keep up after stepping its resolution down twice. All content is the same in all three.
- **Reduce motion.** Every device gets the full film at first. **Calm version** in the menu switches to the **gentle film**: the same WebGL paintings, with the paint still flowing, but the camera never flies in or swings round and one painting fades into the next. On phones and low-power devices it is the calm stage (still pictures, plain cross-fades). A gold **Play the full film** button in the top bar, in the menu and on the first screen switches everything on; the choice is remembered in that browser (`localStorage` key `rjy.motion`), and the button then reads **Calm version**.
- **Memory.** Only the paintings on stage and their neighbours hold textures (at most four; at the 3840 px size, only the one ahead in the direction of travel); the rest are released. Pixel ratio is capped at 1.75. Decoded pictures go to the graphics card one per frame, never a whole painting's bundle at once (all at once only behind the curtain of a jump). The world map and globe are built at the visitor's first pause, or as chapter 4 approaches.
- **No blur behind the words.** Text over the paintings stands on dark glass without a frosted blur: a blur over a painting that moves every frame has to be redone every frame, and it was the main cause of stutter (see `docs/CINEMATIC-REBUILD.md`).
- **Pause.** The round button in the top bar stops everything that moves by itself (remembered in that browser; the project list and the plain portfolio follow it). Scrolling still works. The RAY[32] prism on the portfolio has a pause button of its own.
- **Not trapped.** The menu, the chapter marks on the progress stroke, the previous / next arrows, *View portfolio* and *Skip to the portfolio* are always available; far jumps cut behind a short curtain rather than fast-forwarding the film.

### Transition clips

Any transition can be played from a short generated video instead of the shader: `tools/transition_frames.py` writes each transition's start and end frame, a video generator turns a pair into a clip, and `tools/prepare_transition.py` cuts the clip into frames the film scrubs with the scroll. [`tools/transitions/README.md`](tools/transitions/README.md) has the steps and prompts. None is installed yet.

### Address options, for testing

| Add to the URL | Effect |
|---|---|
| `?draft` | marks what is still to add |
| `?lite` | the lighter stage |
| `?calm` | the calm (still) stage |
| `?gl` | force the WebGL stage with every camera move, whatever the device asks for |
| `?anygpu` | let the WebGL stage run even on software rendering (it normally hands over to the lighter stage) |
| `?why` | shows which stage is running, at what quality, and why |
| `?webp` | pretend the browser cannot show AVIF (tests the WebP files) |
| `?step` | no scroll smoothing: the film is exactly where the scrollbar is |
| `?nobrush` | the film without the painter's brush (words fade in as before) |
| `?nointro` | skip the brush writing the name when the page opens |

In the console, `RJY.film.engine.travel(12.5)` jumps to a moment and `RJY.film.stage.info()` reports the stage.

---

## Previewing on your computer

The film uses JavaScript modules, which browsers only load from a server. In this folder:

```bash
python3 -m http.server 8000
```

then open http://localhost:8000.

## Publishing on GitHub Pages

The site lives in a repository named **`Profile`** and is served at **`https://ruibinjin.com/`** (the old address, `https://ruibinray.github.io/Profile/`, redirects there). Every push to `main` goes live in a minute or two.

The custom domain is the `CNAME` file in the root (one line, `ruibinjin.com`) plus **Settings → Pages → Custom domain**. DNS is at Cloudflare: four `A` records on `ruibinjin.com` to GitHub Pages (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and a `CNAME` on `www` to `ruibinray.github.io`, all set to *DNS only* (grey cloud) so GitHub can issue the HTTPS certificate. Do not delete the `CNAME` file.

To set it up again from nothing:

1. Create a public repository named `Profile` and push this folder to its `main` branch (keep the empty `.nojekyll` file).
2. **Settings → Pages → Build and deployment:** *Deploy from a branch*, `main`, `/ (root)`.
3. After a minute or two it is live.

All paths are relative, so the site also works from another repository name or from a user site (`ruibinray.github.io`). These mention the address and should be changed if it moves: `<link rel="canonical">`, the `og:` tags and the JSON-LD `url` in `index.html`, `portfolio.html`, `games.html`, `city/index.html` and each `city/games/*/index.html` (and the template in `tools/city-new-game.mjs`), `meta.siteUrl` in `data/site.js`, `sitemap.xml`, `robots.txt`, and the links in `404.html` (which are absolute from the domain root). `meta.repo` in `data/site.js` tells the site where to look for photos uploaded to `assets/photos/`.

After changing code, change the `?v=` number on the `<link>` and `<script>` lines of both pages so browsers fetch the new files.

Never commit passwords, API keys or anything private: the repository is public.

---

## Accessibility and performance

- Real headings (`h1` on the name, an `h2` per chapter), a skip link to the plain portfolio, visible focus, links and buttons throughout. Gallery canvases, lanterns and country names are ordinary links; one reached with the keyboard is brought to the middle of the screen.
- Dialogs trap focus and close with Esc. The chapter name is announced when it changes.
- *Calm version* in the menu gives the gentle film (or the calm stage on phones), with a visible switch back to the full film; the pause button stops all self-moving paint.
- The contact stars are real links with spoken names ("Instagram: @… (opens in a new tab)"), reached in order with the keyboard, each with a visible focus ring.
- Text over the paintings sits on a pool of night and the stage dims behind it.
- Project screenshots are shown as they are, never repainted.
- First visit, desktop: the page, fonts, GSAP and Three.js, then one painting (about 1 MB at 2560 px, 1.7 MB at 3840 px) and its motion map; later paintings load a chapter ahead. Phones never load Three.js.

## Credits

- Paintings: Van Gogh-style scenes from my own photographs, and a Starry Night ocean scene after Vincent van Gogh.
- [three.js](https://threejs.org) (MIT) and [GSAP](https://gsap.com) with ScrollTrigger (GreenSock standard licence); notices in `assets/vendor/LICENSES.txt`. `tools/build_vendor.sh` refreshes them.
- Masters enlarged with [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) (BSD-3-Clause), depth maps made with [Depth Anything V2](https://github.com/DepthAnything/Depth-Anything-V2) (small), hidden areas painted in with [LaMa](https://github.com/advimman/lama) (Apache-2.0); all three run locally.
- Fonts: [Fraunces](https://github.com/undercasetype/Fraunces), [Instrument Sans](https://github.com/Instrument/instrument-sans), and a subset of [Noto Serif SC](https://github.com/notofonts/noto-cjk), SIL Open Font License.
- Country borders, provinces and cities: [Natural Earth](https://www.naturalearthdata.com/) (public domain). Map code: d3-geo, d3-zoom, topojson-client (ISC). Flags: [flag-icons](https://github.com/lipis/flag-icons) (MIT).
