import type { ResponsiveImage } from '@content/types.ts'

/** Builds the WebP srcset from the widths that were actually generated. */
export function srcSet(image: ResponsiveImage): string {
  return image.widths.map((w) => `${image.base}-${w}.webp ${w}w`).join(', ')
}

/**
 * `sizes` describes how wide the image will be laid out, so the browser can
 * pick a file before any CSS has been applied. Each value mirrors a real layout
 * in the stylesheet; they are not guesses.
 */
export const SIZES = {
  /** Full-bleed hero media. */
  full: '100vw',
  /**
   * Homepage selected-work entries. Capped in pixels above the breakpoint
   * where the composition itself is capped (~920px of media inside an 1120px
   * entry), so a 4K screen does not pull a file twice the size it will show.
   */
  feature: '(min-width: 1200px) 900px, (min-width: 700px) 66vw, 94vw',
  /** Editorial index rows on /work/16-9. */
  index: '(min-width: 1200px) 860px, (min-width: 700px) 62vw, 94vw',
  /** Portrait tiles on /work/9-16. */
  vertical: '(min-width: 1100px) 300px, (min-width: 700px) 34vw, 62vw',
  /** Playlist thumbnails beside the player. */
  thumb: '(min-width: 1040px) 140px, 200px',
  /** The project-page player, landscape. Capped at --media-wide. */
  player: '(min-width: 1040px) 900px, 96vw',
  /** The project-page player, portrait. Capped much harder — see project.css. */
  playerTall: '(min-width: 700px) 360px, 92vw',
  /** Photography gallery, two to three across. */
  gallery: '(min-width: 1100px) 44vw, (min-width: 700px) 48vw, 94vw',
  /** Small preview stage on the homepage format selector. */
  stage: '(min-width: 1100px) 40vw, 80vw',
  /** Lightbox. */
  lightbox: '(min-width: 1100px) 88vw, 100vw',
  /**
   * The portrait. It is deliberately a supporting element, so these are the
   * real rendered widths from home.css — not a fraction of the viewport.
   */
  portrait:
    '(min-width: 1440px) 340px, (min-width: 1100px) 300px, (min-width: 700px) 260px, (min-width: 400px) 210px, 190px',
} as const

export type SizeKey = keyof typeof SIZES

/** CSS aspect-ratio value, so a box is reserved before the file arrives. */
export function aspectRatio(image: ResponsiveImage): string {
  return `${image.width} / ${image.height}`
}

export function aspectFromFormat(aspect: '16:9' | '9:16' | '4:5' | '1:1'): string {
  return aspect.replace(':', ' / ')
}
