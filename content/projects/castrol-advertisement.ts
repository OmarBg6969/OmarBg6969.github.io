import type { Project } from '../types.ts'
import { ROLE, vimeo } from './_helpers.ts'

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
 * The public source is Vimeo. The YouTube upload of this edit is blocked
 * worldwide over its soundtrack, so it plays for nobody; it is kept as
 * provenance in content/intake.ts rather than linked from here, because a
 * fallback link to an unplayable page is worse than no fallback at all.
 *
 * Source: supplied by Omar; dimensions and duration read off the Vimeo upload.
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
    vimeo({
      id: '01',
      videoId: '1230502617',
      dimensions: { width: 1080, height: 1920 },
      durationSeconds: 88,
      posterKey: 'please/castrol-01',
      posterAlt: {
        en: 'A man speaking to camera beside a white truck cab, a green Castrol CRB Turbomax container in front of him.',
        fr: 'Un homme s’adressant à la caméra à côté de la cabine d’un camion blanc, un bidon vert Castrol CRB Turbomax devant lui.',
      },
      // The title it was published under. The Vimeo upload is named after a
      // working file ("CASTROLE,vf7"), which is not a title anyone wrote.
      originalTitle: 'CASTROLE PUB',
    }),
  ],
}
