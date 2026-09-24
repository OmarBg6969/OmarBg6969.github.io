import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react'

/**
 * Media queries are an external store, so they are read as one. This gives the
 * right value on the first client render instead of a frame of "false" that
 * then corrects itself, and returns `false` during prerendering — the
 * conservative branch everywhere: no intro, no hover preview, no parallax.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (typeof window === 'undefined' || !window.matchMedia) return () => {}
      const list = window.matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    [query],
  )

  const getSnapshot = useCallback(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia(query).matches
  }, [query])

  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}

/** True when the reader has asked for reduced motion. Updates live. */
export function useReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}

/** True on devices whose primary pointer can hover precisely. */
export function useFinePointer(): boolean {
  return useMediaQuery('(hover: hover) and (pointer: fine)')
}

/**
 * The reader is on a metered or slow connection, or has asked to save data.
 * Used to skip the intro and to refuse to start preview videos.
 */
export function prefersLightweight(): boolean {
  if (typeof navigator === 'undefined') return false
  const connection = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string }
    }
  ).connection
  if (!connection) return false
  if (connection.saveData) return true
  return connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g'
}

/**
 * Reveal-on-scroll.
 *
 * The element is only hidden once the observer is attached, so with JavaScript
 * disabled or broken the content is simply visible. The observer disconnects
 * after the first intersection and on unmount — nothing is left listening.
 */
export function useReveal<T extends HTMLElement>(options?: {
  threshold?: number
  rootMargin?: string
  /** Skip the hidden state entirely, e.g. for above-the-fold content. */
  disabled?: boolean
}) {
  const ref = useRef<T>(null)
  const threshold = options?.threshold ?? 0.15
  const rootMargin = options?.rootMargin ?? '0px 0px -8% 0px'
  const disabled = options?.disabled ?? false

  useEffect(() => {
    const element = ref.current
    if (!element || disabled) return

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      element.setAttribute('data-reveal-state', 'in')
      return
    }

    element.setAttribute('data-reveal-armed', 'true')

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute('data-reveal-state', 'in')
          observer.disconnect()
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold, rootMargin, disabled])

  return ref
}

/**
 * Small pointer-driven parallax, for large screens with a fine pointer only.
 * Movement is capped at a few pixels — enough to suggest depth, never enough to
 * make a reader chase a moving target. Removed entirely on touch.
 */
export function usePointerDepth<T extends HTMLElement>(strength = 10) {
  const ref = useRef<T>(null)
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const wide = useMediaQuery('(min-width: 900px)')

  useEffect(() => {
    const element = ref.current
    if (!element || !fine || reduced || !wide) return

    let frame = 0
    const onMove = (event: PointerEvent) => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const x = (event.clientX / window.innerWidth - 0.5) * 2
        const y = (event.clientY / window.innerHeight - 0.5) * 2
        element.style.setProperty('--depth-x', `${(x * strength).toFixed(2)}px`)
        element.style.setProperty('--depth-y', `${(y * strength).toFixed(2)}px`)
      })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
      element.style.removeProperty('--depth-x')
      element.style.removeProperty('--depth-y')
    }
  }, [fine, reduced, wide, strength])

  return ref
}
