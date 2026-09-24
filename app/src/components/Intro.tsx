import { useEffect } from 'react'

import { prefersLightweight } from '@/lib/motion.ts'

const SESSION_KEY = 'ob:intro-played'
const MAX_DURATION = 1100

/**
 * Is this visit eligible for the intro?
 *
 * Deliberately conservative. Anything suggesting the reader does not want it or
 * cannot afford it means no intro at all — and "no intro" is the same page,
 * just without the overlay.
 */
function eligible(): boolean {
  if (typeof window === 'undefined') return false
  try {
    if (sessionStorage.getItem(SESSION_KEY)) return false
  } catch {
    return false
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if (document.visibilityState !== 'visible') return false
  if (prefersLightweight()) return false
  // A device with very few cores will spend its budget better on the hero.
  if (typeof navigator !== 'undefined' && (navigator.hardwareConcurrency ?? 8) <= 2) return false
  return true
}

/**
 * A short focus pull over a hero that is already there.
 *
 * This is an overlay, never a gate: the markup underneath is complete and
 * interactive from the first paint. The overlay's own markup is always in the
 * document and is invisible unless JavaScript sets `data-intro="running"` on
 * the root — so it costs no render work, causes no hydration mismatch, and
 * simply never appears when the visit is not eligible.
 *
 * It always clears on its own timer, so a slow portrait never leaves anyone
 * looking at a blank ground.
 */
export function Intro() {
  useEffect(() => {
    if (!eligible()) return
    try {
      sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      /* the intro simply plays again next time */
    }

    const root = document.documentElement
    root.setAttribute('data-intro', 'running')

    const clear = () => root.removeAttribute('data-intro')
    const timer = window.setTimeout(clear, MAX_DURATION)

    // Leaving the tab mid-intro ends it; coming back should not resume a
    // half-finished animation.
    const onHide = () => {
      if (document.visibilityState === 'hidden') {
        window.clearTimeout(timer)
        clear()
      }
    }
    document.addEventListener('visibilitychange', onHide)

    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', onHide)
      clear()
    }
  }, [])

  return (
    <div className="intro" aria-hidden="true">
      <div className="intro__ground" />
      <div className="intro__bar intro__bar--top" />
      <div className="intro__bar intro__bar--bottom" />
      <div className="intro__reticle">
        <span className="intro__corner intro__corner--tl" />
        <span className="intro__corner intro__corner--tr" />
        <span className="intro__corner intro__corner--bl" />
        <span className="intro__corner intro__corner--br" />
      </div>
    </div>
  )
}
