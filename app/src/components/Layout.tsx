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
 * or screen-reader user is not left in the old page's footer.
 *
 * A hash link is scrolled here rather than left to the browser. The browser
 * only performs a fragment scroll for a navigation it made itself; a router
 * push writes #about into the address bar without moving the page at all, so
 * About and Contact in the header changed the URL and nothing else whenever
 * the reader was already on the homepage. Focus follows the scroll, because a
 * keyboard reader who asks for a section and is left at the top of the page is
 * worse off than one who never clicked.
 *
 * How far below the header it lands is not decided here: the page declares
 * `scroll-padding-block-start`, which this and a real fragment navigation
 * both respect — see base.css.
 *
 * Keyed on `key` as well as the path, because clicking About while already at
 * #about changes neither: the reader would have scrolled away, asked for the
 * section again and been given nothing. A repeat navigation gets a new key,
 * so it scrolls back the way a plain anchor would.
 */
function useRouteChange() {
  const { pathname, hash, key } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const first = useRef(true)

  useEffect(() => {
    stopActivePreview()

    const wasFirst = first.current
    first.current = false

    if (hash) {
      // Synchronously, not in a requestAnimationFrame: an effect already runs
      // after the new route has been committed to the DOM, so the target is
      // there to be found. A frame callback also never fires in a tab that is
      // not visible, which would have left a link opened in a background tab
      // sitting at the top of the page when the reader finally looked at it.
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target) {
        const reduced =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches
        target.scrollIntoView({
          behavior: (wasFirst || reduced ? 'instant' : 'smooth') as ScrollBehavior,
          block: 'start',
        })
        // preventScroll, so focusing cannot undo the position just set.
        target.focus({ preventScroll: true })
      }
      return
    }

    if (wasFirst) return

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    mainRef.current?.focus({ preventScroll: true })
    return
  }, [pathname, hash, key])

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
