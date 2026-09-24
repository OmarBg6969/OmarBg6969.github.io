/**
 * Content model for the portfolio.
 *
 * These are plain types with no runtime cost. The matching Zod schemas live in
 * content/schema.ts and run at build time only (scripts/validate-content.ts),
 * so no validation library is shipped to the browser.
 *
 * Rule that governs every optional field below: an unknown fact is `undefined`,
 * never an empty string and never a placeholder. Anything undefined is simply
 * not rendered.
 */

export type Locale = 'en' | 'fr'

/** Text that exists in both languages. */
export type Localized = { en: string; fr: string }

/**
 * Text where the French version may legitimately be missing. The UI falls back
 * to English and marks the page as partially translated rather than pretending
 * a machine translation is authored French.
 */
export type LocalizedOptional = { en: string; fr?: string }

export type Category = '16-9' | '9-16' | 'photography'

/** `published` means: listed publicly, indexable, present in the sitemap. */
export type Status = 'draft' | 'published' | 'archived'

export type VideoProvider = 'youtube' | 'vimeo' | 'file'

export interface VideoMedia {
  kind: 'video'
  /** Stable, unique within its project. Also the `?video=` query value. */
  id: string
  provider: VideoProvider
  /**
   * YouTube/Vimeo video id, or a site-root-relative path for `file`.
   * Never a full embed URL, never raw HTML.
   */
  source: string
  /** Canonical public watch page, used as the fallback when embedding fails. */
  watchUrl?: string
  aspect: '16:9' | '9:16' | '4:5' | '1:1'
  /** Site-root-relative poster path, without extension suffixes. */
  poster: ResponsiveImage
  /** Small muted loop for deliberate hover/focus previews. Optional. */
  preview?: string
  label?: LocalizedOptional
  /** Title exactly as published by the source platform, in its own script. */
  originalTitle?: string
  durationSeconds?: number
  credits?: Credits
}

export interface ResponsiveImage {
  /** e.g. `/m/photo/drift-01` — widths and extensions are appended. */
  base: string
  widths: number[]
  fallback: string
  width: number
  height: number
  alt: Localized
}

export interface PhotoMedia {
  kind: 'photo'
  id: string
  image: ResponsiveImage
  caption?: LocalizedOptional
}

export type Media = VideoMedia | PhotoMedia

export interface Credits {
  /** Who commissioned the work, when that is known and distinct. */
  client?: string
  /** Production company, channel, or the person credited with the project. */
  production?: string
  /** Omar's roles on this specific piece. */
  roles?: Localized[]
  camera?: string[]
  lens?: string[]
  lighting?: string[]
  audio?: string[]
  editing?: string[]
  /** Free-form collaborator credits that must be preserved. */
  additional?: Localized[]
}

/**
 * Provenance and review notes. Build-time only: stripped before anything is
 * written into a public HTML page or the client bundle.
 */
export interface Internal {
  /** Where this record came from, e.g. `legacy/original-site/Gallery.html`. */
  source?: string
  /** What still needs checking before this can be published. */
  reviewNotes?: string[]
  confidence?: 'verified' | 'probable' | 'unverified'
}

export interface Project {
  /** Stable forever. Survives title and slug changes. */
  id: string
  /** Globally unique across every project. Forms /work/:slug. */
  slug: string
  status: Status
  title: LocalizedOptional
  /** One or two sentences, only where verified context genuinely helps. */
  description?: LocalizedOptional
  /** Every category this project should be discoverable from. */
  categories: Category[]
  /** Where "back to category" and the index numbering come from. */
  primaryCategory: Category
  contentKind: 'video' | 'photography' | 'mixed'
  videos?: VideoMedia[]
  gallery?: PhotoMedia[]
  credits?: Credits
  year?: number
  /** Eligible for the homepage. Only honoured when status is `published`. */
  featured?: boolean
  /** Lower sorts first, within a category and on the homepage. */
  order: number
  internal?: Internal
}
