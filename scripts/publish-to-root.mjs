/**
 * Copies the built site from dist/ to the repository root, which is where this
 * repository's GitHub Pages site is served from.
 *
 * Why the root and not a workflow: this is a user-pages repository
 * (OmarBg6969.github.io) with a CNAME for omar-bougamha.website, published from
 * a branch. Committing the built output at the root keeps that setup working
 * exactly as it does today, with no repository-settings change and no risk to
 * the custom domain. docs/DEPLOYMENT.md covers the GitHub Actions alternative.
 *
 * Managed paths are replaced wholesale on every release; everything else at the
 * root — media/, content/, app/, scripts/, legacy/, CNAME — is left untouched.
 *
 * Run with: npm run publish:pages   (or npm run release to build first)
 */
import { cpSync, existsSync, readdirSync, rmSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)))
const DIST = join(ROOT, 'dist')

if (!existsSync(DIST)) {
  console.error('dist/ does not exist — run `npm run build` first.')
  process.exit(1)
}

/**
 * Directories at the repository root that belong to the built site and are
 * safe to delete before copying. Anything not listed here is never removed.
 */
const MANAGED_DIRS = ['assets', 'work', 'fr', 'm', 'fonts', 'brand']
const MANAGED_FILES = [
  'index.html',
  '404.html',
  'sitemap.xml',
  'robots.txt',
  'favicon.svg',
  'apple-touch-icon.png',
  'site.webmanifest',
  '.nojekyll',
  // Legacy pages kept alive so old links resolve; see docs/DEPLOYMENT.md.
  'Gallery.html',
  'pas.html',
  // Written from public/CNAME so the custom domain survives a republish.
  'CNAME',
]

for (const dir of MANAGED_DIRS) {
  const target = join(ROOT, dir)
  if (existsSync(target) && statSync(target).isDirectory()) {
    rmSync(target, { recursive: true, force: true })
  }
}
for (const file of MANAGED_FILES) {
  const target = join(ROOT, file)
  if (existsSync(target) && statSync(target).isFile()) rmSync(target, { force: true })
}

let copied = 0
for (const entry of readdirSync(DIST, { withFileTypes: true })) {
  cpSync(join(DIST, entry.name), join(ROOT, entry.name), { recursive: true })
  copied++
}

console.log(`published ${copied} top-level entries from dist/ to the repository root`)
console.log('review with `git status`, then commit.')
