import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { projectsInCategory } from '@content/projects/index.ts'
import type { Category, PhotoMedia, VideoMedia } from '@content/types.ts'
import { Image } from '@/components/Image.tsx'
import { useLocale } from '@/lib/locale.tsx'
import {
  prefersLightweight,
  useFinePointer,
  useMediaQuery,
  useReducedMotion,
  useReveal,
} from '@/lib/motion.ts'
import { playPreview, stopPreview } from '@/lib/preview.ts'
import { path } from '@/lib/routes.ts'

const ORDER: Category[] = ['16-9', '9-16', 'photography']

/** First eligible piece of motion media in a category, or nothing. */
function firstVideo(category: Category): VideoMedia | undefined {
  for (const project of projectsInCategory(category)) {
    const video = project.videos?.[0]
    if (video) return video
  }
  return undefined
}

/** A short contact sheet built from real photographs. */
function contactSheet(): PhotoMedia[] {
  const sheet: PhotoMedia[] = []
  for (const project of projectsInCategory('photography')) {
    for (const item of project.gallery ?? []) {
      sheet.push(item)
      if (sheet.length === 4) return sheet
    }
  }
  return sheet
}

function VideoStage({ video }: { video: VideoMedia }) {
  const { locale } = useLocale()
  const ref = useRef<HTMLVideoElement>(null)
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const mounted = Boolean(video.preview) && fine && !reduced && !prefersLightweight()

  useEffect(() => {
    const element = ref.current
    if (!mounted || !element) return
    void playPreview(element)
    return () => stopPreview(element)
  }, [mounted])

  return (
    <div className="stage__media" data-aspect={video.aspect}>
      <Image image={video.poster} locale={locale} sizeKey="stage" cover className="stage__poster" />
      {mounted && video.preview && (
        <video
          ref={ref}
          className="stage__video"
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

function SheetStage({ items }: { items: PhotoMedia[] }) {
  const { locale } = useLocale()
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)

  // A slow, deliberate sequence — a contact sheet being read, not a slideshow.
  useEffect(() => {
    if (items.length < 2 || reduced) return
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % items.length), 1800)
    return () => window.clearInterval(timer)
  }, [items.length, reduced])

  return (
    <div className="stage__media stage__media--sheet" data-aspect="sheet">
      {items.map((item, i) => (
        <Image
          key={item.id + i}
          image={item.image}
          locale={locale}
          sizeKey="stage"
          cover
          className="stage__sheet-frame"
          style={{ opacity: i === index ? 1 : 0 }}
        />
      ))}
    </div>
  )
}

function Stage({ category }: { category: Category }) {
  const video = category === 'photography' ? undefined : firstVideo(category)
  const sheet = category === 'photography' ? contactSheet() : []

  if (video) return <VideoStage video={video} />
  if (sheet.length > 0) return <SheetStage items={sheet} />
  return null
}

/**
 * Format selection.
 *
 * Desktop: moving across an option changes a shared preview stage beside the
 * list, and the frame itself changes shape to match the format. Clicking the
 * option goes straight in, because the preview has already been seen.
 *
 * Touch: there is no hover to depend on, so the first tap selects the format
 * and opens its preview inline, directly under the option, and a separate
 * always-visible "Enter" link goes into the category. Two deliberate taps, no
 * hidden gesture, and nothing that only a hover can reveal.
 *
 * Either way the poster is the fallback: the loop is only ever an enhancement.
 */
export function FormatSelector() {
  const { locale, t } = useLocale()
  const navigate = useNavigate()
  const fine = useFinePointer()
  const wide = useMediaQuery('(min-width: 900px)')
  const reveal = useReveal<HTMLDivElement>()
  const [selected, setSelected] = useState<Category>('16-9')

  return (
    <div className="formats" ref={reveal} data-reveal data-layout={wide ? 'split' : 'stacked'}>
      <div className="formats__list" role="group" aria-label={t.a11y.formatSelector}>
        {ORDER.map((category, i) => {
          const isSelected = selected === category
          const meta = t.categories[category]
          const count = projectsInCategory(category).length

          return (
            <div className="formats__item" key={category} data-selected={isSelected || undefined}>
              <button
                type="button"
                className="formats__trigger"
                aria-pressed={isSelected}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') setSelected(category)
                }}
                onFocus={() => setSelected(category)}
                onClick={() => {
                  if (fine) navigate(path.category(locale, category))
                  else setSelected(category)
                }}
              >
                <span className="u-label formats__index">{String(i + 1).padStart(2, '0')}</span>
                <span className="formats__label u-display">{meta.label}</span>
                <span className="formats__name">{meta.name}</span>
                <span className="u-label formats__count">{t.work.projectCount(count)}</span>
              </button>

              {/* Inline preview for touch and narrow screens, where there is no
                  room beside the list and no hover to trigger it. */}
              {!wide && isSelected && (
                <div className="stage stage--inline" aria-hidden="true" data-format={category}>
                  <Stage category={category} />
                </div>
              )}

              <Link className="formats__enter" to={path.category(locale, category)}>
                {t.home.enterCategory}
                <span aria-hidden="true"> →</span>
                <span className="u-visually-hidden"> — {meta.name}</span>
              </Link>
            </div>
          )
        })}
      </div>

      {/*
        The stage is reinforcement of a choice already made in the list; it
        carries no information that is not already in the buttons themselves.
      */}
      {wide && (
        <div className="stage" aria-hidden="true" data-format={selected}>
          <Stage category={selected} />
        </div>
      )}
    </div>
  )
}
