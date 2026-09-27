# Editing the site

> **Adding a new project?** Start with
> **[ADDING-WORK.md](ADDING-WORK.md)** — it has a copy-paste form you can hand
> straight to Claude Code, and you do not have to write any of the code below
> yourself. This file is the reference for what that code means.

Everything you will want to change lives in **`content/`**. You never need to
open anything in `app/`.

```
content/
  site.config.ts        who you are, how to reach you, the portrait, the showreel
  i18n/en.ts, fr.ts     every word of interface text, in both languages
  projects/             one file per published project
  projects/index.ts     which projects exist and in what order
  intake.ts             work that is recorded but not yet public
media/                  your original photographs and videos
```

After any change:

```bash
npm run content:check   # catches typos and missing files before anything breaks
npm run dev             # look at it on http://localhost:5173
npm run release         # build and publish, then commit
```

`npm run content:check` is also part of `npm run build`, so a broken record can
never reach the live site.

---

## Add a video project

Say you shot four films for a client called Bouchée Fine.

**1. Add the posters.** Drop one image per film into `media/video/posters/`.
Register them in `scripts/build-media.mjs` — find the `video posters (16:9)`
loop and add the names — then run `npm run media`.

**2. Create `content/projects/bouchee-fine.ts`:**

```ts
import type { Project } from '../types.ts'
import { ROLE, youtube } from './_helpers.ts'

export const boucheeFine: Project = {
  id: 'bouchee-fine',              // never change this again
  slug: 'bouchee-fine',            // this is the URL: /work/bouchee-fine
  status: 'published',
  title: { en: 'Bouchée Fine', fr: 'Bouchée Fine' },
  description: {
    en: 'One or two sentences, only if they genuinely help.',
    fr: 'Une ou deux phrases, seulement si elles aident vraiment.',
  },
  categories: ['16-9'],
  primaryCategory: '16-9',
  contentKind: 'video',
  mediaGrouping: 'videos',         // episodes | videos | reels | films
  authorship: 'contributor',       // 'creator' only for your own work
  credits: {
    client: 'Bouchée Fine',
    roles: [ROLE.camera, ROLE.lighting],
    camera: ['Sony A7III'],
  },
  year: 2026,
  featured: false,
  order: 6,
  videos: [
    youtube({
      id: '01',
      videoId: 'dQw4w9WgXcQ',      // just the id, not the whole URL
      posterKey: 'poster/bouchee-01',
      posterAlt: {
        en: 'What the frame actually shows.',
        fr: 'Ce que montre réellement l’image.',
      },
      originalTitle: 'The title exactly as published',
      // The finished video's real size, read off the platform. The aspect
      // ratio is derived from it, so the player and the poster can never
      // disagree with the source; `npm run content:check` rejects a mismatch.
      dimensions: { width: 3840, height: 2160 },
      durationSeconds: 43,
    }),
  ],
}
```

### If the work was published under its own name

Give it an `officialTitle`. That name then leads every listing, heading, tab
title and share card, and `title` becomes the translation underneath it:

```ts
import { official } from '../title.ts'

  officialTitle: official('حكايات محاكم تونسية'),
  title: {
    en: 'Tunisian Court Stories',        // shown as a smaller second line
    fr: 'Histoires de tribunaux tunisiens',
  },
```

The script and reading direction are detected, so an Arabic title is rendered
with `lang="ar"`, `dir="rtl"`, an Arabic font and its own line height —
never inside the Latin display serif and never uppercased.

Leave `officialTitle` out when the title is your own grouping label rather
than a published name, and add `titleRole: 'collection'` to say so.

### Who made it

`authorship` decides both the visible credit line and what the page tells a
search engine:

| Value           | Means                                    | The page says                                              |
| --------------- | ---------------------------------------- | ---------------------------------------------------------- |
| `'contributor'` | Someone else's production you worked on | "Two episodes produced and published by Freesh. Omar Bougamha contributed camera and lighting." |
| `'creator'`     | Your own work                           | "A personal project. Photography by Omar Bougamha."        |

You do not write either sentence — both are built from `credits`,
`mediaGrouping` and the number of pieces, in English and in French. A project
that credits a `production` or a `client` cannot be marked `'creator'`;
`npm run content:check` rejects it.

**3. Register it** in `content/projects/index.ts`:

```ts
import { boucheeFine } from './bouchee-fine.ts'

export const projects: Project[] = [
  // …
  boucheeFine,
]
```

That is all. The project page, both language versions, the category listing, the
sitemap entry and the previous/next links all follow automatically.

