import { Link, useLocation } from 'react-router-dom'

import {
  CATEGORIES,
  coverImage,
  mediaCountLabel,
  projectsInCategory,
  publishedProjects,
} from '@content/projects/index.ts'
import { seo } from '@content/site.config.ts'
import type { Project } from '@content/types.ts'
import { Image } from '@/components/Image.tsx'
import { PreviewFrame } from '@/components/PreviewFrame.tsx'
import { ProjectTitle, projectTitle } from '@/components/ProjectTitle.tsx'
import { SectionHead } from '@/components/SectionHead.tsx'
import { useHead } from '@/lib/head.tsx'
import { useLocale } from '@/lib/locale.tsx'
import { useReveal } from '@/lib/motion.ts'
import { path } from '@/lib/routes.ts'

function WorkCard({ project }: { project: Project }) {
  const { locale, t } = useLocale()
  const reveal = useReveal<HTMLElement>()
  const cover = coverImage(project)
  const video = project.videos?.[0]
  const title = projectTitle(project, locale)
  const category = t.categories[project.primaryCategory]

  return (
    <article className="card" ref={reveal} data-reveal data-format={project.primaryCategory}>
      <Link className="card__link" to={path.project(locale, project.slug)}>
        <div className="card__media">
          {video ? (
            <PreviewFrame video={video} locale={locale} sizeKey="gallery" cover />
          ) : (
            cover && <Image image={cover} locale={locale} sizeKey="gallery" cover />
          )}
        </div>
        <div className="card__body">
          <ProjectTitle as="h3" title={title} className="title--card" />
          <p className="u-label card__meta">
            <span>{category.label}</span>
            <span aria-hidden="true"> · </span>
            <span>{mediaCountLabel(project, t)}</span>
            {project.credits?.production && (
              <>
                <span aria-hidden="true"> · </span>
                <span>{project.credits.production}</span>
              </>
            )}
          </p>
        </div>
      </Link>
    </article>
  )
}

export function WorkPage() {
  const { locale, t } = useLocale()
  const { pathname } = useLocation()

  useHead({
    title: `${t.work.title} — ${seo.defaultTitle[locale]}`,
    description: seo.defaultDescription[locale],
    pathname,
    locale,
  })

  return (
    <div className="page page--work">
      <div className="u-container">
        <SectionHead as="h1" index="Work" title={t.work.title} note={t.work.lead} />
      </div>

      {/* Format selection is available here too, as plain links — the
          homepage interaction is not the only route into a category. */}
      <nav className="u-container work__formats" aria-label={t.work.formats}>
        <ul>
          {CATEGORIES.map((category) => (
            <li key={category}>
              <Link className="chip chip--link" to={path.category(locale, category)}>
                <span className="chip__label">{t.categories[category].label}</span>
                <span className="chip__note">
                  {t.work.projectCount(projectsInCategory(category).length)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="u-container">
        {publishedProjects.length === 0 ? (
          <p className="empty">{t.work.empty}</p>
        ) : (
          <div className="grid grid--work" aria-label={t.a11y.projectList}>
            {publishedProjects.map((project) => (
              <WorkCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
