import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import { useLocale } from '@/lib/locale.tsx'
import { stopActivePreview } from '@/lib/preview.ts'
import { Footer } from './Footer.tsx'
import { Header } from './Header.tsx'

/**
 * Scroll and focus handling across client-side navigation.
 *
 * A new route starts at the top with focus on the main landmark, so a keyboard
 * or screen-reader user is not left in the old page's footer. A same-page hash
 * link keeps the browser's own behaviour.
 */
function useRouteChange() {
  const { pathname, hash } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const first = useRef(true)

  useEffect(() => {
    stopActivePreview()

    if (first.current) {
      first.current = false
      return
    }
    if (hash) return

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname, hash])

  return mainRef
}

export function Layout() {
  const { locale, t } = useLocale()
  const { pathname } = useLocation()
  const mainRef = useRouteChange()

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  return (
    <>
      <Header />
      {/*
        `key` restarts the route transition on each navigation. The animation is
        a short opacity settle on the content only — it never covers the page,
        never delays the new route, and is neutralised under reduced motion.
      */}
      <main
        id="main"
        className="main"
        ref={mainRef}
        tabIndex={-1}
        aria-label={t.a11y.mainContent}
        key={pathname}
      >
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
