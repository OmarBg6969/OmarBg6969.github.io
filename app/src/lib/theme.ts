/**
 * Theme.
 *
 * Rules, in order:
 *  1. A manual choice always wins and persists.
 *  2. With no manual choice, follow the system preference, live.
 *  3. With no manual choice and no system signal, dark.
 *
 * The very first paint is handled by an inline script in app/index.html, so the
 * correct palette is on <html> before any CSS is parsed and there is no flash.
 * This module only owns changes made after that.
 */
import { useCallback, useSyncExternalStore } from 'react'

export type Theme = 'dark' | 'light'

export const THEME_STORAGE_KEY = 'ob:theme'

/** Inlined verbatim into the document head. Keep it small and dependency-free. */
export const THEME_BOOT_SCRIPT = `(function(){try{
var k='${THEME_STORAGE_KEY}';var s=localStorage.getItem(k);
var t=s==='light'||s==='dark'?s:(window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');
document.documentElement.setAttribute('data-theme',t);
if(s)document.documentElement.setAttribute('data-theme-locked','true');
}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`

export function readStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

export function systemTheme(): Theme {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark'
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

export function currentTheme(): Theme {
  if (typeof document === 'undefined') return 'dark'
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'
}

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme)
}

/**
 * The Exposure transition: a single full-bleed wash of the incoming ground
 * colour, driven by the Web Animations API so it cannot leave residue behind if
 * it is interrupted. Reduced motion gets the switch with no wash at all.
 */
function exposure(next: Theme, swap: () => void) {
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reduced || typeof document.body.animate !== 'function') {
    swap()
    return
  }

  const veil = document.createElement('div')
  veil.className = 'ob-exposure'
  veil.setAttribute('aria-hidden', 'true')
  veil.style.background = next === 'light' ? '#edeae3' : '#0a0a0c'
  document.body.append(veil)

  const animation = veil.animate(
    [{ opacity: 0 }, { opacity: 1, offset: 0.45 }, { opacity: 0 }],
    { duration: 460, easing: 'cubic-bezier(0.4, 0, 0.1, 1)' },
  )

  // Swap under the brightest part of the wash, not before it.
  window.setTimeout(swap, 200)

  // Three ways out, because a wash that outlives its animation would sit over
  // the whole page: normal completion, a hard deadline, and the tab being
  // backgrounded (which pauses the animation and with it its own cleanup).
  const remove = () => {
    animation.cancel()
    veil.remove()
    document.removeEventListener('visibilitychange', onHide)
  }
  const onHide = () => {
    if (document.visibilityState === 'hidden') {
      swap()
      remove()
    }
  }
  document.addEventListener('visibilitychange', onHide)
  window.setTimeout(remove, 900)
  animation.finished.then(remove, () => remove())
}

export function setTheme(theme: Theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    /* private mode: the choice still applies for this page view */
  }
  document.documentElement.setAttribute('data-theme-locked', 'true')
  exposure(theme, () => applyTheme(theme))
}

/**
 * The live theme, read from the one place that actually holds it: the
 * `data-theme` attribute the boot script writes before first paint.
 *
 * Treating the attribute as an external store means the control shows the right
 * state on its very first render — no flash of the wrong icon — and it stays
 * correct however the attribute changed: the toggle, or the system preference
 * moving while the reader has not chosen.
 */
export function useThemeAttribute(): Theme {
  const subscribe = useCallback((onChange: () => void) => {
    if (typeof window === 'undefined') return () => {}

    const observer = new MutationObserver(onChange)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

    // While no manual choice has been made, the system still leads.
    const query = window.matchMedia?.('(prefers-color-scheme: light)')
    const onSystemChange = (event: MediaQueryListEvent) => {
      if (document.documentElement.getAttribute('data-theme-locked') === 'true') return
      applyTheme(event.matches ? 'light' : 'dark')
    }
    query?.addEventListener('change', onSystemChange)

    return () => {
      observer.disconnect()
      query?.removeEventListener('change', onSystemChange)
    }
  }, [])

  return useSyncExternalStore(subscribe, currentTheme, () => 'dark' as Theme)
}
