/**
 * Small constructors used by the project files. They exist so a project record
 * only ever carries facts a person knows — which media, what it shows, who did
 * what — while widths, intrinsic sizes and URL shapes come from the generated
 * media manifest.
 */
import { mediaManifest, type MediaKey } from '../media-manifest.ts'
import { official } from '../title.ts'
import type {
  Localized,
  LocalizedOptional,
  OfficialTitle,
  PhotoMedia,
  ResponsiveImage,
  Role,
  VideoMedia,
} from '../types.ts'

export function img(key: MediaKey, alt: Localized): ResponsiveImage {
  const entry = mediaManifest[key]
  return {
    base: '/m/' + key,
    widths: [...entry.widths],
    fallback: entry.fallback,
    width: entry.width,
    height: entry.height,
    alt,
  }
}

export function photo(
  id: string,
  key: MediaKey,
  alt: Localized,
  caption?: LocalizedOptional,
): PhotoMedia {
  return { kind: 'photo', id, image: img(key, alt), ...(caption ? { caption } : {}) }
}

interface YoutubeInput {
  id: string
  videoId: string
  posterKey: MediaKey
  posterAlt: Localized
  /**
   * The title exactly as published on YouTube, in its own script. Pass the
   * string and the script is detected; pass an object to state it yourself.
   */
  originalTitle: string | OfficialTitle
  label?: LocalizedOptional
  credits?: VideoMedia['credits']
}

export function youtube(input: YoutubeInput): VideoMedia {
  return {
    kind: 'video',
    id: input.id,
    provider: 'youtube',
    source: input.videoId,
    watchUrl: 'https://www.youtube.com/watch?v=' + input.videoId,
    aspect: '16:9',
    poster: img(input.posterKey, input.posterAlt),
    originalTitle:
      typeof input.originalTitle === 'string' ? official(input.originalTitle) : input.originalTitle,
    ...(input.label ? { label: input.label } : {}),
    ...(input.credits ? { credits: input.credits } : {}),
  }
}

interface ReelInput {
  /** Two-digit reel number, matching media/video/reels/reel-NN.mp4. */
  n: string
  posterAlt: Localized
  label?: LocalizedOptional
  durationSeconds?: number
  credits?: VideoMedia['credits']
}

export function reel(input: ReelInput): VideoMedia {
  const key = ('reel/reel-' + input.n) as MediaKey
  return {
    kind: 'video',
    id: 'reel-' + input.n,
    provider: 'file',
    source: '/media/video/reels/reel-' + input.n + '.mp4',
    aspect: '9:16',
    poster: img(key, input.posterAlt),
    preview: '/m/reel/reel-' + input.n + '-preview.mp4',
    ...(input.label ? { label: input.label } : {}),
    ...(input.durationSeconds ? { durationSeconds: input.durationSeconds } : {}),
    ...(input.credits ? { credits: input.credits } : {}),
  }
}

/**
 * Roles Omar performed, written once so they read identically everywhere.
 *
 * Each role carries two forms. `label` heads a metadata row; `phrase` is the
 * same role written to sit inside a sentence, which French needs articles for
 * and English does not.
 */
export const ROLE = {
  camera: {
    label: { en: 'Camera', fr: 'Cadrage' },
    phrase: { en: 'camera', fr: 'le cadrage' },
  },
  lighting: {
    label: { en: 'Lighting', fr: 'Lumière' },
    phrase: { en: 'lighting', fr: 'la lumière' },
  },
  editing: {
    label: { en: 'Editing & grading', fr: 'Montage & étalonnage' },
    phrase: { en: 'editing', fr: 'le montage' },
  },
  photography: {
    label: { en: 'Photography', fr: 'Photographie' },
    phrase: { en: 'photography', fr: 'la photographie' },
  },
} satisfies Record<string, Role>
