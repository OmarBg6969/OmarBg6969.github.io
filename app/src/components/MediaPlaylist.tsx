import { useEffect, useRef } from 'react'

import { titleAttrs } from '@content/title.ts'
import type { Locale, MediaGrouping, VideoMedia } from '@content/types.ts'
import { useLocale } from '@/lib/locale.tsx'
import { Image } from './Image.tsx'

interface Props {
  videos: VideoMedia[]
  grouping: MediaGrouping
  index: number
  locale: Locale
  onSelect: (video: VideoMedia, index: number) => void
}

/**
 * The list of videos inside one project.
 *
 * It exists because a project page that opens on a single player gives a
 * visitor no reason to believe there is anything else there. So the list is
 * named for what it holds — `EPISODES · 5`, `REELS · 4` — sits beside the
 * player on a wide screen and above it on a phone, and carries each piece's
 * own published title rather than a generated "Episode 2".
 *
 * On a phone it is a horizontal strip with scroll snapping: the second item is
 * deliberately left part-visible at the right edge so the strip reads as
 * something that scrolls rather than as a single card.
 */
export function MediaPlaylist({ videos, grouping, index, locale, onSelect }: Props) {
  const { t } = useLocale()
  const listRef = useRef<HTMLUListElement>(null)
  const activeRef = useRef<HTMLButtonElement>(null)

  /*
   * Keeps the current piece in view when the choice came from the URL rather
   * than from a click — a shared `?video=5` link should not open on a strip
   * that is scrolled to the start. `nearest` so it never scrolls the page.
   */
  useEffect(() => {
    const button = activeRef.current
    const list = listRef.current
    // Scrolling the active item into view is an affordance, not a requirement:
    // where the API is missing the list simply stays where it is.
    if (!button || !list || typeof button.scrollIntoView !== 'function') return
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    button.scrollIntoView({
      ...(reduced ? {} : { behavior: 'smooth' as const }),
      block: 'nearest',
      inline: 'nearest',
    })
  }, [index])

  return (
    <div className="playlist" data-grouping={grouping}>
      <div className="playlist__head">
        <h2 className="u-label playlist__heading" id="playlist-heading">
          {t.project.playlistHeading(grouping, videos.length)}
        </h2>
        <p className="u-label playlist__hint" aria-hidden="true">
          {t.project.playlistScrollHint}
        </p>
      </div>

      <ul className="playlist__list" ref={listRef} aria-label={t.project.playlistLabel(grouping)}>
        {videos.map((video, i) => {
          const active = i === index
          const label = video.label ? (locale === 'fr' ? video.label.fr ?? video.label.en : video.label.en) : undefined
          const attrs = video.originalTitle ? titleAttrs(video.originalTitle) : undefined

          return (
            <li className="playlist__item" key={video.id}>
              <button
                type="button"
                className="playlist__button"
                aria-current={active ? 'true' : undefined}
                ref={active ? activeRef : undefined}
                onClick={() => onSelect(video, i)}
              >
                <span className="playlist__thumb">
                  <Image image={video.poster} locale={locale} sizeKey="thumb" cover />
                  {active && (
                    <span className="playlist__playing u-label">{t.project.nowPlaying}</span>
                  )}
                </span>

                <span className="playlist__text">
                  <span className="u-label playlist__index">
                    {t.project.itemPrefix(grouping, i + 1)}
                  </span>
                  {video.originalTitle ? (
                    <span
                      className="playlist__title"
                      lang={attrs?.lang}
                      dir={attrs?.dir}
                      data-script={attrs?.dir === 'rtl' ? 'rtl' : undefined}
                    >
                      {video.originalTitle.text}
                    </span>
                  ) : (
                    label && <span className="playlist__title">{label}</span>
                  )}
                  {video.originalTitle && label && (
                    <span className="playlist__translation">{label}</span>
                  )}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
