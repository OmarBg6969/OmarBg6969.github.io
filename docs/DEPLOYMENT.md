# Deployment

## What this repository actually is

Evidence gathered from the repository itself, not assumed:

| Signal | Value | What it means |
| --- | --- | --- |
| Repository name | `OmarBg6969/OmarBg6969.github.io` | A GitHub **user pages** site |
| `CNAME` at the root | `omar-bougamha.website` | A custom domain is configured |
| Workflow files | none | Not built by CI |
| Build config | none before this rebuild | Files were served exactly as committed |
| Default branch | `main` | |

So the site is **GitHub Pages, published from a branch, root folder** — the
files at the repository root are the website, byte for byte.

**Nothing in this rebuild changes that.** No repository setting needs touching,
and the custom domain and its DNS are untouched.

---

## Publishing

```bash
npm run release     # = npm run build && npm run publish:pages
git add -A
git commit -m "Publish"
git push
```

`npm run build` does four things:

1. `content:check` — fails on a malformed record, a duplicate slug, or a
   reference to a file that is not on disk.
2. `vite build` — the client bundle into `dist/`.
3. `vite build --ssr` — a server bundle into `dist-ssr/`.
4. `scripts/prerender.mjs` — renders **every route to a real HTML file**, plus
   `sitemap.xml`, `robots.txt` and `.nojekyll`.

`npm run publish:pages` then copies `dist/` to the repository root, which is
where Pages serves from.

### What publishing touches

It replaces these and nothing else:

```
assets/  work/  fr/  m/  fonts/
index.html  404.html  sitemap.xml  robots.txt
favicon.svg  apple-touch-icon.png  site.webmanifest
Gallery.html  pas.html  CNAME  .nojekyll
```

`media/`, `content/`, `app/`, `scripts/`, `docs/`, `legacy/`, `package.json` and
everything else at the root are never removed or rewritten. The list lives at
the top of `scripts/publish-to-root.mjs`; add to it if you add output.

`CNAME` is written from `public/CNAME`, so the custom domain survives a
republish. **If the domain ever changes, change `public/CNAME`** — the root copy
is overwritten on each release.

---

## Why nested routes work on a static host

`/work/16-9` is not a rewrite or a catch-all — it is a real file:

```
dist/work/16-9/index.html
dist/fr/work/hadra-podcast/index.html
```

GitHub Pages serves `index.html` for a directory URL, so a cold visit and a
refresh both get a complete, correct document with its own `<title>`,
description, canonical URL and `hreflang` pair. There is no flash of an empty
shell and no dependency on JavaScript to render the page.

Anything genuinely unknown falls through to `404.html`, which Pages serves with
a real 404 status.

`.nojekyll` is written on every build. Without it, Pages runs the output through
Jekyll, which silently drops files and directories whose names begin with an
underscore.

---

## Verifying a build before pushing

```bash
npm run serve            # serves dist/ at http://localhost:4180
```

This mirrors Pages in the two ways that matter: directory URLs resolve to
`index.html`, and an unknown path is served `404.html` with a 404 status. It
also serves `media/` from the repository root, exactly as Pages does.

Worth checking by hand:

```
/                        /fr/
/work                    /fr/work
/work/16-9               /fr/work/9-16
/work/hadra-podcast      /fr/work/selected-stills
/Gallery.html#reels      → should land on /work/9-16
/work/padel              → 404 (a draft slug, deliberately)
/nonsense                → 404
```

---

## Legacy URLs

`/Gallery.html` is kept as a small `noindex` redirect page. The old site put its
three sections behind fragments, and a **server never receives a fragment**, so
`#video_youtube` cannot be redirected server-side. The page maps them in the
browser instead:

| Fragment | Destination |
| --- | --- |
| `#video_youtube`, `#youtube` | `/work/16-9` |
| `#reels` | `/work/9-16` |
| `#photo`, `#photos` | `/work/photography` |
| anything else | `/work` |

Without JavaScript it shows the three destinations as plain links, so the path
forward is never a dead end.

`/pas.html` meta-refreshes to `/`.

---

## Media hosting

**Photographs and posters** are processed into `public/m/` — WebP at several
widths with a JPEG fallback, each with its real dimensions recorded so nothing
shifts as the page loads.

**Full-resolution vertical films** (~93 MB across eight files) stay in
`media/video/reels/` and are committed. This is a deliberate exception to the
rule that portfolio video does not belong in Git:

- they are the only copies in existence;
- the previous live site already served them from this repository;
- removing them would break published work with nothing to replace it.

They are served with `preload="none"` behind a poster, so nobody downloads one
without asking. The **preview loops** used on hover are separate, tiny files
(56–266 KB each) built by `npm run media`.

**Recommendation for later:** move the eight source MP4s to Vimeo or YouTube
(unlisted is fine), change each `reel()` entry to `youtube({ … })` in its project
file, and delete `media/video/reels/*.mp4`. The preview loops and posters stay
as they are. Nothing else in the codebase needs to change — the player already
abstracts the provider.

YouTube videos are referenced by id only and embedded through
`youtube-nocookie.com`, **on activation**. A listing page loads no third-party
iframe and sets no third-party cookie.

---

## Rebuilding generated files

```bash
npm run media           # derivatives + content/media-manifest.ts
npm run media -- --force   # ignore timestamps, rebuild everything
npm run fonts           # re-download the woff2 subsets
npm run icons           # apple-touch-icon.png
```

`public/m/`, `content/media-manifest.ts` and `public/fonts/` are all generated
and safe to delete — `npm run media` and `npm run fonts` rebuild them from
`media/` and from Google Fonts. Requires `ffmpeg` and `ffprobe` on `PATH`.

---

## If you would rather deploy with GitHub Actions

Committing the build output works and needs no settings change, which is why it
is the default here. If you prefer CI:

1. Add a workflow that runs `npm ci && npm run build` and uploads `dist/` with
   `actions/upload-pages-artifact`, then `actions/deploy-pages`.
2. In **Settings → Pages**, change **Source** from *Deploy from a branch* to
   *GitHub Actions*.
3. Stop running `npm run publish:pages`, and delete the generated files from the
   repository root.

Do not do step 1 without step 2: the workflow would publish nothing and the site
would keep serving whatever is committed at the root. Do not do step 2 without
step 1 either — the site would go blank.

---

## Recovering the previous site

```bash
git checkout pre-redesign-snapshot    # the complete working original
```

`legacy/original-site/` holds the three HTML files for reference, but their
images have moved into `media/`, so they do not render standalone. Use the tag.
