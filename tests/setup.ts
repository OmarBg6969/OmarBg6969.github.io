/**
 * jsdom does not implement matchMedia, and the app uses it for every
 * responsive, motion and pointer decision. The stub reports "no match", which
 * is the conservative branch everywhere: no intro, no hover previews, no
 * pointer parallax — the same experience a touch device or a reduced-motion
 * reader gets.
 */
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

if (!window.matchMedia) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })) as unknown as typeof window.matchMedia
}

if (!window.requestAnimationFrame) {
  window.requestAnimationFrame = ((cb: FrameRequestCallback) =>
    setTimeout(() => cb(performance.now()), 0) as unknown as number) as typeof requestAnimationFrame
}

// jsdom has no layout engine, so nothing ever intersects. Reveal-on-scroll
// treats a missing observer as "show it", which is exactly what tests should
// see.
if (!('IntersectionObserver' in window)) {
  Object.defineProperty(window, 'IntersectionObserver', { value: undefined, writable: true })
}

afterEach(() => cleanup())
