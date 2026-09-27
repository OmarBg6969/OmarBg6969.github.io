import { Link, useLocation } from 'react-router-dom'

import { projectsInCategory } from '@content/projects/index.ts'
import { seo } from '@content/site.config.ts'
import type { Category } from '@content/types.ts'
import { FormatSelector } from '@/components/FormatSelector.tsx'
import { useHead } from '@/lib/head.tsx'
import { useLocale } from '@/lib/locale.tsx'
import { path } from '@/lib/routes.ts'
import { SheetEntry } from './WorkPage.tsx'
/**
 * A category is the same contact sheet, already filtered.
 *
 * It used to be three different bespoke layouts — an editorial row index, a
 * portrait grid and a photography spread — each with a full-viewport heading
 * above it. They were handsome and they were slow to scan: entering a format
 * showed one or two projects. The sheet shows the whole category at once, and
 * the dedicated routes still exist for anyone who has one bookmarked.
 *
 * The three format cards repeat at the foot of the page. Without them, leaving
 * 16:9 for 9:16 meant going back to the homepage to find the selector again.
 */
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
      <div className="u-container u-index work__head">
        <p className="u-label work__eyebrow">
          <Link className="work__back" to={path.work(locale)}>
            <span aria-hidden="true">← </span>
            {t.work.allWork}
          </Link>
        </p>
        <h1 className="work__title u-display">{meta.name}</h1>
        <p className="u-label work__count">{t.work.projectCount(projects.length)}</p>
      </div>

      <div className="u-container u-index">
        {projects.length === 0 ? (
          <p className="empty">{t.work.empty}</p>
        ) : (
          <ol className="index-sheet" aria-label={t.a11y.projectList}>
            {projects.map((project, i) => (
              <SheetEntry key={project.id} project={project} n={i + 1} />
            ))}
          </ol>
        )}
      </div>

      <div className="u-container u-index category__formats">
        <h2 className="u-label selected__formats-title">{t.home.selectFormat}</h2>
        <FormatSelector />
      </div>
    </div>
  )
}
