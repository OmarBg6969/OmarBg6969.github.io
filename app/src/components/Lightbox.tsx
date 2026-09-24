import { useCallback, useEffect, useRef, useState } from 'react'

import type { Locale, PhotoMedia } from '@content/types.ts'
import { useLocale } from '@/lib/locale.tsx'
import { SIZES, aspectRatio, srcSet } from '@/lib/media.ts'

interface Props {
  items: PhotoMedia[]
  index: number
  locale: Locale
  onClose: () => void
  onNavigate: (index: number) => void
}

const FOCUSABLE = 'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'

/**
 * Full-screen image viewer.
 *
 * Keyboard: arrows move, Escape closes, Tab is trapped inside the dialog, and
 * focus returns to the thumbnail that opened it. The page behind keeps its
 * scroll position and is hidden from assistive technology while open.
 */
export function Lightbox({ items, index, locale, onClose, onNavigate }: Props) {
  const { t } = useLocale()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const [dragging, setDragging] = useState(false)

  const item = items[index]
  const total = items.length

  const go = useCallback(
    (delta: number) => {
      onNavigate((index + delta + total) % total)
    },
    [index, total, onNavigate],
  )

  // Focus the close button on open, and hand focus back on close. The caller
  // owns the restore target, so this only moves focus inwards.
  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        go(1)
        return
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        go(-1)
        return
      }
      if (event.key !== 'Tab') return

      // Trap Tab inside the dialog.
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE)
      if (!focusable || focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [go, onClose])

  // Lock the page without losing where the reader was.
  useEffect(() => {
    const { body } = document
    const scrollY = window.scrollY
    const previous = {
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      overflow: body.style.overflow,
    }
    body.style.position = 'fixed'
    body.style.top = `-${scrollY}px`
    body.style.width = '100%'
    body.style.overflow = 'hidden'

    return () => {
      body.style.position = previous.position
      body.style.top = previous.top
      body.style.width = previous.width
      body.style.overflow = previous.overflow
      window.scrollTo({ top: scrollY, behavior: 'instant' as ScrollBehavior })
    }
  }, [])

  if (!item) return null

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={t.a11y.imageGallery}
      ref={dialogRef}
      onPointerDown={(event) => {
        if (event.pointerType !== 'touch') return
        touchStart.current = { x: event.clientX, y: event.clientY }
        setDragging(true)
      }}
      onPointerUp={(event) => {
        setDragging(false)
        const start = touchStart.current
        touchStart.current = null
        if (!start || event.pointerType !== 'touch') return
        const dx = event.clientX - start.x
        const dy = event.clientY - start.y
        // Only treat it as a swipe when it is clearly horizontal and decisive.
        if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.6) go(dx < 0 ? 1 : -1)
      }}
      onPointerCancel={() => {
        touchStart.current = null
        setDragging(false)
      }}
    >
      <button
        type="button"
        className="lightbox__backdrop"
        onClick={onClose}
        tabIndex={-1}
        aria-hidden="true"
      />

      <header className="lightbox__bar">
        <p className="u-label lightbox__counter" aria-live="polite">
          {t.lightbox.counter(index + 1, total)}
        </p>
        <button type="button" className="lightbox__close" onClick={onClose} ref={closeRef}>
          <span className="u-visually-hidden">{t.lightbox.close}</span>
          <span aria-hidden="true">✕</span>
        </button>
      </header>

      <figure className="lightbox__figure" data-dragging={dragging || undefined}>
        <picture>
          <source type="image/webp" srcSet={srcSet(item.image)} sizes={SIZES.lightbox} />
          <img
            key={item.id}
            src={item.image.fallback}
            alt={item.image.alt[locale]}
            width={item.image.width}
            height={item.image.height}
            style={{ aspectRatio: aspectRatio(item.image) }}
          />
        </picture>
        {item.caption && (
          <figcaption className="lightbox__caption">
            {item.caption[locale] ?? item.caption.en}
          </figcaption>
        )}
      </figure>

      {total > 1 && (
        <>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={() => go(-1)}
          >
            <span className="u-visually-hidden">{t.lightbox.previous}</span>
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={() => go(1)}
          >
            <span className="u-visually-hidden">{t.lightbox.next}</span>
            <span aria-hidden="true">→</span>
          </button>
        </>
      )}
    </div>
  )
}
