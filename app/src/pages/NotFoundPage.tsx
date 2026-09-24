import { Link, useLocation } from 'react-router-dom'

import { identity } from '@content/site.config.ts'
import { useHead } from '@/lib/head.tsx'
import { useLocale } from '@/lib/locale.tsx'
import { path } from '@/lib/routes.ts'

export function NotFoundPage() {
  const { locale, t } = useLocale()
  const { pathname } = useLocation()

  useHead({
    title: `${t.notFound.title} — ${identity.name}`,
    description: t.notFound.lead,
    pathname,
    locale,
    noindex: true,
  })

  return (
    <div className="page page--404">
      <div className="u-narrow notfound">
        <p className="u-label">404</p>
        <h1 className="notfound__title u-display">{t.notFound.title}</h1>
        <p className="notfound__lead">{t.notFound.lead}</p>
        <p className="notfound__actions">
          <Link className="button button--solid" to={path.work(locale)}>
            {t.notFound.toWork}
          </Link>
          <Link className="button button--line" to={path.home(locale)}>
            {t.notFound.toHome}
          </Link>
        </p>
      </div>
    </div>
  )
}
