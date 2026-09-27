# Interaction QA

Release-readiness pass over the **production build**, exercised in a real
browser against the Pages-like static server (`npm run serve`,
<http://localhost:4180>), in English and French, in both themes.

Last run: **2026-09-26**, commit before this pass `db66506`.

A row is `PASS` only if it was actually exercised. Anything that could not be
verified says so and says why.

---

## Totals

| | Count |
| --- | --- |
| Prerendered pages crawled | 49 |
| Public routes in the sitemap, each fetched | 46 (all 200) |
| Anchors inspected | 939 |
| Buttons inspected | 333 |
| Internal links resolved against files on disk | 811 |
| External / mailto / tel links checked | 77 / 2 / 2 |
| Asset references resolved (img, srcset, css, fonts, masks) | 677 |
| Viewports exercised | 9 |
| **Defects found** | **6** |
| **Defects fixed** | **6** |

---

## Defects found and fixed in this pass

| # | Where | Problem | Fix |
| --- | --- | --- | --- |
| 1 | Mobile menu, every phone width | The sheet rendered as a **112px strip showing only "Home"**. `.header` carries `backdrop-filter`, which makes it the containing block for `position: fixed` children, so the panel's `inset: 64px 0 0` resolved against the 64px header instead of the viewport. | The panel now renders as a sibling of `<header>`, not inside it. Full height (780px at 390×844), all four links visible at 76px each. |
| 2 | Mobile menu | Page scroll was locked like a modal but focus was **not** trapped — 30 controls behind the sheet stayed tabbable while being unreachable by scroll. | Real focus trap (Tab and Shift+Tab wrap inside the panel), plus `role="dialog"`, `aria-modal="true"`, `aria-label`. |
| 3 | Mobile menu | Language and theme controls appeared **twice on screen at once** — the header row stays visible above the sheet and the sheet repeated them. Two controls with the same accessible name. | Removed the duplicates from the sheet; the header keeps them. |
| 4 | `/work` filters | Filters used `replace`, so browser **Back left `/work` entirely** instead of undoing the filter. | Filters now push a history entry. Back/Forward step through filter states. |
| 5 | 404 page | Emitted `canonical` and `hreflang` for `/404` and `/fr/404` — URLs that do not exist — on a page already marked `noindex`. | `renderHeadTags` omits canonical and alternates when `noindex`; the client effect removes a stale canonical on SPA navigation to a 404. |
| 6 | Phone landscape (844×390) | **No complete project card fitted** above the fold; header plus index heading consumed the 390px of height. | Short-landscape rule: compact heading, 16:9 cell. Three cards now fit. |

Also raised in passing: the two contact **Copy** buttons were 36px tall and are
now 44px.

---

## Editorial order

Required order, verified in the rendered pages:

| # | Project | Homepage | /work |
| --- | --- | --- | --- |
| 1 | Padel Reels | ✓ | ✓ |
| 2 | Frigotechnique | ✓ | ✓ |
| **3** | **Padel Photography** | **✓** | **✓** |
| 4 | Mövenpick Spa | ✓ | ✓ |
| 5 | Safari Voyage | ✓ | ✓ |
| 6 | Castrol | ✓ | ✓ |

Padel Photography opens its own gallery at `/work/padel-photography`, uses its
optimized cover (`shoot/padel-02`), and is a separate record from Padel Reels —
19 photographs and no videos, against 4 videos and no gallery. It leads the
Photography category and appears in neither video category. Locked by tests.

---

## Route matrix

| Group | Routes | Result |
| --- | --- | --- |
| Sitemap routes, direct fetch | 46 | **PASS** — all 200 |
| Nested direct refresh (`/work/<slug>`, `/fr/work/<slug>`) | all | **PASS** |
| Trailing slash (`/work/`, `/fr/work/`, `/work/padel-reels/`) | 4 | **PASS** — 200 |
| Unknown paths (`/nope`, `/fr/nope`, `/work/nope`, `/fr/work/nope`) | 4 | **PASS** — 404 status, 404 page |
| Legacy pages (`/Gallery.html`, `/pas.html`) | 2 | **PASS** — 200 |
| Archived projects, EN + FR | 8 | **PASS** — 404 both locales |
| Archived in sitemap / nav / filters / prev-next | — | **PASS** — absent |
| Filter URLs (`?format=16-9`, `9-16`, `photography`) | 3 | **PASS** |

Archived and confirmed unavailable: `sos-childrens-villages`,
`arbi-bougamha-vertical`, `thabet-academy-vertical`, `selected-stills`.

---

## Controls

| Control | Expected | Result |
| --- | --- | --- |
| Logo → `/` | Home in current locale | PASS |
| Header nav: Work / About / Contact | Correct target, active state on Work | PASS |
| Skip to content | Reaches `#main`, visible on focus | PASS |
| Mobile burger | 44×44, `aria-expanded`, `aria-controls` | PASS |
| Mobile sheet: open / close / Escape | Opens full height, Escape closes | PASS |
| Mobile sheet: focus | Moves in on open, wraps on Tab and Shift+Tab, returns to burger | PASS (fixed) |
| Mobile sheet: scroll lock | Locked while open, restored on close | PASS |
| Hero CTA → `/work` | Index, both locales (`/work`, `/fr/work`) | PASS |
| Section CTA "View all work" | Index | PASS |
| Format filters | Correct counts (18 / 7 / 8 / 3), filled active state | PASS |
| Filters + Back / Forward | Steps through filter states | PASS (fixed) |
| Project cards (homepage, index, category) | Whole tile is the link, opens the right unique project | PASS |
| Clip selector — 7 videos (Nociceptol) | Every clip: active state, poster, title, `?video=` | PASS |
| Clip selector — 4 videos (Padel Reels) | As above | PASS |
| Clip selector — teardown | Previous embed unmounted, poster restored | PASS |
| Deep link `?video=05` + refresh | Correct clip selected | PASS |
| YouTube players | Poster + button, no embed until clicked, no autoplay sound | PASS |
| Vimeo players (Castrol, Bouchée Fine) | Embed built from numeric id, `dnt=1`, no autoplay, lazy | PASS — see note |
| Gallery thumbnails (19 + 21) | Open the lightbox at the right index | PASS |
| Lightbox: prev / next / wrap | 1 → back → 19; 19 → forward → 1 | PASS |
| Lightbox: Escape / close button / backdrop | All close it | PASS |
| Lightbox: focus | Trapped inside, returns to the thumbnail | PASS |
| EN/FR switch | Preserves route **and** `?video=` | PASS |
| Theme toggle | Toggles, label updates, persists (`ob:theme`), survives navigation | PASS |
| Email link | `mailto:omar.bougamha@gmail.com` | PASS |
| Phone link | `tel:+21658098724`, shown as `+216 58 098 724` | PASS |
| LinkedIn | `target="_blank"`, `rel="noopener noreferrer me"` | PASS |
| Copy buttons | 44px, copy without navigating | PASS (raised from 36px) |
| Signature | `role="img"` + name; not a link, not focusable, no handler | PASS |
| Request My CV | Absent — no button, no wrapper, no strings, no gap | PASS |
| Intro overlay | Ends `display:none`, `pointer-events:none`, `aria-hidden` | PASS |
| 404 recovery actions | Both links return to real pages | PASS |
| Keyboard: Tab / Shift+Tab / Enter / Space | Cards focusable, Space activates buttons, focus ring visible | PASS |

No control depends on hover alone. No cookie or consent banner exists.

Automated crawl found **no** placeholder `#` links, empty `href`s, links to old
`.html` pages, duplicate ids, nested interactive elements, buttons without an
accessible name, unintended disabled states, unsafe `target="_blank"`, missing
assets or broken first-party references.

---

## Viewport matrix — `/work`

| Viewport | Complete cards above the fold | Overflow | Targets < 24px | Clipped titles | Scroll |
| --- | --- | --- | --- | --- | --- |
| 2560×1440 | 12 / 18 | none | 0 | 0 | 1.9 screens |
| 1920×1080 | 8 / 18 | none | 0 | 0 | 2.6 |
| 1440×900 | 8 / 18 | none | 0 | 0 | 2.4 |
| 1024×768 | 6 / 18 | none | 0 | 0 | 3.1 |
| 430×932 | 4 / 18 | none | 0 | 0 | 3.2 |
| 390×844 | 4 / 18 | none | 0 | 0 | 3.3 |
| 375×667 | 4 / 18 | none | 0 | 0 | 4.2 |
| 320×568 | 1 / 18 | none | 0 | 0 | 9.2 |
| 844×390 (landscape) | 3 / 18 | none | 0 | 0 | 4.9 |

French at 390×844 matches English (4 cards, no overflow).

**Summary:** desktop **PASS**, tablet **PASS**, phone **PASS**, phone landscape
**PASS** (after fix #6). 320px is the one width that stays scroll-heavy: two
columns are unreadable there, so it falls to one landscape cell and shows one
complete entry. Accepted — legibility over count.

---

## Media and privacy

* Every `img`, `srcset` candidate, font, icon and CSS mask reference resolves
  to a file in the build — 677 checked, 0 missing.
* No camera originals, no `media/` paths, no intake records, no contact sheets
  and no QA artefacts are linked from any public page.
* No page loads a video embed before it is asked to.

---

## Console

Clicking through homepage → index → filters → a 7-clip project → clip switching
→ a photography gallery → lightbox → a Vimeo project → play produced **no page
errors and no unhandled rejections**. The only console entry is from the Chrome
extension driving the test (`No Listener: tabs:outgoing.message.ready`), which
is not site code.

---

## What could not be verified here

* **Third-party playback beyond this machine.** Both Vimeo players were opened
  and reached a ready state with correct durations (1:28 and 1:16), and every
  YouTube poster/button path was exercised. What cannot be verified from here is
  how those providers behave for a different visitor — another region, a
  blocking network, or a provider-side change. Availability is reported as
  observed on 2026-09-26 and nothing further is claimed.
* **The GitHub Pages source branch.** That setting lives on github.com and
  cannot be read from this machine. See `docs/RELEASE.md`.
* **Real iOS/Android browsers.** Testing was Chrome at phone viewports with
  touch-style interaction; no physical device was used.
