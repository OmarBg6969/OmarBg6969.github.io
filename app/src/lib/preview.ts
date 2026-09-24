/**
 * Preview playback controller.
 *
 * Exactly one muted preview may play anywhere on the site at a time. Starting a
 * second one stops the first, and any preview stops when it scrolls out of
 * view, when the tab is hidden, or when its component unmounts.
 *
 * Previews never start on touch, never start under reduced motion, and never
 * start on a save-data connection. Every one of them is muted and
 * `playsinline`; the poster underneath is always the real fallback.
 */
import { prefersLightweight } from './motion.ts'

let active: HTMLVideoElement | null = null

function stop(video: HTMLVideoElement) {
  video.pause()
  try {
    video.currentTime = 0
  } catch {
    /* not seekable yet */
  }
  if (active === video) active = null
}

export function stopActivePreview() {
  if (active) stop(active)
}

export function canPreview(): boolean {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return false
  return !prefersLightweight()
}

export async function playPreview(video: HTMLVideoElement) {
  if (!canPreview()) return
  if (active && active !== video) stop(active)
  active = video
  video.muted = true
  video.loop = true
  video.playsInline = true
  try {
    await video.play()
  } catch {
    // Autoplay refused: the poster stays, which is the intended fallback.
    if (active === video) active = null
  }
}

export function stopPreview(video: HTMLVideoElement) {
  stop(video)
}

/** Stops whatever is playing when the tab goes to the background. */
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') stopActivePreview()
  })
}
