# Handoff

A complete replacement for omar-bougamha.website. What follows is what changed,
what is live, what is deliberately still in review, and what only Omar can
answer.

---

## In one paragraph

The old site was one French page plus one `Gallery.html` holding thirty tiles,
almost all of them captioned with the same three strings. Those captions
described nothing. Resolving the ten YouTube ids against YouTube itself turned
those ten anonymous tiles into **five real projects** with real titles — a
five-episode podcast, a two-episode documentary series, and three single films —
all for the **Freesh** channel. Looking at the thirteen "portraits" showed that
none of them is a portrait: six are one drift meet, seven are a personal stills
selection. The new site is built on that, in English and French, with real
titles, real credits and alt text that describes what is actually in frame.

---

## Routes

Thirty-one HTML files, each prerendered with its own title, description,
canonical URL and `hreflang` pair.

| English | French | What it is |
| --- | --- | --- |
| `/` | `/fr/` | Hero, selected work, format selection, context, contact |
| `/work` | `/fr/work` | Every published project |
| `/work/16-9` | `/fr/work/16-9` | Horizontal film — editorial index |
| `/work/9-16` | `/fr/work/9-16` | Vertical film — portrait-first grid |
| `/work/photography` | `/fr/work/photography` | Shoots, each opening its own gallery |
| `/work/:slug` | `/fr/work/:slug` | 10 projects × 2 languages |
| `/404.html` | — | Served by GitHub Pages with a 404 status |

Plus `/Gallery.html` and `/pas.html` as legacy redirects, `/sitemap.xml`
(30 URLs — the 404 is excluded) and `/robots.txt`.

---

## Published work — 10 projects, 27 pieces

### Horizontal film (5)

Titles are listed as they are published. Where that title is Arabic, the site
shows it as the title and puts the translation underneath it.

| Published as | Also shown as | Contains | Production | Omar's role |
| --- | --- | --- | --- | --- |
| HADRA PODCAST | — | 5 episodes | Freesh | Camera, lighting, editing (varies by episode) |
| حكايات محاكم تونسية | Tunisian Court Stories | 2 episodes | Freesh | Camera, lighting |
| نطيح الأكباش - غرام و لا حرام ؟ | Ram Fighting — Passion or Sin? | 1 film | Freesh | Camera, lighting |
| الحقيقة الكاملة حول حل الترجي التونسي و هبوطو للقسم الثاني | Espérance de Tunis — The Full Story | 1 film | Freesh | Camera, lighting |
| قرى أطفال SOS تونس ... شنيا الحالة وشنوا يستحقوا ؟ | SOS Children's Villages Tunisia | 1 film | Freesh | Editing only |

Every one of the ten videos was confirmed live on YouTube on 2026-09-24. Each
episode's own published title appears in the project's playlist, and under the
player while it is the one selected.

