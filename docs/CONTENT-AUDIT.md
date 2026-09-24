# Content audit — the previous site

What was on omar-bougamha.website before the rebuild, where each fact came
from, and how confident we are in it. Everything published on the new site
traces back to a row in this document.

The original site is preserved in two places:

- **git tag `pre-redesign-snapshot`** (commit `fee8b63`) — the complete working
  site, assets included. `git checkout pre-redesign-snapshot` restores it.
- **`legacy/original-site/`** — the three HTML files as they were. These are
  reference copies: the images they point at have moved into `media/`, so they
  no longer render standalone. Use the tag for a working copy.

Confidence levels used below:

| Level | Meaning |
| --- | --- |
| **Verified** | Checked against a primary source — the repository files, or the live YouTube record. |
| **Probable** | Strongly supported by evidence, but not confirmed by Omar. |
| **Unverified** | Reported, not yet checked. Never published. |

---

## 1. What was there

| File | Role | Outcome |
| --- | --- | --- |
| `index.html` | French homepage: bio, three category tiles, contact | Replaced. Archived. |
| `Gallery.html` | All work: YouTube / Reels / Photo sections plus modals | Replaced. A small redirect page keeps its fragment links alive. |
| `pas.html` | Unlinked earlier draft of the homepage | Not carried forward — see §6. Redirects to `/`. |
| `Youtube1–10.jpg` | Video posters | Migrated → `media/video/posters/yt-01…10.jpg` |
| `Reel1–8.mp4/.jpg`, `Reel5.png` | Vertical films and posters | Migrated → `media/video/reels/` |
| `1–12.jpeg`, `14.jpeg` | Photographs | Migrated → `media/photography/`, renamed descriptively |
| `Omar.jpeg` | Portrait (3206×2595) | Migrated → `media/portrait/omar-bougamha.jpeg` |
| `Youtube.jpg`, `photo.jpg`, `reels.jpg` | Unused category icons | → `legacy/unused-assets/` |
| `CNAME` | Custom domain `omar-bougamha.website` | Untouched |

The homepage's three category tiles used **hot-linked Pinterest images**. Those
were never Omar's, so they are not carried forward; the new format selector
previews his own work instead.

---

## 2. Horizontal video — 10 videos, 5 projects

The old page showed ten tiles, every one captioned "Clip Musical - Production
complète" and every detail panel titled "Projet réalisé par Freesh". Neither
described the individual work.

Each `data-youtube-id` was resolved against YouTube's oEmbed endpoint on
**2026-09-24**. All ten are live, and all ten belong to the **Freesh** channel
(`youtube.com/@FREESH.`). The real titles group them into five actual projects:

| Old id | YouTube id | Published title | Project | Poster verified |
| --- | --- | --- | --- | --- |
| youtube-3 | `7NuuposBWxQ` | HADRA PODCAST #1 | `hadra-podcast` | ✅ SSIM 0.92 |
| youtube-2 | `24ufRpi1gnM` | HADRA PODCAST #2 | `hadra-podcast` | ✅ SSIM 0.92 |
| youtube-6 | `naxcXQjeeKE` | HADRA PODCAST #3 | `hadra-podcast` | ✅ SSIM 0.92 |
| youtube-5 | `5wVE03yeOuU` | HADRA PODCAST #4 | `hadra-podcast` | ✅ SSIM 0.93 |
| youtube-8 | `oYYh7VXvCcg` | HADRA PODCAST S02 #1 | `hadra-podcast` | ✅ SSIM 0.90 |
| youtube-7 | `kZO9d5Ou5p8` | حكايات محاكم تونسية EP1 | `tunisian-court-stories` | ✅ SSIM 0.94 |
| youtube-10 | `XaVtbrxw0wU` | حكايات محاكم تونسية EP2 | `tunisian-court-stories` | ✅ SSIM 0.93 |
| youtube-1 | `-Ok3x5VtmPo` | نطيح الأكباش - غرام و لا حرام ؟ | `ram-fighting` | ✅ visual match |
| youtube-9 | `aTsfwMZQx3A` | الحقيقة الكاملة حول حل الترجي التونسي… | `esperance-de-tunis-report` | ✅ SSIM 0.90 |
| youtube-4 | `H2bJOsHEuAM` | قرى أطفال SOS تونس… | `sos-childrens-villages` | ✅ SSIM 0.90 |

