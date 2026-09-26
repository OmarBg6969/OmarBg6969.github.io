import type { Project } from '../types.ts'
import { ROLE, youtube } from './_helpers.ts'

/**
 * One film shot at the Mövenpick spa for Please.tn, on a gimbal.
 *
 * The finished video is 3840x2160 — landscape, not the portrait the rest of
 * this batch is. It was read off the upload once YouTube finished processing
 * it; the placeholder category this record carried while it was unavailable was
 * marked as a guess, and this replaces it.
 *
 * What the film actually shows is an evening event at the venue — guests, a
 * terrace, a presentation — rather than a spa treatment. The description and
 * the poster alt text say what is in the frame and nothing beyond it.
 *
 * Source: supplied by Omar; dimensions and duration read off YouTube.
 */
export const movenpickSpa: Project = {
  id: 'please-movenpick-spa',
  slug: 'movenpick-spa',
  status: 'published',
  title: { en: 'Mövenpick Spa', fr: 'Mövenpick Spa' },
  description: {
    en: 'An evening event at the venue, shot on a gimbal.',
    fr: 'Une soirée sur place, tournée au stabilisateur.',
  },
  categories: ['16-9'],
  primaryCategory: '16-9',
  contentKind: 'video',
  mediaGrouping: 'films',
  authorship: 'contributor',
  credits: {
    client: 'Mövenpick Spa',
    production: 'Please.tn',
    roles: [ROLE.cameraGimbal],
    camera: ['Sony FX3'],
    stabilisation: ['DJI RS 3 Pro'],
  },
  year: 2026,
  featured: true,
  order: -80,
  videos: [
    youtube({
      id: '01',
      videoId: 'gz6PZEuVvRY',
      dimensions: { width: 3840, height: 2160 },
      durationSeconds: 84,
      posterKey: 'please/movenpick-01',
      posterAlt: {
        en: 'Guests standing and talking on a planted terrace at dusk, under parasols and warm lighting.',
        fr: 'Des invités debout qui discutent sur une terrasse plantée au crépuscule, sous des parasols et un éclairage chaud.',
      },
      originalTitle: 'Movenpick SPA PUB',
    }),
  ],
}
