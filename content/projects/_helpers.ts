/**
 * Small constructors used by the project files. They exist so a project record
 * only ever carries facts a person knows — which media, what it shows, who did
 * what — while widths, intrinsic sizes and URL shapes come from the generated
 * media manifest.
 */
import { aspectFor } from '../aspect.ts'
import { mediaManifest, type MediaKey } from '../media-manifest.ts'
import { photoManifest, type ShootKey } from '../photo-manifest.ts'
import { official } from '../title.ts'
import type {
  Dimensions,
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

/**
 * One photograph from the imported masters.
 *
 * Its widths and intrinsic size come from the import manifest, which also
 * records the master filename it was built from — so a project file only
 * carries what a person knows: which photograph, and what is in it.
 */
export function shot(
  id: string,
  key: ShootKey,
  alt: Localized,
  caption?: LocalizedOptional,
): PhotoMedia {
  const entry = photoManifest[key]
  return {
    kind: 'photo',
    id,
    image: {
      base: '/m/' + key,
      widths: [...entry.widths],
      fallback: entry.fallback,
      width: entry.width,
      height: entry.height,
      alt,
    },
    ...(caption ? { caption } : {}),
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
  /**
   * The finished video's real pixel size, read off the platform. Supply it and
   * the aspect is derived from it; omit it only for records made before it was
   * checked, which then fall back to 16:9.
   */
  dimensions?: Dimensions
  durationSeconds?: number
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
    aspect: input.dimensions
      ? aspectFor(input.dimensions.width, input.dimensions.height)
      : '16:9',
    ...(input.dimensions ? { dimensions: input.dimensions } : {}),
    poster: img(input.posterKey, input.posterAlt),
    originalTitle:
      typeof input.originalTitle === 'string' ? official(input.originalTitle) : input.originalTitle,
    ...(input.durationSeconds ? { durationSeconds: input.durationSeconds } : {}),
    ...(input.label ? { label: input.label } : {}),
    ...(input.credits ? { credits: input.credits } : {}),
  }
}

/**
 * A video hosted on Vimeo.
 *
 * Used where a piece cannot be served from YouTube — two of these edits are cut
 * to licensed music that YouTube's Content ID blocks worldwide, so the YouTube
 * upload plays for nobody. The Vimeo id is the public source; the blocked
 * YouTube id stays in content/intake.ts as provenance rather than as a fallback
 * link that would send a visitor to an unplayable page.
 */
export function vimeo(input: VimeoInput): VideoMedia {
  return {
    kind: 'video',
    id: input.id,
    provider: 'vimeo',
    source: input.videoId,
    watchUrl: 'https://vimeo.com/' + input.videoId,
    aspect: input.dimensions
      ? aspectFor(input.dimensions.width, input.dimensions.height)
      : '16:9',
    ...(input.dimensions ? { dimensions: input.dimensions } : {}),
    poster: img(input.posterKey, input.posterAlt),
    originalTitle:
      typeof input.originalTitle === 'string' ? official(input.originalTitle) : input.originalTitle,
    ...(input.durationSeconds ? { durationSeconds: input.durationSeconds } : {}),
    ...(input.label ? { label: input.label } : {}),
    ...(input.credits ? { credits: input.credits } : {}),
  }
}

interface VimeoInput {
  id: string
  /** The numeric Vimeo id, never the share URL. */
  videoId: string
  posterKey: MediaKey
  posterAlt: Localized
  originalTitle: string | OfficialTitle
  dimensions?: Dimensions
  durationSeconds?: number
  label?: LocalizedOptional
  credits?: VideoMedia['credits']
}

interface ReelInput {
  /** Two-digit reel number, matching media/video/reels/reel-NN.mp4. */
  n: string
  posterAlt: Localized
  /**
   * The title card burned into the film. These reels were never published on a
   * platform, so this is the only title they have — and it is the one a reader
   * sees in the first second of the video.
   */
  originalTitle?: string | OfficialTitle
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
    ...(input.originalTitle
      ? {
          originalTitle:
            typeof input.originalTitle === 'string'
              ? official(input.originalTitle)
              : input.originalTitle,
        }
      : {}),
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
  /**
   * The cut only. Kept separate from `editing` because claiming a grade Omar
   * did not do would be inventing a credit.
   */
  videoEditing: {
    label: { en: 'Video editing', fr: 'Montage vidéo' },
    phrase: { en: 'video editing', fr: 'le montage vidéo' },
  },
  /** Camera work done on a gimbal, where that is what was confirmed. */
  cameraGimbal: {
    label: { en: 'Camera & gimbal', fr: 'Cadrage & stabilisateur' },
    phrase: { en: 'camera and gimbal operation', fr: 'le cadrage au stabilisateur' },
  },
  photography: {
    label: { en: 'Photography', fr: 'Photographie' },
    phrase: { en: 'photography', fr: 'la photographie' },
  },
} satisfies Record<string, Role>
