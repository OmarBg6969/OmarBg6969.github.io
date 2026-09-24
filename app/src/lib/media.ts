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
  /** Homepage selected-work entries: full width on a phone, ~two-thirds wide. */
  feature: '(min-width: 1100px) 62vw, (min-width: 700px) 74vw, 94vw',
  /** Editorial index rows on /work/16-9. */
  index: '(min-width: 1100px) 56vw, (min-width: 700px) 70vw, 94vw',
  /** Portrait tiles on /work/9-16. */
  vertical: '(min-width: 1100px) 24vw, (min-width: 700px) 38vw, 68vw',
  /** Photography gallery, two to three across. */
  gallery: '(min-width: 1100px) 44vw, (min-width: 700px) 48vw, 94vw',
  /** Small preview stage on the homepage format selector. */
  stage: '(min-width: 1100px) 40vw, 80vw',
  /** Lightbox. */
  lightbox: '(min-width: 1100px) 88vw, 100vw',
  /** The portrait. */
  portrait: '(min-width: 1100px) 34vw, (min-width: 700px) 46vw, 72vw',
} as const

export type SizeKey = keyof typeof SIZES

/** CSS aspect-ratio value, so a box is reserved before the file arrives. */
export function aspectRatio(image: ResponsiveImage): string {
  return `${image.width} / ${image.height}`
}

export function aspectFromFormat(aspect: '16:9' | '9:16' | '4:5' | '1:1'): string {
  return aspect.replace(':', ' / ')
}
