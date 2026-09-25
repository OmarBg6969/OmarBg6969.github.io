/**
 * Official titles.
 *
 * A published work is named by whoever published it. This module exists so that
 * name survives every listing, player, selector, accessible label and metadata
 * string on the site without being rewritten into a tidier English one.
 *
 * `text` is authoritative and is never translated. `lang` and `dir` describe the
 * script it is written in, and are detected when they are not stated — one less
 * field to get wrong when adding work.
 */
import type { Locale, LocalizedOptional, OfficialTitle } from './types.ts'

/** Arabic, Arabic Supplement, Extended-A and the presentation forms. */
const ARABIC = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/

export function hasArabic(value: string): boolean {
  return ARABIC.test(value)
}

/** The `lang` and `dir` attributes a title should actually be rendered with. */
export function titleAttrs(title: OfficialTitle): { lang: string; dir: 'ltr' | 'rtl' } {
  const arabic = hasArabic(title.text)
  return {
    lang: title.lang ?? (arabic ? 'ar' : 'en'),
    dir: title.dir ?? (arabic ? 'rtl' : 'ltr'),
  }
}

/** Builds an official title from a bare published string. */
export function official(text: string, overrides: Omit<OfficialTitle, 'text'> = {}): OfficialTitle {
  return { text, ...overrides }
}

/**
 * Two titles are "the same name" when they differ only in case, punctuation or
 * spacing — `HADRA PODCAST` and `HADRA Podcast`. A translation line that only
 * repeats the official title is noise, so callers use this to drop it.
 */
export function sameName(a: string, b: string): boolean {
  const normalise = (value: string) =>
    value
      .toLocaleLowerCase()
      .normalize('NFKD')
      .replace(/[^\p{Letter}\p{Number}]+/gu, '')
  return normalise(a) === normalise(b)
}

export interface DisplayTitle {
  /** What a heading shows, in the script it was published in. */
  primary: string
  primaryLang: string
  primaryDir: 'ltr' | 'rtl'
  /** The translation, when there is one and it says something different. */
  secondary?: string
  /** True when `primary` is an official published name rather than a label. */
  isOfficial: boolean
}

/**
 * Resolves what to show for a work that may carry an official title, a
 * translation, or only a portfolio label.
 *
 * The official title always wins the primary slot. The localized title drops to
 * a secondary line, and disappears when it merely restates the official one.
 */
export function displayTitle(
  input: { officialTitle?: OfficialTitle; title?: LocalizedOptional },
  locale: Locale,
  fallback: string,
): DisplayTitle {
  const translated = input.title ? (locale === 'fr' ? input.title.fr ?? input.title.en : input.title.en) : undefined

  if (input.officialTitle) {
    const { lang, dir } = titleAttrs(input.officialTitle)
    const secondary =
      translated && !sameName(translated, input.officialTitle.text) ? translated : undefined
    return {
      primary: input.officialTitle.text,
      primaryLang: lang,
      primaryDir: dir,
      ...(secondary ? { secondary } : {}),
      isOfficial: true,
    }
  }

  return {
    primary: translated ?? fallback,
    primaryLang: locale,
    primaryDir: 'ltr',
    isOfficial: false,
  }
}

/** One flat string for a document title, an alt attribute or an aria-label. */
export function flatTitle(title: DisplayTitle): string {
  return title.secondary ? `${title.primary} (${title.secondary})` : title.primary
}
