import { Link, useLocation, useSearchParams } from 'react-router-dom'

import {
  CATEGORIES,
  coverImage,
  mediaCountLabel,
  projectsInCategory,
  publishedProjects,
} from '@content/projects/index.ts'
import { seo } from '@content/site.config.ts'
import type { Category, Project } from '@content/types.ts'
import { Image } from '@/components/Image.tsx'
import { PreviewFrame } from '@/components/PreviewFrame.tsx'
import { ProjectTitle, projectTitle } from '@/components/ProjectTitle.tsx'
import { useHead } from '@/lib/head.tsx'
import { useLocale } from '@/lib/locale.tsx'
import { path } from '@/lib/routes.ts'

/**
 * One entry on the contact sheet.
 *
 * The whole tile is the link, so the target is the picture and the title
 * together rather than a line of text. The poster is cropped into a shared
 * canvas on purpose — the project page plays it uncropped.
 */
export function SheetEntry({ project, n }: { project: Project; n: number }) {
  const { locale, t } = useLocale()
  const cover = coverImage(project)
  const video = project.videos?.[0]
  const title = projectTitle(project, locale)
  const category = t.categories[project.primaryCategory]
  const producer = project.credits?.production ?? project.credits?.client

  return (
    <li className="sheet__item">
      <Link className="sheet__link" to={path.project(locale, project.slug)}>
        <div className="sheet__frame">
          <span className="sheet__number" aria-hidden="true">
            {String(n).padStart(2, '0')}
          </span>
          {video ? (
            <PreviewFrame video={video} locale={locale} sizeKey="tile" cover />
          ) : (
            cover && <Image image={cover} locale={locale} sizeKey="tile" cover />
          )}
          <span className="sheet__format" aria-hidden="true">
            {category.label}
          </span>
        </div>

        <div className="sheet__body">
          <ProjectTitle as="h3" title={title} />
          <p className="u-label sheet__facts">
            <span>{mediaCountLabel(project, t)}</span>
            {producer && (
              <>
                <span aria-hidden="true">·</span>
                <span>{producer}</span>
              </>
            )}
          </p>
        </div>
      </Link>
    </li>
  )
}

/**
 * Format filters.
 *
 * They read the category straight out of `?format=`, so a filtered view is a
 * real URL a visitor can keep, and "All" is simply the absence of one. The
 * dedicated /work/16-9 style routes still exist and still prerender — this is
 * a faster way through the same work, not a replacement for them.
 *
 * Each choice pushes a history entry rather than replacing one: the URL changes
 * visibly, so Back has to undo the filter. Replacing meant Back left /work
 * altogether, which is not what a visitor who just narrowed a list expects.
 */
function FormatFilter({
  active,
  counts,
}: {
  active: Category | null
  counts: Record<Category, number>
}) {
  const { t } = useLocale()

  const options: { key: Category | null; label: string; count: number }[] = [
    { key: null, label: t.work.allWork, count: publishedProjects.length },
    ...CATEGORIES.map((category) => ({
      key: category,
      label: t.categories[category].label,
      count: counts[category],
    })),
  ]

  return (
    <div className="filters" role="group" aria-label={t.work.formats}>
      {options.map((option) => {
        const selected = option.key === active
        return (
          <Link
            key={option.key ?? 'all'}
            className="filters__tab"
            to={option.key ? `?format=${option.key}` : '.'}
            aria-current={selected ? 'true' : undefined}
          >
            <span className="filters__label">{option.label}</span>
            <span className="filters__count">{option.count}</span>
          </Link>
        )
      })}
    </div>
  )
}

export function WorkPage() {
  const { locale, t } = useLocale()
  const { pathname } = useLocation()
  const [params] = useSearchParams()

  const requested = params.get('format')
  const active = CATEGORIES.includes(requested as Category) ? (requested as Category) : null
  const shown = active ? projectsInCategory(active) : publishedProjects

  const counts = Object.fromEntries(
    CATEGORIES.map((category) => [category, projectsInCategory(category).length]),
  ) as Record<Category, number>

  useHead({
    title: `${t.work.title} — ${seo.defaultTitle[locale]}`,
    description: seo.defaultDescription[locale],
    // A filtered view is the same page of the same work: it must not compete
    // with /work in search results.
    pathname,
    locale,
  })

  return (
    <div className="page page--work">
      <div className="u-container u-index work__head">
        <p className="u-label work__eyebrow">{t.work.title}</p>
        <h1 className="work__title u-display">{t.work.lead}</h1>
        <FormatFilter active={active} counts={counts} />
      </div>

      <div className="u-container u-index">
        {shown.length === 0 ? (
          <p className="empty">{t.work.empty}</p>
        ) : (
          <ol className="index-sheet" aria-label={t.a11y.projectList}>
            {shown.map((project, i) => (
              <SheetEntry key={project.id} project={project} n={i + 1} />
            ))}
          </ol>
        )}
      </div>
    </div>
  )
}
