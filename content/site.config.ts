/**
 * Everything that identifies the site. Edit this file to change identity,
 * contact details, the portrait, or the showreel — no components involved.
 * See docs/EDITING.md for step-by-step instructions.
 */
import type { Localized, ResponsiveImage } from './types.ts'

export const SITE_URL = 'https://omar-bougamha.website'

/**
 * The portrait. VERIFIED: a real photograph of Omar from the previous site
 * (media/portrait/omar-bougamha.jpeg, 3206x2595).
 *
 * TO REPLACE: drop the new file at media/portrait/omar-bougamha.jpeg, run
 * `npm run media -- --force`, adjust the crop in scripts/build-media.mjs if the
 * framing needs it, then update `alt` below. Nothing else changes.
 */
export const portrait: ResponsiveImage = {
  base: '/m/portrait/omar',
  widths: [480, 800, 1200],
  fallback: '/m/portrait/omar-fallback.jpg',
  width: 800,
  height: 1290,
  alt: {
    en: 'Omar Bougamha, photographed against a plain grey backdrop.',
    fr: 'Omar Bougamha, photographié sur un fond gris uni.',
  },
}

/**
 * The object in the middle of the hero.
 *
 * WHAT IS THERE NOW: nothing photographic. `image` is null, and the hero
 * draws an original vector lens mark instead — concentric rings and an
 * aperture, in the site's own monoline idiom, painted in `currentColor` so it
 * is correct in both themes. It is a graphic, not a photograph, and it is
 * marked decorative in the markup. It deliberately claims nothing: no camera
 * body, no model name, no exposure numbers.
 *
 * WHY NOT A CAMERA PHOTOGRAPH: the repository holds no picture of Omar's own
 * Sony FX3, and the only camera photograph in the media folder belongs to the
 * archived Selected Stills project and shows a table of film bodies that are
 * not his. Using a manufacturer's press render would be someone else's
 * licensed image, and a generated one would be a picture of equipment Omar
 * does not own presented as if he did.
 *
 * TO PUT THE REAL CAMERA THERE: photograph the FX3 — ideally on a plain or
 * cut-out background, lit from one side, roughly square — save it as
 * `media/hero/camera.jpeg`, run `npm run media`, then replace the null below
 * with the generated entry, for example:
 *
 *   image: {
 *     base: '/m/hero/camera',
 *     widths: [420, 840],
 *     fallback: '/m/hero/camera-fallback.jpg',
 *     width: 840, height: 840,
 *     alt: { en: "Omar's camera.", fr: 'Le boîtier d’Omar.' },
 *   }
 *
 * The hero swaps to the photograph on its own; no component needs editing. If
 * the lens it carries is named anywhere, name it only from what the photograph
 * actually shows.
 */
export const heroVisual: { image: ResponsiveImage | null } = {
  image: null,
}

/**
 * Contact channels. A channel with no value is not rendered at all — no dead
 * links, no placeholder text.
 *
 * VERIFIED against the previous live site (legacy/original-site/index.html).
 * Omar should still confirm the phone number is the one he wants published.
 */
export const contact = {
  email: 'omar.bougamha@gmail.com' as string | undefined,
  /** E.164 for the tel: link. */
  phone: '+21658098724' as string | undefined,
  /** How the number is shown to a reader. */
  phoneDisplay: '+216 58 098 724' as string | undefined,
  linkedin: 'https://www.linkedin.com/in/omar-bougamha-7a3a63234/' as string | undefined,
}

/**
 * The signature wordmark.
 *
 * An original monoline drawing of the name — a brand graphic, and never a
 * legal or electronic signature. It carries no colour: the site paints it with
 * `currentColor` through a CSS mask, so one file serves both themes.
 *
 * TO REPLACE: drop a new single-colour SVG at public/brand/signature.svg with
 * the same viewBox proportions, or point `src` somewhere else. Nothing in
 * app/ needs touching.
 */
export const signature = {
  src: '/brand/signature.svg',
  /** viewBox proportions, so the box is reserved before the file arrives. */
  ratio: '552 / 132',
  alt: { en: 'Omar Bougamha', fr: 'Omar Bougamha' } satisfies Localized,
}

export const identity = {
  name: 'Omar Bougamha',
  title: { en: 'Videographer', fr: 'Vidéaste' } satisfies Localized,
  study: {
    en: 'Cinema & Audiovisual Arts Student',
    fr: 'Étudiant en cinéma et arts audiovisuels',
  } satisfies Localized,
  specialisation: { en: 'Image & Lighting', fr: 'Image & lumière' } satisfies Localized,
  location: { en: 'Tunis, Tunisia', fr: 'Tunis, Tunisie' } satisfies Localized,
}

/**
 * Disciplines shown in the context section. Supporting copy only — the hero
 * deliberately carries one title, not a stack of them.
 */
export const disciplines: Localized[] = [
  { en: 'Cinematography', fr: 'Cinématographie' },
  { en: 'Camera operating', fr: 'Cadrage' },
  { en: 'Lighting', fr: 'Éclairage' },
  { en: 'Photography', fr: 'Photographie' },
  { en: 'Editing', fr: 'Montage' },
]

/**
 * The showreel does not exist yet.
 *
 * TO ENABLE: set `enabled: true` and fill in `provider` + `source` with a real
 * video. While disabled, nothing about it renders — no empty section, no
 * placeholder player.
 */
export const showreel = {
  enabled: false,
  provider: 'youtube' as 'youtube' | 'vimeo',
  source: '',
  poster: '',
}

/**
 * Site credit carried over from the previous site's footer, where it read
 * "Site créé par Moune Meftah". Preserved as an attribution for the original
 * build; the wording now scopes it to that version.
 */
export const legacyCredit = {
  en: 'Previous version of this site built by Moune Meftah.',
  fr: 'Version précédente de ce site réalisée par Moune Meftah.',
} satisfies Localized

export const seo = {
  defaultTitle: {
    en: 'Omar Bougamha — Videographer',
    fr: 'Omar Bougamha — Vidéaste',
  } satisfies Localized,
  defaultDescription: {
    en: 'Selected video and photography work by Omar Bougamha, videographer based in Tunis, Tunisia. Image and lighting for documentary, podcast and brand work.',
    fr: "Sélection de travaux vidéo et photo d'Omar Bougamha, vidéaste basé à Tunis, Tunisie. Image et lumière pour le documentaire, le podcast et la marque.",
  } satisfies Localized,
  /** Open Graph image, generated from the portrait derivative set. */
  ogImage: '/m/portrait/omar-fallback.jpg',
  ogImageWidth: 800,
  ogImageHeight: 1290,
}

/** Dark is the principal art direction; system preference wins on first visit. */
export const themeDefault = 'dark' as const
