import { Link } from 'react-router-dom'

import { contact, identity, legacyCredit } from '@content/site.config.ts'
import { useLocale } from '@/lib/locale.tsx'
import { path } from '@/lib/routes.ts'

export function Footer() {
  const { locale, t } = useLocale()
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner u-container">
        <div className="footer__brand">
          <p className="footer__name u-display">{identity.name}</p>
          <p className="u-label">{identity.title[locale]}</p>
        </div>

        <nav className="footer__nav" aria-label={t.nav.menu}>
          <ul>
            <li>
              <Link to={path.work(locale)}>{t.nav.work}</Link>
            </li>
            <li>
              <Link to={path.contact(locale)}>{t.nav.contact}</Link>
            </li>
            {/* Rendered only when the value exists — never a dead link. */}
            {contact.linkedin && (
              <li>
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer me">
                  {t.contact.linkedin}
                  <span aria-hidden="true"> ↗</span>
                </a>
              </li>
            )}
          </ul>
        </nav>

        <div className="footer__meta">
          <p className="u-label">
            © {year} {identity.name}
          </p>
          <p className="footer__credit">{legacyCredit[locale]}</p>
        </div>
      </div>
    </footer>
  )
}
