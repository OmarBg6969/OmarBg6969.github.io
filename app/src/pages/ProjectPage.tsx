import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom'

import { findProject, siblings } from '@content/projects/index.ts'
import { SITE_URL, identity, seo } from '@content/site.config.ts'
import type { PhotoMedia, Project, VideoMedia } from '@content/types.ts'
import { Image } from '@/components/Image.tsx'
import { Lightbox } from '@/components/Lightbox.tsx'
import { ProjectMeta, buildRows } from '@/components/ProjectMeta.tsx'
import { VideoPlayer } from '@/components/VideoPlayer.tsx'
import { useHead } from '@/lib/head.tsx'
import { pickOptional, text, useLocale } from '@/lib/locale.tsx'
import { useReveal } from '@/lib/motion.ts'
import { absolute, path } from '@/lib/routes.ts'
import { NotFoundPage } from './NotFoundPage.tsx'

const FORMAT_LABEL: Record<VideoMedia['aspect'], string> = {
  '16:9': '16:9',
  '9:16': '9:16',
  '4:5': '4:5',
  '1:1': '1:1',
}

/**
 * Video side of a project.
 *
 * One video plays on its own. Several get a visible numbered selector;
 * switching tears the previous player down (VideoPlayer resets on id change),
 * swaps the poster, and records the choice in `?video=` so a specific piece can
 * be linked. An unknown or out-of-range value falls back to the first piece
 * rather than rendering nothing.
 */
