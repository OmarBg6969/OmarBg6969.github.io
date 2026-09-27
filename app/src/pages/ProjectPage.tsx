import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom'

import { attributionLine, eyebrow, structuredCredits } from '@content/attribution.ts'
import { findProject, mediaGroupingOf, siblings } from '@content/projects/index.ts'
import { SITE_URL, identity, seo } from '@content/site.config.ts'
import { sameName, titleAttrs } from '@content/title.ts'
import type { PhotoMedia, Project, VideoMedia } from '@content/types.ts'
import { Image } from '@/components/Image.tsx'
import { Lightbox } from '@/components/Lightbox.tsx'
import { MediaPlaylist } from '@/components/MediaPlaylist.tsx'
import { ProjectMeta, buildRows } from '@/components/ProjectMeta.tsx'
import { ProjectTitle, projectTitle, projectTitleText } from '@/components/ProjectTitle.tsx'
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
 * The player, and only the player.
 *
 * Which piece is playing is decided above and arrives as `video`; the list of
 * pieces lives in `MediaPlaylist`, which sits beside the player on a wide
 * screen and above it on a phone. Switching tears the previous player down
 * (`key` on the id) and swaps the poster.
 *
 * The heading under the player names the piece that is actually playing, in
 * the script it was published in, so the complete title is always available
 * even when the playlist had to clamp it to two lines.
 */
