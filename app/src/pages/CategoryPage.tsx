import { Link, useLocation } from 'react-router-dom'

import { eyebrow } from '@content/attribution.ts'
import { coverImage, mediaCountLabel, projectsInCategory } from '@content/projects/index.ts'
import { seo } from '@content/site.config.ts'
import type { DisplayTitle } from '@content/title.ts'
import type { Category, Project, VideoMedia } from '@content/types.ts'
import { Image } from '@/components/Image.tsx'
import { PreviewFrame } from '@/components/PreviewFrame.tsx'
import { ProjectTitle, projectTitle } from '@/components/ProjectTitle.tsx'
import { SectionHead } from '@/components/SectionHead.tsx'
import { useHead } from '@/lib/head.tsx'
import { text, useLocale } from '@/lib/locale.tsx'
import { useReveal } from '@/lib/motion.ts'
import { path } from '@/lib/routes.ts'

/**
 * Horizontal film: an editorial index, not a grid of equal tiles.
 *
 * Rows alternate side and vary in scale, so the page reads as a list of works
 * rather than a sheet of thumbnails — while every row keeps a real heading and
 * one large, obvious click target.
 */
function HorizontalIndex({ projects }: { projects: Project[] }) {
  const { locale, t } = useLocale()

  return (
    <ol className="index" aria-label={t.a11y.projectList}>
      {projects.map((project, i) => {
        const video = project.videos?.[0]
        const title = projectTitle(project, locale)
        const rows = [
          eyebrow(project, locale),
          project.year ? String(project.year) : undefined,
        ].filter(Boolean) as string[]

        return <IndexRow key={project.id} n={i + 1} project={project} title={title} rows={rows} video={video} />
      })}
    </ol>
  )
}

function IndexRow({
  n,
  project,
  title,
  rows,
  video,
}: {
  n: number
  project: Project
  title: DisplayTitle
  rows: string[]
  video: VideoMedia | undefined
}) {
  const { locale, t } = useLocale()
  const reveal = useReveal<HTMLLIElement>()
  const cover = coverImage(project)
  // Three scales, cycling — deliberate variation, not randomness.
  const scale = ['lg', 'sm', 'md'][n % 3]

  return (
    <li className="index__row" ref={reveal} data-reveal="frame" data-scale={scale} data-side={n % 2 ? 'a' : 'b'}>
      <Link className="index__link" to={path.project(locale, project.slug)}>
        <span className="u-label index__number" aria-hidden="true">
          {String(n).padStart(2, '0')}
        </span>

        <div className="index__media">
          {video ? (
            <PreviewFrame video={video} locale={locale} sizeKey="index" cover />
          ) : (
            cover && <Image image={cover} locale={locale} sizeKey="index" cover />
          )}
        </div>

        <div className="index__body">
          <ProjectTitle as="h2" title={title} className="title--index" />
          {rows.length > 0 && (
            <p className="index__facts u-label">
              {rows.map((row, i) => (
                <span key={row}>
                  {i > 0 && <span aria-hidden="true"> · </span>}
                  {row}
                </span>
              ))}
            </p>
          )}
          <p className="u-label index__count">{mediaCountLabel(project, t)}</p>
        </div>
      </Link>
    </li>
  )
}

/**
 * Vertical film: built around portrait proportions.
 *
 * A project with four reels is one entry here, with its piece count stated —
 * the number of films inside is never confused with the number of projects.
 */
function VerticalIndex({ projects }: { projects: Project[] }) {
  const { t } = useLocale()

  return (
    <ul className="verticals" aria-label={t.a11y.projectList}>
      {projects.map((project) => (
        <VerticalEntry key={project.id} project={project} />
      ))}
    </ul>
  )
}

