# Interaction QA

Release-readiness record for the **production build**, exercised in a real
browser against the Pages-like static server (`npm run serve`,
<http://localhost:4180>), in English and French, in both themes.

Last run: **2026-09-27**, covering the compact visual redesign. The previous
pass (2026-09-26, commit `98ed715`) is summarised at the foot of this file.

A row is `PASS` only if it was actually exercised. Anything that could not be
verified says so and says why.

---

## How the viewport numbers were measured

This machine's display is 1920×1080, so a browser window cannot give a 1080- or
1440-tall viewport, and Chrome refuses to size a window below about 500px wide.
Every measurement below was therefore taken with the built site loaded in a
same-origin iframe of the exact stated size: media queries, `svh`/`vh` units and
layout all resolve against the iframe box, so the layout being measured is the
real one. Cross-checked against the previous pass, which measured `/work` in the
browser window itself and produced identical counts.

**A "complete" entry is strict**: its poster, its title *and* its facts line
must all sit inside the fold. An entry whose bottom line is clipped does not
count.

---

## Density — before and after

| Viewport | Home before | Home after | /work before | /work after |
| --- | --- | --- | --- | --- |
| 2560×1440 | 3 | **6** | 12 | **15** |
| 1920×1080 | **0** | **6** | 8 | 8 |
| 1440×900 | 0 | 3 | 8 | 8 |
| 1024×768 | 0 | 3 | 6 | 6 |
| 430×932 | 0 | 4 | 4 | **6** |
| 390×844 | **0** | **4** | 4 | **6** |
| 375×667 | 0 | 2 | 4 | 4 |
| 320×568 | 0 | 2 | 1 | **4** |
| 844×390 (landscape) | 0 | 0 | 3 | 3 |

Supporting numbers at 1920×1080: hero height 602px → **371px**; homepage index
poster 580×435 → **385×217**; `/work` poster 429×322 → **429×241**; homepage
document height 4495px → **2456px**.

At 844×390 the homepage still shows no *complete* entry — 390px of height, less
a 65px header, cannot hold an identity block, a heading, a poster and two lines
of caption. The hero came down from 383px to 211px, so the heading and the top
of the first row are now on that first screen instead of nothing at all, and
`/work` shows three complete entries.

---

## Defects found and fixed in this pass

| # | Where | Problem | Fix |
| --- | --- | --- | --- |
| 1 | Header About / Contact | The links changed the address bar and **did not scroll**. A router push writes `#about` into the URL without moving the page, and the code was deliberately leaving hash links "to the browser's own behaviour" — which only exists for a navigation the browser itself made. | The router scrolls to the target and moves focus to it. |
| 2 | Same | Both `scroll-padding` on the page and `scroll-margin` on each target were declared; **they add up**, so a section landed 160px down instead of 80px. | One offset, on the scroll container. |
| 3 | Same | Clicking About while already at `#about` did nothing, so a reader who had scrolled away could not get back. | Keyed on the history entry, not just the path, so a repeat navigation scrolls again. |
| 4 | Project page, all formats | Crop marks were drawn on the full column rather than on the film, so a 360px vertical player had its marks **300px away from it**. | The width cap and the marks are on the same box. |
| 5 | Format cards | The three cards were **unequal heights** — sized by width, the 9:16 frame was half as tall again as the others and its card grew with it. | Sized by height; the width changes instead. |
| 6 | Contact | The signature fell into a row below both columns, leaving a screen-high hole under "Get in touch" and stranding the mark. | It closes the left column, level with the end of the contact list. |
| 7 | 320px phones | "VIEW ALL WORK" **wrapped onto two lines** inside its pill. | The label holds one line; the padding gives way. |
| 8 | Contact copy buttons | 44px tall but only **35px wide**. | 44px in both directions. |

---

## Editorial order (unchanged, re-verified)

| # | Project | Home | /work | /fr |
| --- | --- | --- | --- | --- |
| 1 | Padel Reels | ✓ | ✓ | ✓ |
| 2 | Frigotechnique | ✓ | ✓ | ✓ |
| **3** | **Padel Photography** | **✓** | **✓** | **✓** (Photographie de padel) |
| 4 | Mövenpick Spa | ✓ | ✓ | ✓ |
| 5 | Safari Voyage | ✓ | ✓ | ✓ |
| 6 | Castrol | ✓ | ✓ | ✓ |

Padel Photography remains a separate record from Padel Reels, leads Photography,
and appears in neither video category. Locked by tests.

---

## Controls

| Control | Expected | Result |
| --- | --- | --- |
| Header About / Contact | Scrolls to the section, clear of the sticky header | PASS (fixed) |
| Same link twice, after scrolling away | Scrolls back | PASS (fixed) |
| Format cards ×3, homepage | Whole card is the link; opens 16:9 / 9:16 / Photography | PASS |
| Format cards, category pages | Present on all three, correct locale routes | PASS |
| Format card counts | 7 / 8 / 3, matching the data | PASS |
| Homepage tiles ×6 | Six distinct projects, correct slugs | PASS |
| `/work` filters | 18 / 7 / 8 / 3, filled active state | PASS |
| Filters + Back / Forward | Steps through filter states | PASS |
| Clip selector — 7 videos (Nociceptol) | Each clip: one active, right title, `?video=NN` | PASS |
| Clip selector — 4 videos (Safari Voyage) | As above | PASS |
| Clip selector position | Beside the player ≥1040px, directly under it below | PASS |
| Player caps | 16:9 ≤900px and ≤72svh; 9:16 ≤360px | PASS |
| Crop marks | Aligned to the film, both formats | PASS (fixed) |
| Gallery lightbox (19 frames) | Opens at 1/19; prev wraps to 19; next wraps to 1 | PASS |
| Lightbox Escape / focus return / scroll unlock | All three | PASS |
| Mobile menu | Full height, 4 links, dialog semantics, focus trapped | PASS |
| Mobile menu Escape | Closes, focus back on the burger, scroll restored | PASS |
| EN/FR switch | Keeps route **and** `?video=`, updates `lang` | PASS |
| Theme toggle | Toggles, persists to `ob:theme` | PASS |
| Email / phone / LinkedIn | Correct values, `rel="noopener noreferrer me"` | PASS |
| Copy buttons | 44×44, real handler | PASS (size fixed) |
| Signature | `role="img"` + the name; not a link, not focusable | PASS |
| 404 | Real 404 status, two recovery actions | PASS |
| Accessible names | Every link and button on the homepage has one | PASS |

Static crawl of the build: **49 pages, 910 anchors, 280 buttons, 782 internal
links, 689 asset references, 77 external + 2 mailto + 2 tel**. No placeholder
hrefs, dead links, duplicate ids, nested interactive elements, unnamed buttons,
unsafe `target="_blank"` or missing assets.

One known finding remains, unchanged and documented: the crawler reports
`404.html :: /fr/404` as a dead link, because `404.html` is one file serving
both languages and there is no `/fr/404` file beside it. At runtime `/fr/nope`
correctly serves a French 404 — verified by fetch.

---

## Viewport checks

No horizontal overflow at any of the nine sizes. Smallest interactive target
27px (the language switch); no target under 24px. No clipped title in either
language. French at 390×844 matches English.

---

## Motion and the hero mark

The lens in the hero is a **drawing**, not a photograph, and carries no model
name, lens name or exposure numbers — see `heroVisual` in
`content/site.config.ts` for why, and for how to replace it with a real
photograph. It is `aria-hidden`, so it is not announced.

Its focus-pull runs once on arrival and is inside a `prefers-reduced-motion:
no-preference` block. The pointer drift is `usePointerDepth`, which already
declines to run for a coarse pointer, for reduced motion, and below 900px. The
static drawing is the design; nothing waits on the animation.

---

## What could not be verified here

* **Third-party playback beyond this machine.** Players were exercised to the
  point of loading, and nothing embeds before it is asked to. How YouTube and
  Vimeo behave for another visitor — another region, a blocking network, a
  provider-side change — is not observable from here.
* **Smooth scrolling as an animation.** The automated tab runs backgrounded, so
  `behavior: 'smooth'` never animates and `requestAnimationFrame` never fires.
  Landing positions were therefore measured with the scroll forced to instant;
  the choice between smooth and instant is one line and is not covered by a
  rendered check. (The original implementation used `requestAnimationFrame`;
  that is precisely why it does not any more — see Layout.tsx.)
* **Real iOS/Android browsers.** Phone widths were tested as viewports, with
  synthetic pointer events. No physical device was used.
* **The GitHub Pages source branch.** That setting lives on github.com.

---

## Previous pass — 2026-09-26

Six defects found and fixed: the mobile menu rendering as a 112px strip
(`backdrop-filter` on the header made it the containing block for its
`position: fixed` panel); that panel locking scroll without trapping focus;
language and theme controls duplicated on screen; `/work` filters using
`replace`, so Back left the page; the 404 page emitting `canonical` and
`hreflang` while `noindex`; and phone landscape fitting no complete card. All
six remain fixed — re-checked in this pass.