function VideoSection({
  video,
  accessibleTitle,
  activeLabel,
  showTitle,
}: {
  video: VideoMedia
  accessibleTitle: string
  activeLabel?: string
  showTitle: boolean
}) {
  const { locale, t } = useLocale()
  const attrs = video.originalTitle ? titleAttrs(video.originalTitle) : undefined

  return (
    <section className="project__video" aria-label={t.project.details}>
      <VideoPlayer key={video.id} video={video} locale={locale} title={accessibleTitle} />

      {showTitle && video.originalTitle && (
        <div className="project__now">
          <h2
            className="project__now-title"
            lang={attrs?.lang}
            dir={attrs?.dir}
            data-script={attrs?.dir === 'rtl' ? 'rtl' : undefined}
          >
            {video.originalTitle.text}
          </h2>
          {activeLabel && <p className="project__now-translation">{activeLabel}</p>}
        </div>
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

  const title = projectTitle(project, locale)
  const flatName = projectTitleText(project, locale)
  const titleValue = pickOptional(project.title, locale)
  const descriptionValue = pickOptional(project.description, locale)
  const videos = project.videos ?? []
  const gallery = project.gallery ?? []
  const { previous, next } = siblings(project)
  const category = t.categories[project.primaryCategory]
  const cover = videos[0]?.poster ?? gallery[0]?.image
  const grouping = mediaGroupingOf(project)

  // An invalid or missing ?video= falls back to the first piece rather than
  // rendering nothing.
  const requested = params.get('video')
  const requestedIndex = videos.findIndex((v) => v.id === requested)
  const activeIndex = requestedIndex >= 0 ? requestedIndex : 0
  const activeVideo = videos[activeIndex]
  const activeLabel = text(activeVideo?.label, locale)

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

  /*
   * Authorship, not ownership. Most of this work belongs to the company that
   * produced it, with Omar credited for named technical roles.
   * `structuredCredits` decides which of the two this is from the recorded
   * credits, so no project can silently claim a programme someone else made.
   */
  const credits = structuredCredits(project, locale)
  const accessibleTitle = activeVideo?.originalTitle
    ? `${flatName} — ${activeVideo.originalTitle.text}`
    : flatName

  /*
   * A single-film project is usually published under the film's own title, and
   * the heading is already showing it. The "Published as" row only earns its
   * place when it says something the heading does not.
   */
  const showPublishedRow =
    videos.length === 1 &&
    activeVideo?.originalTitle !== undefined &&
    !sameName(activeVideo.originalTitle.text, title.primary)

  const jsonLd: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: title.primary,
      ...(title.secondary ? { alternateName: title.secondary } : {}),
      url: absolute(SITE_URL, pathname),
      inLanguage: locale,
      ...credits,
      ...(descriptionValue ? { description: descriptionValue.text } : {}),
    },
  ]

  // Structured data only for facts that are genuinely present.
  for (const video of videos) {
    if (video.provider === 'file') continue
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: video.originalTitle?.text ?? title.primary,
      thumbnailUrl: absolute(SITE_URL, video.poster.fallback),
      ...credits,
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

  const attribution = attributionLine(project, locale)

  /*
   * The share card and the search result get the credit line and the context
   * together: on its own "Shot in studio." says nothing about whose work this
   * is, and the credit line on its own leaves out where it was made.
   */
  const metaDescription =
    [attribution, descriptionValue?.text].filter(Boolean).join(' ') ||
    seo.defaultDescription[locale]

  useHead({
    title: `${flatName} — ${identity.name}`,
    description: metaDescription,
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

        <ProjectTitle
          as="h1"
          title={title}
          className="title--project"
          eyebrow={
            <>
              {project.titleRole === 'collection' && (
                <>
                  <span>{t.project.collection}</span>
                  <span aria-hidden="true"> · </span>
                </>
              )}
              {eyebrow(project, locale)}
            </>
          }
        />

        {attribution && <p className="project__attribution">{attribution}</p>}

        {descriptionValue && <p className="project__description">{descriptionValue.text}</p>}

        {isPartialFrench && (
          <p className="project__notice" role="note">
            {t.project.partialTranslation}
          </p>
        )}
      </div>

      {/*
        Three blocks, in one order for reading, tabbing and layout: the player,
        the clips in it, then the details of the piece playing. On a wide screen
        the grid lifts the clips and the details into a column beside the player
        without moving anything in the markup — see project.css.

        The clips used to come first on a phone, which put a strip of thumbnails
        above a film nobody had seen yet. Directly under the player they are
        still met immediately, and clip 3 is a glance and a tap away.
      */}
      <div className="u-container project__body">
        <div className="project__main">
          {activeVideo && (
            <VideoSection
              video={activeVideo}
              accessibleTitle={accessibleTitle}
              {...(activeLabel ? { activeLabel } : {})}
              showTitle={videos.length > 1}
            />
          )}
          {gallery.length > 0 && <GallerySection gallery={gallery} />}
        </div>

        {videos.length > 1 && (
          <div className="project__playlist">
            <MediaPlaylist
              videos={videos}
              grouping={grouping}
              index={activeIndex}
              locale={locale}
              onSelect={selectVideo}
            />
          </div>
        )}

        {(rows.length > 0 || showPublishedRow) && (
          <aside className="project__aside" aria-label={t.project.details}>
            <h2 className="u-label project__aside-title">{t.project.details}</h2>
            <ProjectMeta rows={rows} />

            {/* One video: there is no playlist to carry the published title,
                so it stays here as a compact row. */}
            {showPublishedRow && activeVideo?.originalTitle && (
              <p className="project__original">
                <span className="u-label">{t.project.fields.originalTitle}</span>{' '}
                <span
                  className="project__original-text"
                  lang={titleAttrs(activeVideo.originalTitle).lang}
                  dir={titleAttrs(activeVideo.originalTitle).dir}
                  data-script={
                    titleAttrs(activeVideo.originalTitle).dir === 'rtl' ? 'rtl' : undefined
                  }
                >
                  {activeVideo.originalTitle.text}
                </span>
              </p>
            )}
          </aside>
        )}
      </div>

      {(previous || next) && (
        <nav className="u-container project__pager" aria-label={t.work.title}>
          {previous ? (
            <Link className="project__pager-link" to={path.project(locale, previous.slug)}>
              <span className="u-label">{t.work.previousProject}</span>
              <ProjectTitle
                as="span"
                title={projectTitle(previous, locale)}
                className="title--pager"
                primaryOnly
              />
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
              <ProjectTitle
                as="span"
                title={projectTitle(next, locale)}
                className="title--pager"
                primaryOnly
              />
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
