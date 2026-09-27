import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

import { identity } from '@content/site.config.ts'
import { useLocale } from '@/lib/locale.tsx'
import { path, translatePath } from '@/lib/routes.ts'
import { setTheme, useThemeAttribute, type Theme } from '@/lib/theme.ts'

function ThemeToggle() {
  const { t } = useLocale()
  const theme = useThemeAttribute()
  const next: Theme = theme === 'dark' ? 'light' : 'dark'

  return (
    <button
      type="button"
      className="chip chip--icon"
      onClick={() => setTheme(next)}
      aria-label={next === 'light' ? t.nav.switchToLight : t.nav.switchToDark}
      aria-pressed={theme === 'light'}
      title={next === 'light' ? t.nav.switchToLight : t.nav.switchToDark}
    >
      <span aria-hidden="true" className="chip__glyph">
        {theme === 'dark' ? '◑' : '◐'}
      </span>
    </button>
  )
}

function LanguageSwitch() {
  const { locale, t } = useLocale()
  const { pathname, search, hash } = useLocation()
  const other = locale === 'en' ? 'fr' : 'en'

  return (
    <div className="lang" role="group" aria-label={t.nav.language}>
      <span className="lang__current" aria-current="true">
        {locale.toUpperCase()}
      </span>
      <span className="lang__sep" aria-hidden="true">
        /
      </span>
      <Link
        className="lang__other"
        to={{ pathname: translatePath(pathname, other), search, hash }}
        hrefLang={other}
      >
        {other.toUpperCase()}
      </Link>
    </div>
  )
}

export function Header() {
  const { locale, t } = useLocale()
  const { pathname } = useLocation()
  const [openedAt, setOpenedAt] = useState<string | null>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  // Open only while the reader is still on the page they opened it from, so a
  // navigation closes it without a second render pass.
  const open = openedAt === pathname
  const setOpen = useCallback(
    (next: boolean) => setOpenedAt(next ? pathname : null),
    [pathname],
  )

  useEffect(() => {
    if (!open) return

    /*
     * The panel is a full-screen sheet, so it is a modal and has to behave like
     * one: the page behind it neither scrolls nor takes focus. It used to do
     * only the first of those — thirty controls stayed tabbable behind a sheet
     * that covered them, which is how a keyboard reader gets lost.
     */
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
        return
      }
      if (event.key !== 'Tab') return

      const panel = panelRef.current
      if (!panel) return
      const focusable = [...panel.querySelectorAll<HTMLElement>('a[href], button')].filter(
        (el) => el.offsetParent !== null,
      )
      if (focusable.length === 0) return
      const first = focusable[0]!
      const last = focusable[focusable.length - 1]!
      const active = document.activeElement

      // Tab off either end wraps, and anything outside is pulled back in.
      if (event.shiftKey && (active === first || !panel.contains(active))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (active === last || !panel.contains(active))) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panelRef.current?.querySelector<HTMLElement>('a')?.focus()
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previous
    }
  }, [open, setOpen])

  const links = [
    { to: path.work(locale), label: t.nav.work },
    { to: path.about(locale), label: t.nav.about, hash: true },
    { to: path.contact(locale), label: t.nav.contact, hash: true },
  ]

  return (
    <>
      <header className="header">
      <a className="header__skip" href="#main">
        {t.nav.skipToContent}
      </a>

      <div className="header__inner u-container">
        <Link to={path.home(locale)} className="header__logo">
          <span className="header__logo-name">{identity.name}</span>
        </Link>

        <nav className="header__nav" aria-label={t.nav.menu}>
          <ul className="header__links">
            {links.map((link) =>
              link.hash ? (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ) : (
                <li key={link.label}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) => (isActive ? 'is-active' : undefined)}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="header__controls">
          <LanguageSwitch />
          <ThemeToggle />
          <button
            type="button"
            className="header__burger"
            ref={toggleRef}
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            <span className="u-visually-hidden">{open ? t.nav.closeMenu : t.nav.openMenu}</span>
            <span className="header__burger-bars" data-open={open || undefined} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>
      </header>

      {/*
        Not a shrunken desktop header: a full-height sheet with large targets
        and its own typographic scale. It deliberately does not repeat the
        language and theme controls — the header row sits above the sheet and
        keeps showing them, and two controls with the same name on one screen
        is a worse answer than one.
      */}
      <div
        id="mobile-nav"
        className="mobile-nav"
        data-open={open || undefined}
        ref={panelRef}
        hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label={t.nav.menu}
      >
        <nav aria-label={t.nav.menu}>
          <ul className="mobile-nav__links">
            <li>
              <Link to={path.home(locale)}>{t.nav.home}</Link>
            </li>
            {links.map((link) => (
              <li key={link.label}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  )
}