**Grouping evidence:** the episode numbering in the published titles. Five
titles read "HADRA PODCAST #1…#4" and "S02 #1"; two read "EP1" and "EP2" of the
same named series. That is a signal from the source, not an inference from
thumbnails. Confidence: **verified**.

**Roles and equipment** came from each video's detail panel in the old
`Gallery.html` and are recorded per episode, because they differ — episodes 1, 2
and S02 #1 credit editing as well as camera and lighting; 3 and 4 do not. The
SOS film credits **post-production only**, so the new project claims no camera,
lens or lighting for it at all. Confidence: **verified** (against the old file);
Omar should still confirm they are accurate.

**Titles in English and French** are renderings of the published Arabic titles.
Each project page also shows the original title verbatim under "Published as".
Guests' names appear only inside that original string — no Latin transliteration
of anyone's name is asserted.

**`yt-01.jpg` was letterboxed** 640×480 around a 640×360 frame. The build crops
it back to 16:9 automatically.

---

## 3. Vertical video — 8 files, 7 published, 3 projects

The old page showed seven tiles, all captioned "Reel Fashion - Défilé de mode".
None of them is a fashion show.

| File | Old id | Production credit | Omar's role | Project |
| --- | --- | --- | --- | --- |
| `reel-08.mp4` | reel-8 | Freesh | Editing | `freesh-vertical` |
| `reel-01.mp4` | reel-1 | Freesh | Editing | `freesh-vertical` |
| `reel-02.mp4` | reel-2 | Freesh | Editing | `freesh-vertical` |
| `reel-03.mp4` | reel-3 | Freesh | Camera, lighting, editing | `freesh-vertical` |
| `reel-04.mp4` | reel-4 | Arbi Bougamha | Camera, lighting | `arbi-bougamha-vertical` |
| `reel-05.mp4` | reel-5 | Arbi Bougamha | Camera, lighting | `arbi-bougamha-vertical` |
| `reel-06.mp4` | reel-6 | Thabet Academy | Camera, lighting, editing | `thabet-academy-vertical` |
| `reel-07.mp4` | — | — | — | **held in intake** |

**Poster correction.** `Gallery.html` paired reel 4 with `Reel5.png` and reel 5
with `Reel4.jpg`. That looked like a bug, so it was checked: first frames were
extracted from both videos and compared against both posters with SSIM.

| | `Reel4.jpg` | `Reel5.png` |
| --- | --- | --- |
| `Reel4.mp4` frame 1 | 0.08 | **0.64** |
| `Reel5.mp4` frame 1 | **0.60** | 0.08 |

The *pairing* was right; the *filenames* were misleading. Files are now named
after the video they belong to, and posters follow. Confidence: **verified**.

**`reel-07.mp4` (1080×1920, 53s)** exists in the repository but was never on the
live site, and no role or equipment was ever recorded for it. Its poster carries
the **Thabet Academy** brand mark, so it probably belongs with `reel-06` —
"probably" is not good enough to publish a role claim, so it sits in
`content/intake.ts` with that note. Its derivatives are already built.

All eight files are portrait: six at 720×1280 or 1080×1920, two (04, 05) at
576×1024.

---

## 4. Photography — 13 photographs, 2 projects

The old alt text cycled six generic strings — "Portrait professionnel élégant",
"Portrait élégant d'une femme", "Portrait lifestyle naturel et authentique" —
across all thirteen images. **Not one of the thirteen is a portrait.** Every
alt string has been rewritten from the actual photograph.

**`drift` (6 photographs).** Motorsport: cars sliding through a cone-and-drum
course with a close crowd. Grouped as one shoot because all six show the same
arena — the same yellow-and-black drums, the same cones, the same crowd line,
the same overcast light. Confidence: **verified** by inspection.

Unknown and therefore not claimed anywhere: the event name, the organiser, the
date, the camera.

