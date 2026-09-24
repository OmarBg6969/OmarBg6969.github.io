# omar-bougamha.website

Portfolio of **Omar Bougamha** — videographer, Tunis.

Static site: React + TypeScript + Vite, prerendered to one real HTML file per
route, published from the repository root to GitHub Pages.

## Quick start

```bash
npm install
npm run dev          # http://localhost:5173
```

Publishing:

```bash
npm run release      # build + copy to the repository root
git add -A && git commit -m "Publish" && git push
```

## Where things are

```
content/          everything you edit — identity, contact, projects, wording
media/            original photographs and films (never touched by the build)
app/              the site itself: routes, components, styles
scripts/          media pipeline, content validation, prerender, publish
docs/             audit, editing guide, deployment, handoff
legacy/           the previous site, archived
public/m/         GENERATED image and preview derivatives
```

## Commands

| Command | Does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Validate content, bundle, prerender every route |
| `npm run serve` | Preview `dist/` the way GitHub Pages serves it |
| `npm run release` | Build, then publish to the repository root |
| `npm run media` | Rebuild image derivatives and preview loops (needs ffmpeg) |
| `npm run fonts` | Re-download the self-hosted font subsets |
| `npm run icons` | Rebuild `apple-touch-icon.png` |
| `npm run content:check` | Validate the content layer on its own |
| `npm run typecheck` · `lint` · `test` | The usual |

## Documentation

- **[docs/EDITING.md](docs/EDITING.md)** — add a project, replace the portrait,
  change contact details, publish or hide work. Start here.
- **[docs/HANDOFF.md](docs/HANDOFF.md)** — what is live, what is in review, what
  still needs an answer.
- **[docs/CONTENT-AUDIT.md](docs/CONTENT-AUDIT.md)** — what was on the old site,
  where every migrated fact came from, and how confident we are in it.
- **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)** — how publishing works and why it
  is set up this way.

## The one rule

> If a fact is not known, the field is absent — never an empty string, never a
> placeholder, never a guess.

The build enforces it: `npm run content:check` fails on a blank value where a
real one belongs, a duplicate slug, a reference to a file that is not on disk,
or a published project still carrying private review notes.
