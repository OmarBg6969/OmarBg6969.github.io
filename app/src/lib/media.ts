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
  /**
   * A contact-sheet tile. Four columns inside a 1900px index at the top end,
   * two on a phone — so the file a browser picks tracks the real cell rather
   * than the viewport.
   */
  tile: '(min-width: 2100px) 370px, (min-width: 1400px) 460px, (min-width: 700px) 32vw, 46vw',
  /**
   * Playlist thumbnails beside the player, and the 44-68px frames on the three
   * format cards. The cards are the smallest use, so the hint stays modest and
   * the playlist — the larger of the two — sets the numbers.
   */
  thumb: '(min-width: 1040px) 140px, 200px',
  /** The project-page player, landscape. Capped at --media-wide. */
  player: '(min-width: 1040px) 900px, 96vw',
  /** The project-page player, portrait. Capped much harder — see project.css. */
  playerTall: '(min-width: 700px) 360px, 92vw',
  /** Photography gallery, two to three across. */
  gallery: '(min-width: 1100px) 44vw, (min-width: 700px) 48vw, 94vw',
  /** Lightbox. */
  lightbox: '(min-width: 1100px) 88vw, 100vw',
  /**
   * The portrait, now a small circle. These are the real rendered widths from
   * home.css — not a fraction of the viewport — so a phone fetches the 480px
   * file for an 88px frame rather than the 1200px one. Doubling for a 2x
   * screen is the browser's job and it does it from these numbers.
   *
   * Keep in step with the --portrait-size ladder in home.css.
   */
  portrait:
    '(min-width: 1440px) 190px, (min-width: 1100px) 172px, (min-width: 700px) 150px, (min-width: 400px) 104px, 88px',
} as const

export type SizeKey = keyof typeof SIZES

/** CSS aspect-ratio value, so a box is reserved before the file arrives. */
export function aspectRatio(image: ResponsiveImage): string {
  return `${image.width} / ${image.height}`
}

export function aspectFromFormat(aspect: '16:9' | '9:16' | '4:5' | '1:1'): string {
  return aspect.replace(':', ' / ')
}
