import type { Locale } from '../types.ts'
import { en } from './en.ts'
import { fr } from './fr.ts'

export type { Dictionary } from './en.ts'

export const dictionaries = { en, fr } as const

export const LOCALES: Locale[] = ['en', 'fr']
export const DEFAULT_LOCALE: Locale = 'en'

export function dict(locale: Locale) {
  return dictionaries[locale]
}
