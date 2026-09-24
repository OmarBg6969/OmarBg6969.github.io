import type { CSSProperties } from 'react'

import type { Locale, ResponsiveImage } from '@content/types.ts'
import { SIZES, aspectRatio, srcSet, type SizeKey } from '@/lib/media.ts'

interface Props {
  image: ResponsiveImage
  locale: Locale
  sizeKey: SizeKey
  /** Only the one image that is genuinely the LCP candidate. */
  priority?: boolean
  className?: string
  style?: CSSProperties
  /** Crop to fill its box instead of keeping its own proportions. */
  cover?: boolean
}

/**
 * One responsive image.
 *
 * Always ships width, height and an aspect-ratio box, so nothing on the page
 * moves when the file arrives. WebP with a JPEG fallback for anything that
 * cannot take it.
 */
export function Image({ image, locale, sizeKey, priority, className, style, cover }: Props) {
  return (
    <picture className={className} style={style}>
      <source type="image/webp" srcSet={srcSet(image)} sizes={SIZES[sizeKey]} />
      <img
        src={image.fallback}
        alt={image.alt[locale]}
        width={image.width}
        height={image.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        style={{
          aspectRatio: cover ? undefined : aspectRatio(image),
          objectFit: cover ? 'cover' : undefined,
          inlineSize: '100%',
          blockSize: cover ? '100%' : 'auto',
        }}
      />
    </picture>
  )
}
