import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'

import { dict } from '@content/i18n/index.ts'
import type { Locale, Localized, LocalizedOptional } from '@content/types.ts'
import { localeFromPath } from './routes.ts'

interface LocaleValue {
  locale: Locale
  t: ReturnType<typeof dict>
}

const LocaleContext = createContext<LocaleValue | null>(null)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const locale = localeFromPath(pathname)
  const value = useMemo<LocaleValue>(() => ({ locale, t: dict(locale) }), [locale])
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale(): LocaleValue {
  const value = useContext(LocaleContext)
  if (!value) throw new Error('useLocale must be used inside LocaleProvider')
  return value
}

/** Text that exists in both languages. */
export function pick(value: Localized, locale: Locale): string {
  return value[locale]
}

/**
 * Text where French may be missing. Returns the English original and flags it,
 * so the page can say "not written in French yet" rather than quietly serving
 * English under a French URL.
 */
export function pickOptional(
  value: LocalizedOptional | undefined,
  locale: Locale,
): { text: string; isFallback: boolean } | undefined {
  if (!value) return undefined
  if (locale === 'fr') {
    return value.fr ? { text: value.fr, isFallback: false } : { text: value.en, isFallback: true }
  }
  return { text: value.en, isFallback: false }
}

/** Convenience for the common case where only the string is needed. */
export function text(value: LocalizedOptional | undefined, locale: Locale): string | undefined {
  return pickOptional(value, locale)?.text
}