function VerticalEntry({ project }: { project: Project }) {
  const { locale, t } = useLocale()
  const reveal = useReveal<HTMLLIElement>()
  const video = project.videos?.[0]
  const title = projectTitle(project, locale)
  const description = text(project.description, locale)

  return (
    <li className="verticals__item" ref={reveal} data-reveal>
      <Link className="verticals__link" to={path.project(locale, project.slug)}>
        <div className="verticals__media">
          {video && <PreviewFrame video={video} locale={locale} sizeKey="vertical" cover />}
        </div>
        <div className="verticals__body">
          <ProjectTitle as="h2" title={title} className="title--vertical" />
          <p className="u-label verticals__count">{mediaCountLabel(project, t)}</p>
          {description && <p className="verticals__note">{description}</p>}
        </div>
      </Link>
    </li>
  )
}

/**
 * Photography: shoots, never a wall of anonymous images.
 *
 * Each entry leads with one full-width frame at its own proportions and opens
 * into its own gallery.
 */
function PhotographyIndex({ projects }: { projects: Project[] }) {
  const { t } = useLocale()

  return (
    <ul className="shoots" aria-label={t.a11y.projectList}>
      {projects.map((project) => (
        <ShootEntry key={project.id} project={project} />
      ))}
    </ul>
  )
}

function ShootEntry({ project }: { project: Project }) {
  const { locale, t } = useLocale()
  const reveal = useReveal<HTMLLIElement>()
  const gallery = project.gallery ?? []
  const lead = gallery[0]?.image
  const strip = gallery.slice(1, 4)
  const title = projectTitle(project, locale)
  const description = text(project.description, locale)

  return (
    <li className="shoots__item" ref={reveal} data-reveal="focus">
      <Link className="shoots__link" to={path.project(locale, project.slug)}>
        {lead && (
          <div className="shoots__lead">
            <Image image={lead} locale={locale} sizeKey="feature" />
          </div>
        )}
        <div className="shoots__body">
          <ProjectTitle as="h2" title={title} className="title--shoot" />
          <p className="u-label shoots__count">{t.work.photoCount(gallery.length)}</p>
          {description && <p className="shoots__note">{description}</p>}
        </div>
        {strip.length > 0 && (
          <div className="shoots__strip" aria-hidden="true">
            {strip.map((item) => (
              <Image
                key={item.id}
                image={item.image}
                locale={locale}
                sizeKey="vertical"
                cover
                className="shoots__strip-frame"
              />
            ))}
          </div>
        )}
      </Link>
    </li>
  )
}

export function CategoryPage({ category }: { category: Category }) {
  const { locale, t } = useLocale()
  const { pathname } = useLocation()
  const projects = projectsInCategory(category)
  const meta = t.categories[category]

  useHead({
    title: `${meta.label} · ${meta.name} — ${seo.defaultTitle[locale]}`,
    description:
      locale === 'fr'
        ? `${meta.name} — ${t.work.projectCount(projects.length)} d’Omar Bougamha, vidéaste à Tunis.`
        : `${meta.name} — ${t.work.projectCount(projects.length)} by Omar Bougamha, videographer in Tunis.`,
    pathname,
    locale,
  })

  return (
    <div className="page page--category" data-category={category}>
      <div className="u-container">
        <SectionHead
          as="h1"
          index={`${t.work.title} — ${meta.label}`}
          title={meta.name}
          note={t.work.projectCount(projects.length)}
          action={
            <Link className="button button--line" to={path.work(locale)}>
              <span aria-hidden="true">← </span>
              {t.work.allWork}
            </Link>
          }
        />
      </div>

      <div className="u-container">
        {projects.length === 0 && <p className="empty">{t.work.empty}</p>}
        {projects.length > 0 && category === '16-9' && <HorizontalIndex projects={projects} />}
        {projects.length > 0 && category === '9-16' && <VerticalIndex projects={projects} />}
        {projects.length > 0 && category === 'photography' && (
          <PhotographyIndex projects={projects} />
        )}
      </div>
    </div>
  )
}
