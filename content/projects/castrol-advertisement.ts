import type { Project } from '../types.ts'
import { ROLE, youtube } from './_helpers.ts'

/**
 * One vertical advertising film for Castrol, produced by Please.tn.
 *
 * The brand is spelled `Castrol`; the upload is titled `CASTROLE PUB`, and that
 * spelling is preserved verbatim as the published title rather than corrected,
 * because the published title is a fact about the upload and the brand name is
 * a fact about the brand.
 *
 * A DJI Mic 2 is recorded under audio equipment. That is what was used on the
 * shoot — it does not make Omar the sound recordist, and no such role is
 * claimed.
 *
 * Source: supplied by Omar; dimensions and duration read off YouTube.
 */
export const castrolAdvertisement: Project = {
  id: 'please-castrol',
  slug: 'castrol-advertisement',
  status: 'published',
  title: { en: 'Castrol', fr: 'Castrol' },
  categories: ['9-16'],
  primaryCategory: '9-16',
  contentKind: 'video',
  mediaGrouping: 'films',
  authorship: 'contributor',
  credits: {
    client: 'Castrol',
    production: 'Please.tn',
    roles: [ROLE.camera],
    camera: ['Sony FX3'],
    audio: ['DJI Mic 2'],
  },
  year: 2026,
  featured: true,
  order: -60,
  videos: [
    youtube({
      id: '01',
      videoId: 'jj3JE7hcP3g',
      dimensions: { width: 2160, height: 3840 },
      durationSeconds: 88,
      posterKey: 'please/castrol-01',
      posterAlt: {
        en: 'An oil-stained hand lifting a green Castrol CRB Turbomax container by its handle.',
        fr: 'Une main tachée d’huile soulevant un bidon vert Castrol CRB Turbomax par sa poignée.',
      },
      originalTitle: 'CASTROLE PUB',
    }),
  ],
}
