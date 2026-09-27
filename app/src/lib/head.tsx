import { createContext, useContext, useEffect, type ReactNode } from 'react'

import { SITE_URL, seo } from '@content/site.config.ts'
import type { Locale } from '@content/types.ts'
import { absolute, translatePath } from './routes.ts'

export interface HeadMeta {
  title: string
  description: string
  /** Site-root-relative path of the page being rendered. */
  pathname: string
  locale: Locale
  image?: string
  imageWidth?: number
  imageHeight?: number
  ogType?: 'website' | 'article' | 'video.other'
  /** Keep a page out of search results (the 404 page). */
  noindex?: boolean
  /** Schema.org objects. Only ever built from facts that are actually known. */
  jsonLd?: Record<string, unknown>[]
}

/**
 * During prerender the head is collected here instead of being written to a
 * live document. scripts/prerender.mjs reads it back out and bakes real tags
 * into every generated HTML file, so each route ships its own title and
 * description rather than one generic shell.
 */
export interface HeadCollector {
  meta?: HeadMeta
  /**
   * Assigning through a method keeps the write out of a component's render
   * body: `useHead` calls this, the collector owns the mutation.
   */
  collect(meta: HeadMeta): void
}

export function createHeadCollector(): HeadCollector {
  const collector: HeadCollector = {
    collect(meta) {
      collector.meta = meta
    },
  }
  return collector
}

const HeadContext = createContext<HeadCollector | null>(null)

export function HeadProvider({
  collector,
  children,
}: {
  collector: HeadCollector
  children: ReactNode
}) {
  return <HeadContext.Provider value={collector}>{children}</HeadContext.Provider>
}

export function renderHeadTags(meta: HeadMeta): string {
  const canonical = absolute(SITE_URL, meta.pathname)
  const enHref = absolute(SITE_URL, translatePath(meta.pathname, 'en'))
  const frHref = absolute(SITE_URL, translatePath(meta.pathname, 'fr'))
  const image = absolute(SITE_URL, meta.image ?? seo.ogImage)

  const escape = (value: string) =>
    value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')

  const tags = [
    `<title>${escape(meta.title)}</title>`,
    `<meta name="description" content="${escape(meta.description)}">`,
    /*
     * A page that says "do not index me" must not also nominate itself as the
     * canonical version of anything, or advertise a translated alternate. The
     * 404 is the only such page, and both of the URLs it was naming — /404 and
     * /fr/404 — are not real routes at all.
     */
    ...(meta.noindex
      ? []
      : [
          `<link rel="canonical" href="${canonical}">`,
          `<link rel="alternate" hreflang="en" href="${enHref}">`,
          `<link rel="alternate" hreflang="fr" href="${frHref}">`,
          `<link rel="alternate" hreflang="x-default" href="${enHref}">`,
        ]),
    `<meta property="og:type" content="${meta.ogType ?? 'website'}">`,
    `<meta property="og:title" content="${escape(meta.title)}">`,
    `<meta property="og:description" content="${escape(meta.description)}">`,
    `<meta property="og:url" content="${canonical}">`,
    `<meta property="og:image" content="${image}">`,
    `<meta property="og:locale" content="${meta.locale === 'fr' ? 'fr_FR' : 'en_GB'}">`,
    `<meta property="og:site_name" content="Omar Bougamha">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escape(meta.title)}">`,
    `<meta name="twitter:description" content="${escape(meta.description)}">`,
    `<meta name="twitter:image" content="${image}">`,
  ]

  if (meta.imageWidth && meta.imageHeight) {
    tags.push(
      `<meta property="og:image:width" content="${meta.imageWidth}">`,
      `<meta property="og:image:height" content="${meta.imageHeight}">`,
    )
  }
  if (meta.noindex) tags.push('<meta name="robots" content="noindex, follow">')

  for (const block of meta.jsonLd ?? []) {
    // JSON-LD goes in as data, with the one sequence that could break out of a
    // script element neutralised.
    const json = JSON.stringify(block).replace(/</g, '\\u003c')
    tags.push(`<script type="application/ld+json">${json}</script>`)
  }

  return tags.join('\n    ')
}

/**
 * Declares a page's head. On the server it records the metadata; in the browser
 * it keeps the live document in step across client-side navigation, which
 * matters for anything reading the page after a route change.
 */
export function useHead(meta: HeadMeta) {
  // During prerendering this records the page's metadata for
  // scripts/prerender.mjs; in the browser there is no collector and this is a
  // no-op.
  useContext(HeadContext)?.collect(meta)

  const { title, description, pathname, locale, noindex } = meta

  useEffect(() => {
    document.title = title
    document.documentElement.lang = locale

    const set = (selector: string, create: () => HTMLElement, apply: (el: HTMLElement) => void) => {
      let el = document.head.querySelector<HTMLElement>(selector)
      if (!el) {
        el = create()
        document.head.append(el)
      }
      apply(el)
    }

    set(
      'meta[name="description"]',
      () => Object.assign(document.createElement('meta'), { name: 'description' }),
      (el) => el.setAttribute('content', description),
    )
    /*
     * Navigating to a 404 in the browser must take the canonical link away
     * again, the same way the prerendered 404 never emits one. Otherwise the
     * previous page's canonical would be left pointing at an address the
     * visitor is no longer on.
     */
    const existingCanonical = document.head.querySelector('link[rel="canonical"]')
    if (noindex) {
      existingCanonical?.remove()
    } else {
      set(
        'link[rel="canonical"]',
        () => Object.assign(document.createElement('link'), { rel: 'canonical' }),
        (el) => el.setAttribute('href', absolute(SITE_URL, pathname)),
      )
    }
    set(
      'meta[property="og:title"]',
      () => {
        const el = document.createElement('meta')
        el.setAttribute('property', 'og:title')
        return el
      },
      (el) => el.setAttribute('content', title),
    )
    set(
      'meta[property="og:url"]',
      () => {
        const el = document.createElement('meta')
        el.setAttribute('property', 'og:url')
        return el
      },
      (el) => el.setAttribute('content', absolute(SITE_URL, pathname)),
    )

    const robots = document.head.querySelector('meta[name="robots"]')
    if (noindex && !robots) {
      const el = document.createElement('meta')
      el.name = 'robots'
      el.content = 'noindex, follow'
      document.head.append(el)
    } else if (!noindex && robots) {
      robots.remove()
    }
  }, [title, description, pathname, locale, noindex])
}