**None of this work is presented as Omar's own.** Every project above is marked
`authorship: 'contributor'`, which produces both the visible credit line
("Two episodes produced and published by Freesh. Omar Bougamha contributed
camera and lighting.") and the Schema.org record, where Freesh is the
`producer` and `publisher` and Omar is a `contributor` with his roles.
Only the two photography projects, which are his own, claim `creator`.

### Vertical film (3 projects, 7 films)

| Project | Films | Production | Omar's role |
| --- | --- | --- | --- |
| Freesh — Vertical Films | 4 | Freesh | Editing on three, full camera/lighting/edit on one |
| Arbi Bougamha — Vertical Films | 2 | Arbi Bougamha | Camera, lighting |
| Thabet Academy — Vertical Films | 1 | Thabet Academy | Camera, lighting, editing |

### Photography (2 shoots, 13 photographs)

| Project | Photographs |
| --- | --- |
| Drift | 6 |
| Selected Stills | 7 |

### On the homepage

Six projects, in this order: HADRA Podcast, Drift, Tunisian Court Stories,
Freesh — Vertical Films, Ram Fighting, Selected Stills. Chosen to open on the
strongest verified work and to alternate formats.

**This is a provisional editorial choice, not a finding.** Reorder it by moving
lines in `featuredOrder` in `content/projects/index.ts`.

---

## In review — not published, not lost

Twelve records sit in `content/intake.ts`. Nothing in `app/` imports that file,
so none of it reaches a public page, the sitemap or the JavaScript bundle — and
a test enforces that. Their URLs return the real 404 page.

**Carried over from the old site:**

- **`reel-07.mp4`** — a real file, already processed, never published. Its
  poster carries the Thabet Academy brand mark, so it probably belongs with
  `reel-06`, but the old site recorded no role or equipment for it. *Needed:
  confirmation of what Omar did on it.* Then it is a three-line addition to
  `content/projects/thabet-academy-vertical.ts`.

**Named by Omar, no media supplied — counts and formats unverified:**

| Record | What was reported | What needs checking |
| --- | --- | --- |
| Padel (video) | One project, four reels | The count; that the files really are 9:16 |
| Frigotechnique | One video | The format; whether this is the client or the project |
| Nociceptol | "five or six" videos | The exact count; per-item format |
| Safari Voyage | Four videos | Formats may differ per item |
| Mövenpick | Project exists | Everything — count, format, role, year, and which Mövenpick |
| Bouchée Fine | One project, four videos, likely horizontal | The format; the accents |
| BTK (photo) | A shoot | What BTK is |
| Avène (photo) | A shoot | Brand, distributor, or agency? |
| Padel (photo) | A shoot | **Kept separate from the Padel video** — see below |
| Tennis (photo) | A shoot | Club, tournament, or personal series? |
| Mantu (photo) | A shoot | Spelling; who Mantu is |

**On Padel:** the two records have different ids and different slugs. A shared
word is not evidence that a video job and a photo job were the same commission.
Merge them into one mixed project only if the source files show they were —
`docs/EDITING.md` covers how.

---

## What Omar needs to confirm

Nothing below is published as a claim; each is either flagged or omitted.

1. **The phone number.** `+216 58 098 724` came from the old site's copy button.
   It looks real, but confirm it is the number to publish. (`content/site.config.ts`)
2. **The LinkedIn URL.** Carried over verbatim; the profile was not opened.
3. **The roles and equipment** on all ten videos and seven reels. Migrated
   faithfully from the old detail panels — but those panels were written once
   and never revisited.
4. **The Drift shoot.** The event name, organiser, date and camera are all
   unknown, so none is claimed. If Omar knows them, they slot straight into
   `content/projects/drift.ts`.
5. **The portrait.** `media/portrait/omar-bougamha.jpeg` is a real photograph of
   Omar from the old site and works well as a crop. It is a **temporary**
   choice; `docs/EDITING.md` has the four-step replacement.
6. **The English and French titles** for the five Arabic-titled projects. They
   are careful renderings, and the original is always shown alongside — but
   Omar's own wording would be better. Guest names appear only inside the
   original Arabic string; no Latin spelling of anyone's name is asserted.
7. **`reel-08`'s poster** has a grey mat baked into the source image, so it sits
   slightly apart from the other frames. Replacing that one JPEG and re-running
   `npm run media` fixes it.
8. **Captions.** The seven self-hosted films have no caption track. If Omar has
   `.vtt` files they would be a real accessibility gain.

---

## Design

**Focus / Frame / Exposure**, applied as three ideas rather than decoration:

- **Focus** — a soft-to-sharp resolve on the intro and on photographic reveals.
- **Frame** — the preview stage physically changes shape between 16:9, 9:16 and
  a contact sheet; images keep their own proportions everywhere.
- **Exposure** — the theme switch washes through the incoming ground colour.

Monochrome throughout: near-black, charcoal, graphite, warm photographic white.
No accent colour — focus rings and emphasis are carried by the foreground tone,
which also keeps contrast honest. Dark is the principal art direction; light is
a separate one, a warm printed page where images get a hairline frame and a
touch more contrast.

Type: **Instrument Serif** for display, **Archivo** for interface and body,
**JetBrains Mono** for technical labels. All three are SIL OFL, self-hosted,
Latin and Latin-Extended subsets only (173 KB total, ~86 KB per reader).
Arabic titles fall through to the reader's system font.

**No animation library.** GSAP, Lenis and Three.js were all considered and none
earns its weight here: the motion vocabulary is five CSS keyframes plus the Web
Animations API for the theme wash. Scroll behaviour is the browser's own, so
there is no second scroll system to fight.

---

## Behaviour worth knowing about

**The intro** runs once per session on the homepage, for about a second, as an
overlay on a hero that is already painted and already interactive. It is skipped
entirely for reduced motion, a backgrounded tab, a save-data connection, or a
device with two cores or fewer. Its markup is inert until JavaScript sets one
attribute, so it cannot cause a hydration mismatch or block anything.

**Video never loads until asked.** A listing page contains no third-party
iframe and sets no third-party cookie. Activating a player loads YouTube through
`youtube-nocookie.com`; self-hosted files use `preload="none"`. Every video also
carries a working external watch link.

**Previews** are 4-second muted loops, 56–266 KB. They start only on deliberate
hover or keyboard focus, never on touch, never under reduced motion, never on a
metered connection. Exactly one plays site-wide; it stops when it scrolls out of
view, when the tab is hidden, or when it is replaced.

**Format selection** differs by input. With a fine pointer, moving across an
option changes a shared preview stage and clicking goes straight in. On touch
the first tap selects and opens the preview inline under that option, with a
separate always-visible "Enter" link. No hidden gesture, and nothing essential
revealed only by hover.

**Multi-video projects** get a playlist, named for what it holds —
`EPISODES · 5`, `REELS · 4` — carrying a thumbnail and the published title of
every entry. It sits beside the player on a wide screen and **above** it on a
phone, as a snapping horizontal strip, so nobody has to scroll past a whole
player to discover that there are four more episodes. Switching tears the old
player down, swaps the poster, and updates `?video=02` so a specific episode
can be linked. **The metadata panel follows the selected entry** — so the
podcast can say "3 × Sony A7III" on the episodes that used three without
claiming it for the others. An invalid `?video=` value falls back to the first.

**Unknown facts render nothing.** Not "Lens —", not "Coming soon" — the row does
not exist. `npm run content:check` fails the build on an empty string where a
real value belongs.

---

## Verified in a browser

Checked on the production build served the way GitHub Pages serves it.

- All 31 routes return 200; unknown paths and draft slugs return 404.
- **No horizontal overflow** across 13 routes × 10 widths (320–1600px).
- No console errors on home, project, category and French routes.
- Lightbox: arrow keys, Escape, Tab trapped, focus returns to the exact
  thumbnail, scroll position preserved to the pixel.
- Theme: toggles, persists, locks against the system, `aria-pressed` and label
  both update, no flash of the wrong palette.
- Preview concurrency: focusing a second frame pauses the first; blurring
  removes the video element entirely.
- Every interactive element is a real link or button with an accessible name;
  no target below 32px; no `div` wired up as a control.
- One `<h1>` per page; header, main, footer and nav landmarks present; every
  image has alt text and explicit dimensions.
- Prerendered HTML contains no pre-hidden content, so the site reads fine with
  JavaScript disabled.
- No draft project data appears anywhere in the published bundle or HTML.

**Not verified here, and why:**

- **Reduced motion** — the harness cannot change the OS setting. The code path
  is exercised by tests and the CSS is written so content lands composed rather
  than merely un-animated, but it is worth one look on a real machine.
- **Real touch** — emulated only. The touch branch is driven by
  `(hover: hover) and (pointer: fine)`, which emulation reports correctly, but a
  real phone is the real test.
- **Lighthouse** — not run, so no score is claimed. Measured instead: HTML
  4.5 KB gz, CSS 7 KB gz, JS 103 KB gz (81 KB of it React + Router), one
  preloaded portrait, two preloaded fonts. Everything below the fold is lazy.
- **Live deployment** — everything was tested against the built output on a
  server that mirrors Pages. The push itself is Omar's to make.

---

## Files Omar will actually open

| File | For |
| --- | --- |
| `content/site.config.ts` | Name, title, location, contact, portrait, showreel |
| `content/projects/index.ts` | Which projects exist; homepage order |
| `content/projects/<slug>.ts` | One project |
| `content/intake.ts` | Work not ready to show |
| `content/i18n/en.ts`, `fr.ts` | Interface wording |
| `media/` | Original photographs and films |

`docs/EDITING.md` walks through each task with real examples.

---

## Commands

```bash
npm install
npm run dev              # http://localhost:5173
npm run content:check    # validate content on its own
npm run typecheck && npm run lint && npm run test
npm run build            # validate, bundle, prerender
npm run serve            # preview dist/ the way Pages serves it
npm run release          # build, then publish to the repository root
```

Then `git add -A && git commit && git push`.

---

## The original is safe

```bash
git checkout pre-redesign-snapshot
```

The complete working previous site, assets included, at the commit it was live
from. `legacy/original-site/` also holds the three HTML files for reading, and
`legacy/unused-assets/` the three icons nothing referenced.