---

## Add another film to an existing project

Open that project's file and add one more entry to `videos`. The playlist —
`EPISODES · 3`, beside the player on a desktop and above it on a phone —
appears on its own as soon as there is more than one, and each entry shows that
video's own published title. Set `mediaGrouping` on the project so the
playlist knows whether it is listing episodes, videos, reels or films;
`npm run content:check` insists on it once there are two.

```ts
videos: [
  youtube({ id: '01', /* … */ }),
  youtube({ id: '02', /* … */ }),   // ← new
],
```

Each `id` must be unique inside its project and URL-safe. It is what appears in
the shareable link: `/work/bouchee-fine?video=02`.

### A film hosted as a file rather than on YouTube

```ts
import { reel } from './_helpers.ts'

videos: [
  reel({
    n: '07',                        // media/video/reels/reel-07.mp4
    durationSeconds: 53,
    posterAlt: { en: '…', fr: '…' },
  }),
],
```

Run `npm run media` after adding the file so its poster and preview loop get
built.

---

## Add a photography shoot

**1.** Put the photographs in `media/photography/` with descriptive names
(`avene-01.jpeg`, `avene-02.jpeg`, …).

**2.** Add those names to the `PHOTOS` list in `scripts/build-media.mjs` and run
`npm run media`.

**3.** Create `content/projects/avene.ts`:

```ts
import type { Project } from '../types.ts'
import { ROLE, photo } from './_helpers.ts'

export const avene: Project = {
  id: 'photo-avene',
  slug: 'avene-photography',
  status: 'published',
  title: { en: 'Avène', fr: 'Avène' },
  categories: ['photography'],
  primaryCategory: 'photography',
  contentKind: 'photography',
  credits: { roles: [ROLE.photography] },
  featured: false,
  order: 3,
  gallery: [
    photo('01', 'photo/avene-01', {
      en: 'Describe what is actually in the frame.',
      fr: 'Décrivez ce que montre réellement l’image.',
    }),
    photo('02', 'photo/avene-02', { en: '…', fr: '…' }),
  ],
}
```

**4.** Register it in `content/projects/index.ts`.

Photographs keep their own proportions — nothing is squeezed into a single
shape — and the order in `gallery` is the order on the page.

---

## Cover, order, and featuring

| What | Where |
| --- | --- |
| **Cover image** | The first entry in `videos` (or `gallery`). Reorder to change it. |
| **Order in a category** | The `order` number. Lower comes first. |
| **On the homepage** | `featured: true` **and** listed in `featuredOrder`. |
| **Homepage running order** | The order of `featuredOrder` in `content/projects/index.ts`. |

```ts
export const featuredOrder: string[] = [
  'freesh-hadra-podcast',   // first on the homepage
  'photo-drift',
  'freesh-court-stories',
]
```

Both conditions must hold: a project listed in `featuredOrder` without
`featured: true` is skipped, and `content:check` warns about it. Five to eight
is a good homepage; **fewer is better than padding it out.**

---

## Publish, hide, archive

One field, `status`, on the project:

| Value | Effect |
| --- | --- |
| `'published'` | Listed publicly, has a page in both languages, indexable, in the sitemap. |
| `'draft'` | Invisible everywhere. Its URL returns the real 404 page. |
| `'archived'` | Same as draft. Use it for work that was once public. |

A project is only public when **all three** are true: `status: 'published'`, it
has real media, and (for the homepage) `featured: true`. Nothing appears by
accident.

### Work you are not ready to show

Put it in `content/intake.ts` instead of `content/projects/`. Nothing in `app/`
imports that file, so draft titles and private notes never reach the browser —
a test enforces this. Intake records may carry an `internal` block for
provenance and review notes; published records may not.

When a project is ready: move the record into its own
`content/projects/<slug>.ts`, set `status: 'published'`, delete the `internal`
block, and register it in `index.ts`.

---

## Replace the portrait

1. Save the new photograph over `media/portrait/omar-bougamha.jpeg`.
2. Run `npm run media -- --force`.
3. If the crop is off, adjust it in `scripts/build-media.mjs` — look for
   `crop=ih*0.62:ih:(iw-ih*0.62)/2:0`. The `0.62` is how wide the crop is
   relative to the height; the rest centres it.
4. Update the `alt` text in `content/site.config.ts` to describe the new photo.

Nothing else changes. The hero, the social preview image and the preload hint
all read from `content/site.config.ts`.

