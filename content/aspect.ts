/**
 * Aspect ratios, derived from the real thing.
 *
 * A finished video's shape is a fact about the file, not about the URL it was
 * shared from: a /shorts/ link can hold a landscape film and a youtu.be link a
 * portrait one. So a record carries the published pixel dimensions and the
 * aspect is computed from them, which means the player, the poster box, the
 * playlist thumbnail and the listing can never disagree with the source.
 */
import type { VideoAspect } from './types.ts'

/** The shapes the layout has real rules for, with their ratios. */
const SUPPORTED: [VideoAspect, number][] = [
  ['16:9', 16 / 9],
  ['9:16', 9 / 16],
  ['4:5', 4 / 5],
  ['1:1', 1],
]

/**
 * The supported aspect closest to the given dimensions.
 *
 * Nearest-match rather than exact, because a finished export is occasionally a
 * pixel or two off a clean ratio; the distance is measured in log space so
 * 2:1 is not judged nearer to 1:1 than 1:2 is.
 */
export function aspectFor(width: number, height: number): VideoAspect {
  if (!(width > 0) || !(height > 0)) {
    throw new Error('aspectFor needs real positive dimensions')
  }
  const ratio = Math.log(width / height)
  let best = SUPPORTED[0]!
  for (const candidate of SUPPORTED) {
    if (Math.abs(Math.log(candidate[1]) - ratio) < Math.abs(Math.log(best[1]) - ratio)) {
      best = candidate
    }
  }
  return best[0]
}

export function orientationOf(width: number, height: number): 'portrait' | 'landscape' | 'square' {
  if (height > width) return 'portrait'
  if (width > height) return 'landscape'
  return 'square'
}
