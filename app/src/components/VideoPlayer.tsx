import { useId, useRef, useState } from 'react'

import type { Locale, VideoMedia } from '@content/types.ts'
import { useLocale } from '@/lib/locale.tsx'
import { aspectFromFormat } from '@/lib/media.ts'
import { Image } from './Image.tsx'

/**
 * Provider abstraction.
 *
 * Embed URLs are built from a validated id and nothing else — no arbitrary
 * markup is ever assembled or injected. The content schema rejects anything
 * that is not a bare provider id.
 */
function embedUrl(video: VideoMedia): string | null {
  if (video.provider === 'youtube') {
    const params = new URLSearchParams({
      autoplay: '1',
      rel: '0',
      modestbranding: '1',
      playsinline: '1',
    })
    return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.source)}?${params}`
  }
  if (video.provider === 'vimeo') {
    /*
     * Deliberately no autoplay here, where YouTube above has it.
     *
     * The two players behave differently while they buffer: YouTube keeps its
     * own thumbnail on screen, Vimeo in autoplay mode clears to black. On a
     * slow connection that black frame reads as a broken player, so Vimeo is
     * left to open on its own first frame with its own play control — one more
     * tap, and never a void. It also means nothing here can start audio on its
     * own.
     */
    const params = new URLSearchParams({ dnt: '1', title: '0', byline: '0', portrait: '0' })
    return `https://player.vimeo.com/video/${encodeURIComponent(video.source)}?${params}`
  }
  return null
}

function watchLabel(video: VideoMedia, t: ReturnType<typeof useLocale>['t']): string {
  if (video.provider === 'vimeo') return t.project.watchOnVimeo
  return t.project.watchOnYouTube
}

interface Props {
  video: VideoMedia
  locale: Locale
  /** Accessible name for the player region, usually the project title. */
  title: string
  className?: string
}

/**
 * A player that costs nothing until it is wanted.
 *
 * Until the reader activates it there is only a poster and a button: no
 * third-party iframe, no third-party script, no cookies. Self-hosted files get
 * a real `<video controls>` with `preload="none"` for the same reason.
 *
 * Callers must pass `key={video.id}`: switching pieces inside a multi-video
 * project has to tear the old player down rather than leave it playing behind
 * the new poster, and a key is how that reset is expressed.
 */
export function VideoPlayer({ video, locale, title, className }: Props) {
  const { t } = useLocale()
  const [activated, setActivated] = useState(false)
  const frameRef = useRef<HTMLDivElement>(null)
  const headingId = useId()

  const url = embedUrl(video)
  const ratio = aspectFromFormat(video.aspect)

  return (
    // The aspect is carried on the outer element as well as the frame, so
    // the width caps — and the crop marks that hang off them — can be applied
    // to the box that is actually the width of the film.
    <div
      className={['player', className].filter(Boolean).join(' ')}
      ref={frameRef}
      data-aspect={video.aspect}
    >
      <div className="player__frame" data-aspect={video.aspect} style={{ aspectRatio: ratio }}>
        {!activated && (
          <>
            <Image
              image={video.poster}
              locale={locale}
              sizeKey={video.aspect === '16:9' || video.aspect === '1:1' ? 'player' : 'playerTall'}
              cover
              className="player__poster"
            />
            <button
              type="button"
              className="player__activate"
              onClick={() => setActivated(true)}
              aria-describedby={headingId}
            >
              <span className="player__activate-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor">
                  <path d="M8 5.5v13l11-6.5z" strokeWidth="1.4" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="player__activate-label">{t.project.playVideo}</span>
            </button>
            <span id={headingId} className="u-visually-hidden">
              {title}
            </span>
          </>
        )}

        {/* No caption track exists for these files yet; see docs/HANDOFF.md. */}
        {activated && video.provider === 'file' && (
          <video
            className="player__video"
            src={video.source}
            poster={video.poster.fallback}
            controls
            autoPlay
            playsInline
            preload="none"
            aria-label={title}
          />
        )}

        {activated && url && (
          <iframe
            className="player__embed"
            src={url}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}
      </div>

      {video.watchUrl && (
        <p className="player__fallback">
          <span className="player__fallback-note">{t.project.embedBlocked}</span>{' '}
          <a href={video.watchUrl} target="_blank" rel="noopener noreferrer">
            {watchLabel(video, t)}
            <span aria-hidden="true"> ↗</span>
          </a>
        </p>
      )}
    </div>
  )
}
