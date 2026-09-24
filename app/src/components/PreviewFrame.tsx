import { useCallback, useEffect, useRef, useState } from 'react'

import type { Locale, VideoMedia } from '@content/types.ts'
import { aspectFromFormat, type SizeKey } from '@/lib/media.ts'
import { canPreview, playPreview, stopPreview } from '@/lib/preview.ts'
import { Image } from './Image.tsx'

interface Props {
  video: VideoMedia
  locale: Locale
  sizeKey: SizeKey
  priority?: boolean
  className?: string
  /** Fill the container rather than keeping the poster's own proportions. */
  cover?: boolean
}

/**
 * A poster that may become a short muted loop when a reader deliberately hovers
 * or focuses it.
 *
 * The poster is the content; the loop is an enhancement. It is only fetched
 * once intent is shown, only one plays site-wide, and it stops the moment the
 * frame leaves the viewport or the component goes away.
 */
export function PreviewFrame({ video, locale, sizeKey, priority, className, cover }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [wanted, setWanted] = useState(false)

  // Mount the <video> only after intent, so no preview bytes are requested on
  // a listing page the reader merely scrolls past.
  const start = useCallback(() => {
    if (!video.preview || !canPreview()) return
    setWanted(true)
  }, [video.preview])

  const end = useCallback(() => {
    const element = videoRef.current
    if (element) stopPreview(element)
    setWanted(false)
  }, [])

  /*
   * Every preview frame sits *inside* the link that opens the project, so the
   * element that receives focus is an ancestor, not this one — and focus events
   * travel up, never down. Listening on that ancestor is what makes a keyboard
   * reader get the same preview a mouse reader gets.
   */
  useEffect(() => {
    const container = containerRef.current
    const focusable = container?.closest('a[href], button, [tabindex]')
    if (!focusable) return
    focusable.addEventListener('focus', start)
    focusable.addEventListener('blur', end)
    return () => {
      focusable.removeEventListener('focus', start)
      focusable.removeEventListener('blur', end)
    }
  }, [start, end])

  useEffect(() => {
    if (!wanted) return
    const element = videoRef.current
    if (!element) return
    void playPreview(element)
    return () => stopPreview(element)
  }, [wanted])

  // Scrolling a playing preview out of view stops it.
  useEffect(() => {
    const container = containerRef.current
    if (!container || !wanted || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (!entry.isIntersecting) end()
      },
      { threshold: 0.05 },
    )
    observer.observe(container)
    return () => observer.disconnect()
  }, [wanted, end])

  return (
    <div
      ref={containerRef}
      className={['preview', className].filter(Boolean).join(' ')}
      style={{ aspectRatio: cover ? aspectFromFormat(video.aspect) : undefined }}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') start()
      }}
      onPointerLeave={end}
    >
      <Image
        image={video.poster}
        locale={locale}
        sizeKey={sizeKey}
        priority={priority}
        cover={cover}
        className="preview__poster"
      />
      {wanted && video.preview && (
        <video
          ref={videoRef}
          className="preview__video"
          src={video.preview}
          poster={video.poster.fallback}
          muted
          loop
          playsInline
          preload="none"
          tabIndex={-1}
          aria-hidden="true"
        />
      )}
    </div>
  )
}
