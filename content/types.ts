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

/**
 * A title exactly as its publisher wrote it, in its own script.
 *
 * This is never translated and never tidied. `lang` and `dir` are detected
 * from the text when they are omitted; state them to override the detection.
 */
export interface OfficialTitle {
  text: string
  /** BCP-47 tag for the rendered `lang` attribute, e.g. `ar`. */
  lang?: string
  dir?: 'ltr' | 'rtl'
}

/**
 * What a project's several videos are, so the interface can name them as a
 * reader would. Stated, never inferred: four videos are not automatically a
 * four-part series.
 */
export type MediaGrouping = 'episodes' | 'videos' | 'reels' | 'films'

/**
 * Omar's relationship to the work as a whole.
 *
 * `creator` is his own piece. `contributor` is someone else's production he
 * worked on, which is most of this portfolio — the difference decides the visible
 * credit line and the Schema.org role, and getting it wrong would claim
 * authorship of another company's programme.
 */
export type Authorship = 'creator' | 'contributor'

/**
 * A role, in two forms: the label a metadata row shows, and the same role
 * written to sit inside a sentence — French needs its articles ('le cadrage'),
 * English does not.
 */
export interface Role {
  label: Localized
  phrase: Localized
}

/** `published` means: listed publicly, indexable, present in the sitemap. */
export type Status = 'draft' | 'published' | 'archived'

export type VideoProvider = 'youtube' | 'vimeo' | 'file'

/** The shapes the layout has real rules for. */
export type VideoAspect = '16:9' | '9:16' | '4:5' | '1:1'

/** A finished video's real published pixel size. */
export interface Dimensions {
  width: number
  height: number
}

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
  /**
   * Derived from `dimensions` where those are recorded, so it cannot
   * contradict the source. Never guessed from the URL: a /shorts/ link can
   * hold a landscape film and a youtu.be link a portrait one.
   */
  aspect: VideoAspect
  /**
   * The finished video's real pixel size, read from the platform rather than
   * assumed. Absent only on records made before it was checked.
   */
  dimensions?: Dimensions
  /** Site-root-relative poster path, without extension suffixes. */
  poster: ResponsiveImage
  /** Small muted loop for deliberate hover/focus previews. Optional. */
  preview?: string
  /** An optional translation or topic line, shown under the published title. */
  label?: LocalizedOptional
  /** Title exactly as published by the source platform, in its own script. */
  originalTitle?: OfficialTitle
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
  /**
   * True when that production is also who published the work — a channel that
   * makes its own programmes. False, and by default absent, for a production
   * company that made something a brand then ran itself: saying it published
   * the work would be an invented fact.
   */
  productionPublished?: boolean
  /** Omar's roles on this specific piece. */
  roles?: Role[]
  camera?: string[]
  lens?: string[]
  lighting?: string[]
  /** Gimbals and other stabilisation rigs. */
  stabilisation?: string[]
  audio?: string[]
  editing?: string[]
  /** Free-form collaborator credits that must be preserved. */
  additional?: Localized[]
}

/**
 * Provenance and review notes. Build-time only: stripped before anything is
 * written into a public HTML page or the client bundle.
 */
/**
 * A video that has been supplied but cannot be published yet — most often one
 * the platform is still processing, so there is no playable stream, no real
 * dimensions and no poster frame to be had.
 *
 * It is held here, inside `internal`, so the link is never lost and a broken
 * player is never shipped. Published projects may not carry `internal` at all,
 * which is what keeps these out of the browser.
 */
export interface PendingMedia {
  provider: VideoProvider
  /** The provider's id, exactly as supplied. */
  source: string
  watchUrl: string
  /** The title exactly as it stands on the platform. */
  originalTitle: string
  /** The id this will take inside its project, so `?video=` stays stable. */
  intendedId?: string
  /** Why it is not published yet. */
  reason: string
}

export interface Internal {
  /** Where this record came from, e.g. `legacy/original-site/Gallery.html`. */
  source?: string
  /** What still needs checking before this can be published. */
  reviewNotes?: string[]
  confidence?: 'verified' | 'probable' | 'unverified'
  /** Supplied media that is not publishable yet. Never rendered. */
  pending?: PendingMedia[]
}

export interface Project {
  /** Stable forever. Survives title and slug changes. */
  id: string
  /** Globally unique across every project. Forms /work/:slug. */
  slug: string
  status: Status
  /**
   * The published name of the work, when it has one. It is shown as the
   * primary title everywhere — listing, page, selector, tab title, share card —
   * and `title` drops to a translation beneath it.
   *
   * Absent for a portfolio grouping that was never published under a single
   * name, such as a collection of reels made for one channel.
   */
  officialTitle?: OfficialTitle
  /**
   * The English and French title. Secondary to `officialTitle` when there is
   * one; otherwise this is the portfolio label and the only title there is.
   */
  title: LocalizedOptional
  /** Marks `title` as a grouping label rather than the name of one work. */
  titleRole?: 'collection'
  /** One or two sentences, only where verified context genuinely helps. */
  description?: LocalizedOptional
  /** Every category this project should be discoverable from. */
  categories: Category[]
  /** Where "back to category" and the index numbering come from. */
  primaryCategory: Category
  contentKind: 'video' | 'photography' | 'mixed'
  /**
   * What the videos are to a reader, so the interface can say "Episodes · 2"
   * rather than "2 pieces". Stated per project: several videos published
   * together are not automatically a series.
   */
  mediaGrouping?: MediaGrouping
  videos?: VideoMedia[]
  gallery?: PhotoMedia[]
  /**
   * Which piece of media represents the project in a listing, by its media id.
   * Stated rather than assumed, so changing the cover never means reordering
   * the gallery. Falls back to the first item when absent.
   */
  coverId?: string
  /**
   * Whether this is Omar's own work or someone else's production he worked on.
   * Decides the visible credit line and the Schema.org role. Defaults to
   * `contributor` whenever a production or client is credited, because that is
   * the safer of the two mistakes to make.
   */
  authorship?: Authorship
  credits?: Credits
  year?: number
  /** Eligible for the homepage. Only honoured when status is `published`. */
  featured?: boolean
  /** Lower sorts first, within a category and on the homepage. */
  order: number
  internal?: Internal
}