The portrait is shown as a circle, cropped on the face rather than on the
middle of the frame (`object-position: 50% 20%` in `app/src/styles/home.css`).
If a new photograph sits differently in its frame, that one number is what to
change. The sizes it is shown at — 88px on a small phone up to 190px on a large
desktop — are the `--portrait-size` ladder in the same file; if you change them,
change `SIZES.portrait` in `app/src/lib/media.ts` to match, or the browser will
download a file far larger than it needs.

---

## Put the real camera in the hero

The middle of the hero is currently a **drawing** — a lens seen down its own
axis, drawn in `app/src/components/HeroVisual.tsx`. It is not a photograph, it
is marked decorative so screen readers skip it, and it deliberately carries no
model name, no lens name and no exposure numbers. It says "this is a
cinematographer's site"; it does not claim to be Omar's equipment.

It is a drawing because the repository has no usable photograph of the real
camera. The only camera photograph in `media/` belongs to the archived Selected
Stills project and shows a table of film bodies that are not Omar's; a
manufacturer's press render would be someone else's licensed image; and a
generated camera would be a picture of equipment presented as his.

To replace it with the real thing:

1. Photograph the camera — plain or cut-out background, lit from one side,
   roughly square, large enough for 840px.
2. Save it as `media/hero/camera.jpeg`.
3. Run `npm run media`.
4. In `content/site.config.ts`, change `heroVisual.image` from `null` to the
   generated entry; the shape to use is written out in the comment directly
   above it.

The hero swaps to the photograph on its own — no component needs editing, and
the drawing stays in the file in case it is ever wanted back. If you describe
the lens in the `alt` text, describe only what the photograph actually shows.

---

## Edit contact details

`content/site.config.ts`:

```ts
export const contact = {
  email: 'omar.bougamha@gmail.com',
  phone: '+21658098724',              // E.164, for the tel: link
  phoneDisplay: '+216 58 098 724',    // how it reads on screen
  linkedin: 'https://www.linkedin.com/in/omar-bougamha-7a3a63234/',
}
```

To remove a channel, set it to `undefined`. It disappears completely — there is
no dead link and no empty row. If `email` is removed, the "Request my CV" button
disappears with it, because it is a `mailto:` and has nothing to point at.

**Never use an empty string.** `''` is not "unknown" — it renders an empty
control. `content:check` rejects it.

---

## Camera, lens, role, credits

Every field is optional, and **an absent field renders no row at all** — the
page never shows "Lens —" or "Coming soon".

```ts
credits: {
  client: 'Thabet Academy',
  production: 'Freesh',
  roles: [ROLE.camera, ROLE.lighting, ROLE.editing],
  camera: ['3 × Sony A7III'],
  lens: ['Sigma 24-70mm'],
  lighting: ['Godox'],
  audio: ['DJI Mic 2'],
  editing: ['Adobe Premiere Pro'],
  additional: [{ en: 'Colour by …', fr: 'Étalonnage : …' }],
}
```

`credits` can sit on the project *and* on an individual film. Where both exist,
the film wins and the project fills the gaps — so a five-episode podcast can say
"three cameras" on the episodes that used three, without claiming it for the
ones that did not.

If you do not know something, leave it out. That is the whole rule.

---

## Enable the showreel

It does not exist yet, so it is off, and while it is off nothing renders — no
empty section, no placeholder player. To switch it on, in
`content/site.config.ts`:

```ts
export const showreel = {
  enabled: true,
  provider: 'youtube',
  source: 'dQw4w9WgXcQ',                  // the id only
  poster: '/m/poster/showreel-fallback.jpg',
}
```

---

## Text in both languages

Interface words live in `content/i18n/en.ts` and `content/i18n/fr.ts`. The two
files must define exactly the same keys — a test fails the build if they drift,
and another test catches a French string that has been left as the English one.

Project titles and descriptions take `{ en, fr }`. **`fr` may be left out**: the
page then shows the English text and says so in a note, which is honest. It
never quietly serves English under a French URL.

```ts
title: { en: 'Drift' },                    // fine — shown with a note in French
title: { en: 'Drift', fr: 'Drift' },       // better
```

Alt text is different: both languages are required, because a screen-reader user
should never hit the wrong language.

---

## The rule behind all of this

> If a fact is not known, the field is absent — never `''`, never a placeholder,
> never a guess.

The build enforces it. `npm run content:check` fails on an empty string where a
real value belongs, on a duplicate slug, on a reference to a file that is not on
disk, and on a published project that still carries private review notes.
