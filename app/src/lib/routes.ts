import type { Category, Locale } from '@content/types.ts'

/**
 * URL shapes, in one place.
 *
 * English lives at unprefixed paths, French under /fr. Category segments and
 * project slugs share the /work/ namespace, so the three category segments are
 * reserved words that no project slug may take (enforced in
 * scripts/validate-content.ts).
 */
export const CATEGORY_SEGMENTS: Record<Category, string> = {
  '16-9': '16-9',
  '9-16': '9-16',
  photography: 'photography',
}

export const RESERVED_SLUGS = Object.values(CATEGORY_SEGMENTS)

const prefix = (locale: Locale) => (locale === 'fr' ? '/fr' : '')

export const path = {
  home: (locale: Locale) => prefix(locale) || '/',
  work: (locale: Locale) => `${prefix(locale)}/work`,
  category: (locale: Locale, category: Category) =>
    `${prefix(locale)}/work/${CATEGORY_SEGMENTS[category]}`,
  project: (locale: Locale, slug: string) => `${prefix(locale)}/work/${slug}`,
  contact: (locale: Locale) => `${prefix(locale) || ''}/#contact`,
  about: (locale: Locale) => `${prefix(locale) || ''}/#about`,
}

/** Canonical absolute URL for a path, used for <link rel=canonical> and OG. */
export function absolute(siteUrl: string, p: string): string {
  return siteUrl.replace(/\/$/, '') + (p === '/' ? '/' : p.replace(/\/$/, ''))
}

/**
 * The same page in the other language. Used by the EN/FR switch so a reader
 * stays exactly where they are, project and all.
 */
export function translatePath(pathname: string, to: Locale): string {
  const stripped = pathname.replace(/^\/fr(?=\/|$)/, '') || '/'
  if (to === 'en') return stripped
  return stripped === '/' ? '/fr' : `/fr${stripped}`
}

export function localeFromPath(pathname: string): Locale {
  return /^\/fr(\/|$)/.test(pathname) ? 'fr' : 'en'
}