function VideoSection({
  project,
  videos,
  index,
  onSelect,
}: {
  project: Project
  videos: VideoMedia[]
  index: number
  onSelect: (video: VideoMedia, index: number) => void
}) {
  const { locale, t } = useLocale()

  const video = videos[index]
  if (!video) return null

  const title = text(project.title, locale) ?? project.slug
  const label = text(video.label, locale)
  const accessibleTitle = label ? `${title} — ${label}` : title

  return (
    <section className="project__video" aria-label={t.project.selectPiece}>
      <VideoPlayer key={video.id} video={video} locale={locale} title={accessibleTitle} />

      {videos.length > 1 && (
        <>
          <p className="u-label project__selector-label" id="piece-selector">
            {t.project.selectPiece}
          </p>
          <ul className="selector" aria-labelledby="piece-selector">
            {videos.map((item, i) => {
              const itemLabel = text(item.label, locale)
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className="selector__item"
                    aria-current={i === index ? 'true' : undefined}
                    onClick={() => onSelect(item, i)}
                  >
                    <span className="u-label selector__index">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="selector__label">
                      {itemLabel ?? `${t.project.piece} ${String(i + 1).padStart(2, '0')}`}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </>
      )}

      {video.originalTitle && (
        <p className="project__original">
          <span className="u-label">{t.project.fields.originalTitle}</span>{' '}
          <span className="project__original-text" dir="auto" lang="ar">
            {video.originalTitle}
          </span>
        </p>
      )}
    </section>
  )
}

/**
 * Photography side of a project.
 *
 * Photographs keep their own proportions. The layout alternates between
 * full-width frames and paired rows based on each image's real orientation, so
 * a portrait is never letterboxed into a landscape slot and nothing is forced
 * into a single aspect ratio.
 */
function GallerySection({ gallery }: { gallery: PhotoMedia[] }) {
  const { locale, t } = useLocale()
  const [open, setOpen] = useState<number | null>(null)
  const triggers = useRef<(HTMLButtonElement | null)[]>([])
  /** Which thumbnail opened the viewer, so focus can go back to it exactly. */
  const openedFrom = useRef<number | null>(null)

  const close = useCallback(() => setOpen(null), [])

  /*
   * Focus returns after the viewer has actually left the DOM, which is why this
   * is an effect keyed on `open` rather than a callback beside setState — at
   * the moment close is called the dialog still owns focus.
   */
  useEffect(() => {
    if (open !== null) return
    const index = openedFrom.current
    if (index === null) return
    openedFrom.current = null
    triggers.current[index]?.focus({ preventScroll: true })
  }, [open])

  return (
    <section className="project__gallery" aria-label={t.a11y.imageGallery}>
      <ul className="gallery">
        {gallery.map((item, i) => {
          const portraitish = item.image.height > item.image.width * 1.1
          return (
            <li
              className="gallery__item"
              key={item.id}
              data-orientation={portraitish ? 'portrait' : 'landscape'}
            >
              <button
                type="button"
                className="gallery__trigger"
                ref={(el) => {
                  triggers.current[i] = el
                }}
                onClick={() => {
                  openedFrom.current = i
                  setOpen(i)
                }}
              >
                <Image image={item.image} locale={locale} sizeKey="gallery" />
                <span className="u-visually-hidden">
                  {t.lightbox.open} — {item.image.alt[locale]}
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      {open !== null && (
        <Lightbox
          items={gallery}
          index={open}
          locale={locale}
          onClose={close}
          onNavigate={setOpen}
        />
      )}
    </section>
  )
}

/**
 * Resolves the slug before any page-level hook runs, so a draft, archived or
 * unknown slug renders the real 404 rather than a thin public page.
 */
export function ProjectPage() {
  const { slug } = useParams()
  const project = slug ? findProject(slug) : undefined
  if (!project) return <NotFoundPage />
  return <ProjectView project={project} />
}

function ProjectView({ project }: { project: Project }) {
  const { locale, t } = useLocale()
  const { pathname } = useLocation()
  const [params, setParams] = useSearchParams()
  const reveal = useReveal<HTMLDivElement>()

  const titleValue = pickOptional(project.title, locale)
  const descriptionValue = pickOptional(project.description, locale)
  const title = titleValue?.text ?? project.slug
  const videos = project.videos ?? []
  const gallery = project.gallery ?? []
  const { previous, next } = siblings(project)
  const category = t.categories[project.primaryCategory]
  const cover = videos[0]?.poster ?? gallery[0]?.image

  // An invalid or missing ?video= falls back to the first piece rather than
  // rendering nothing.
  const requested = params.get('video')
  const requestedIndex = videos.findIndex((v) => v.id === requested)
  const activeIndex = requestedIndex >= 0 ? requestedIndex : 0
  const activeVideo = videos[activeIndex]

  const selectVideo = (next: VideoMedia, nextIndex: number) => {
    const search = new URLSearchParams(params)
    if (nextIndex === 0) search.delete('video')
    else search.set('video', next.id)
    // replace: switching pieces inside one project should not fill the back
    // button with steps. The project URL stays canonical.
    setParams(search, { replace: true })
  }

  /*
   * The panel describes the piece on screen, not an average of the project.
   * Where an episode records its own camera or role, that wins; anything it
   * leaves out falls back to the project-level credit. Absent either way, the
   * row simply does not exist.
   */
  const format = activeVideo ? FORMAT_LABEL[activeVideo.aspect] : undefined
  const rows = buildRows(
    { ...project.credits, ...activeVideo?.credits },
    locale,
    t,
    {
      ...(project.year ? { year: project.year } : {}),
      ...(format ? { format } : {}),
    },
  )

  const isPartialFrench = locale === 'fr' && (titleValue?.isFallback || descriptionValue?.isFallback)

  const jsonLd: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: title,
      url: absolute(SITE_URL, pathname),
      inLanguage: locale,
      creator: { '@type': 'Person', name: identity.name },
      ...(descriptionValue ? { description: descriptionValue.text } : {}),
      ...(project.credits?.production
        ? { producer: { '@type': 'Organization', name: project.credits.production } }
        : {}),
    },
  ]

  // Structured data only for facts that are genuinely present.
  for (const video of videos) {
    if (video.provider === 'file') continue
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: video.originalTitle ?? title,
      thumbnailUrl: absolute(SITE_URL, video.poster.fallback),
      ...(video.watchUrl ? { url: video.watchUrl } : {}),
      ...(video.durationSeconds ? { duration: `PT${video.durationSeconds}S` } : {}),
    })
  }
  for (const item of gallery.slice(0, 3)) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'ImageObject',
      contentUrl: absolute(SITE_URL, item.image.fallback),
      caption: item.image.alt[locale],
      width: item.image.width,
      height: item.image.height,
    })
  }

  useHead({
    title: `${title} — ${identity.name}`,
    description: descriptionValue?.text ?? seo.defaultDescription[locale],
    pathname,
    locale,
    ogType: videos.length > 0 ? 'video.other' : 'article',
    ...(cover ? { image: cover.fallback, imageWidth: cover.width, imageHeight: cover.height } : {}),
    jsonLd,
  })

  return (
    <article className="page page--project" data-category={project.primaryCategory}>
      <div className="u-container project__head" ref={reveal} data-reveal>
        <nav className="project__back" aria-label={t.work.backToWork}>
          <Link to={path.category(locale, project.primaryCategory)}>
            <span aria-hidden="true" className="project__back-arrow">
              ←
            </span>
            {category.backTo}
          </Link>
        </nav>

        <h1 className="project__title u-display">
          <span className="ob-mask">
            <span>{title}</span>
          </span>
        </h1>

        {descriptionValue && <p className="project__description">{descriptionValue.text}</p>}

        {isPartialFrench && (
          <p className="project__notice" role="note">
            {t.project.partialTranslation}
          </p>
        )}
      </div>

      <div className="u-container project__body">
        {/* Media leads. Information sits beside it on a wide screen and stacks
            beneath it when there is not room for both. */}
        <div className="project__main">
          {videos.length > 0 && (
            <VideoSection
              project={project}
              videos={videos}
              index={activeIndex}
              onSelect={selectVideo}
            />
          )}
          {gallery.length > 0 && <GallerySection gallery={gallery} />}
        </div>

        {rows.length > 0 && (
          <aside className="project__aside" aria-label={t.project.details}>
            <h2 className="u-label project__aside-title">{t.project.details}</h2>
            <ProjectMeta rows={rows} />
          </aside>
        )}
      </div>

      {(previous || next) && (
        <nav className="u-container project__pager" aria-label={t.work.title}>
          {previous ? (
            <Link className="project__pager-link" to={path.project(locale, previous.slug)}>
              <span className="u-label">{t.work.previousProject}</span>
              <span className="project__pager-title u-display">
                {text(previous.title, locale) ?? previous.slug}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              className="project__pager-link project__pager-link--next"
              to={path.project(locale, next.slug)}
            >
              <span className="u-label">{t.work.nextProject}</span>
              <span className="project__pager-title u-display">
                {text(next.title, locale) ?? next.slug}
              </span>
            </Link>
          )}
        </nav>
      )}

      <div className="u-container project__foot">
        <Link className="button button--line" to={path.work(locale)}>
          {t.work.backToWork}
        </Link>
      </div>
    </article>
  )
}
