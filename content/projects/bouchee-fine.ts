import type { Project } from '../types.ts'
import { ROLE, vimeo } from './_helpers.ts'

/**
 * One vertical advertising film for Bouchée Fine, produced by Please.tn.
 *
 * The public source is Vimeo. This edit is cut to licensed music that YouTube
 * blocks worldwide, so the YouTube upload plays for nobody; its id is kept as
 * provenance in content/intake.ts rather than offered here as a fallback link
 * to a page that will not play.
 *
 * One video, which is what Omar supplied. An earlier intake note guessed four;
 * that guess is withdrawn rather than carried forward.
 *
 * Source: supplied by Omar; dimensions and duration read off the Vimeo upload.
 */
export const boucheeFine: Project = {
  id: 'please-bouchee-fine',
  slug: 'bouchee-fine',
  status: 'published',
  title: { en: 'Bouchée Fine', fr: 'Bouchée Fine' },
  categories: ['9-16'],
  primaryCategory: '9-16',
  contentKind: 'video',
  mediaGrouping: 'films',
  authorship: 'contributor',
  credits: {
    client: 'Bouchée Fine',
    production: 'Please.tn',
    roles: [ROLE.camera, ROLE.lighting],
    camera: ['Sony FX3'],
    lighting: ['Amaran'],
  },
  year: 2026,
  featured: false,
  order: -20,
  videos: [
    vimeo({
      id: '01',
      videoId: '1230502704',
      dimensions: { width: 1080, height: 1920 },
      durationSeconds: 76,
      posterKey: 'please/bouchee-fine-01',
      posterAlt: {
        en: 'A chef in an embroidered black chef’s jacket working over a pan in a dark kitchen.',
        fr: 'Un chef en veste de cuisine noire brodée s’activant au-dessus d’une poêle dans une cuisine sombre.',
      },
      // The title it was published under. The Vimeo upload is named after a
      // working file ("BOUCHEE FINE_V2"), which is not a title anyone wrote.
      originalTitle: 'BOUCHEE FINE',
    }),
  ],
}
