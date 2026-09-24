/**
 * Turns the built SPA into real static HTML — one file per route, each with its
 * own title, description, canonical URL and hreflang pair.
 *
 * GitHub Pages serves these directly, so /work/16-9 and /fr/work/hadra-podcast
 * are complete documents on a cold visit or a refresh, not an empty shell that
 * has to boot JavaScript before it says anything.
 *
 * Also writes sitemap.xml and robots.txt from the same route list, so the two
 * can never disagree about what is public.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)))
const DIST = join(ROOT, 'dist')
const SSR = join(ROOT, 'dist-ssr')

const { render, routesToPrerender, SITE_URL } = await import(
  pathToFileURL(join(SSR, 'entry-server.js')).href
)

const template = readFileSync(join(DIST, 'index.html'), 'utf8')
const routes = routesToPrerender()

let written = 0
for (const route of routes) {
  const { html, head, lang } = render(route.url)

  const page = template
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace('<!--head-->', head)
    .replace('<div id="root"><!--app--></div>', `<div id="root">${html}</div>`)

  const file = join(DIST, route.file)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, page)
  written++
}

// The sitemap lists only pages that are public AND indexable. Draft work never
// reaches this list because it never enters the published collection.
const urls = routes
  .filter((route) => route.indexable)
  .map((route) => {
    const loc = SITE_URL + (route.url === '/' ? '/' : route.url.replace(/\/$/, ''))
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <priority>${route.priority.toFixed(1)}</priority>`,
      '  </url>',
    ].join('\n')
  })

writeFileSync(
  join(DIST, 'sitemap.xml'),
  ['<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    ''].join('\n'),
)

writeFileSync(
  join(DIST, 'robots.txt'),
  ['User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    ''].join('\n'),
)

// Keeps GitHub Pages from running the output through Jekyll, which would drop
// any file or directory whose name begins with an underscore.
writeFileSync(join(DIST, '.nojekyll'), '')

console.log(`prerendered ${written} pages, ${urls.length} in sitemap`)
