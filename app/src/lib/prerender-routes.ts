import { LOCALES } from '@content/i18n/index.ts'
import { CATEGORIES, publishedProjects } from '@content/projects/index.ts'
import type { Locale } from '@content/types.ts'
import { path } from './routes.ts'

export interface PrerenderRoute {
  /** The URL to render. */
  url: string
  /** Where the HTML file goes, relative to dist/. */
  file: string
  locale: Locale
  /** Public, indexable pages go in the sitemap; 404 does not. */
  indexable: boolean
  /** Rough priority hint for the sitemap. */
  priority: number
}

/**
 * Every page that is written to disk.
 *
 * Derived from the published project collection, so adding a project adds its
 * page — in both languages — with no route table to remember to update. Draft
 * and archived work is absent by construction: it never enters
 * `publishedProjects` in the first place.
 */
export function routesToPrerender(): PrerenderRoute[] {
  const routes: PrerenderRoute[] = []

  const add = (url: string, locale: Locale, priority: number) => {
    const clean = url.replace(/\/$/, '')
    routes.push({
      url: url,
      file: clean === '' ? 'index.html' : `${clean.replace(/^\//, '')}/index.html`,
      locale,
      indexable: true,
      priority,
    })
  }

  for (const locale of LOCALES as Locale[]) {
    add(path.home(locale), locale, 1)
    add(path.work(locale), locale, 0.9)
    for (const category of CATEGORIES) add(path.category(locale, category), locale, 0.8)
    for (const project of publishedProjects) {
      add(path.project(locale, project.slug), locale, 0.7)
    }
  }

  // GitHub Pages serves 404.html for anything it cannot find, which is what
  // makes an unknown nested path resolve to a real page instead of a bare
  // server error.
  routes.push({
    url: '/404',
    file: '404.html',
    locale: 'en',
    indexable: false,
    priority: 0,
  })

  return routes
}