**`selected-stills` (7 photographs).** A courtyard light well, a graffiti alley,
a dark stairwell, a downlit wall, a collection of film cameras, a sunset with
birds, a vintage Peugeot at night. These do not form a commission and do not
belong to each other beyond the eye behind them, so they are presented honestly
as a personal selection rather than invented into a client shoot.

**`13.jpeg` does not exist** — not in the working tree and not anywhere in the
repository's history. The old grid jumped from 12 to 14. Nothing is missing from
the new site.

---

## 5. Contact details

| Channel | Value | Source | Confidence |
| --- | --- | --- | --- |
| Email | `omar.bougamha@gmail.com` | `index.html:1316` | **Verified** — matches the git author address |
| Phone | `+216 58 098 724` | `index.html:1341` | **Probable** — real-looking and live, but Omar should confirm he wants it published |
| LinkedIn | `linkedin.com/in/omar-bougamha-7a3a63234/` | `index.html:1140` | **Probable** — the URL is well-formed but was not opened |

**Not carried forward:** Facebook (`facebook.com/omar.bougamha.2025`) and
Instagram (`instagram.com/_omarbg_/`). The brief names LinkedIn, email and phone
as the professional channels, and the Instagram account is personal.

The old page offered email and phone as *copy-to-clipboard buttons only* — no
`mailto:`, no `tel:`. Both are now real links, with copy kept as a secondary
convenience.

All three live in `content/site.config.ts`. A channel set to `undefined` renders
nothing at all.

---

## 6. `pas.html` — not carried forward

An unlinked earlier draft of the homepage. It is not migrated because its
content cannot be stood behind:

- *"Passionné par l'art visuel depuis plus de 8 ans"* — an unverifiable claim
  that conflicts with the student framing.
- Phone number `+216 12 345 678`, with the comment
  `// Remplacez par votre vrai numéro` still attached.
- Marketing copy about wedding and event photography with no work to support it.

`/pas.html` now redirects to `/`. The original is archived.

---

## 7. Copy on the old homepage

The French bio led with *"Je m'appelle Omar, j'ai 21 ans et je suis en deuxième
année de licence…"* followed by a childhood-passion paragraph and a
specialisation in *"la vidéo, les mariages et les événements"*.

Per the brief the new opening leads with the work and the professional title.
Age and the childhood story are gone. Weddings and events are not claimed,
because there is no wedding or event work published to support the claim.

The footer credit **"Site créé par Moune Meftah"** is a real attribution and is
preserved, reworded to scope it to the version it describes: *"Previous version
of this site built by Moune Meftah."*

---

## 8. Legacy URLs

| Old URL | New destination | Mechanism |
| --- | --- | --- |
| `/` | `/` | Rebuilt |
| `/index.html` | `/` | Same path, new page |
| `/Gallery.html` | `/work` | Client redirect page |
| `/Gallery.html#video_youtube` | `/work/16-9` | Fragment map (see below) |
| `/Gallery.html#reels` | `/work/9-16` | Fragment map |
| `/Gallery.html#photo` | `/work/photography` | Fragment map |
| `/pas.html` | `/` | Meta refresh |
| `/Youtube3.jpg` etc. | — | Moved into `media/`; these were never linked externally |

A server never receives the fragment, so `#video_youtube` cannot be redirected
server-side. `public/Gallery.html` is a small `noindex` page that reads the
fragment in the browser and replaces the location. It also lists the three
destinations as plain links for anyone without JavaScript.

---

## 9. Media inventory after migration

```
media/                          source files, never modified by the build
  photography/                  13 JPEGs, descriptive names
  portrait/omar-bougamha.jpeg   3206×2595
  video/posters/yt-01…10.jpg    1280×720 (yt-01 is 640×480, cropped at build)
  video/reels/reel-01…08.*      8 MP4s + posters
public/m/                       GENERATED — delete and rebuild freely
  photo/     webp at 480/960/1600 + jpeg fallback
  poster/    webp at 640/1280 + jpeg fallback
  reel/      webp at 360/720 + jpeg fallback + 4s muted preview loops
  portrait/  webp at 480/800/1200 + jpeg fallback
```

Full-resolution videos stay in `media/video/reels/` because they are the only
copies and the live site depends on them. This is documented as a deliberate
exception in `docs/DEPLOYMENT.md`, not as the recommended long-term strategy.
