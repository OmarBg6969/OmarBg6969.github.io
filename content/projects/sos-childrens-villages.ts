import type { Project } from '../types.ts'
import { official } from '../title.ts'
import { ROLE, youtube } from './_helpers.ts'

/**
 * Post-production only. The original site recorded no camera or lighting
 * credit for this film, so none is claimed here.
 *
 * Source: legacy/original-site/Gallery.html; YouTube oEmbed, checked 2026-09-24.
 */
export const sosChildrensVillages: Project = {
  id: 'freesh-sos-villages',
  slug: 'sos-childrens-villages',
  status: 'published',
  officialTitle: official('قرى أطفال SOS تونس ... شنيا الحالة وشنوا يستحقوا ؟'),
  title: {
    en: 'SOS Children’s Villages Tunisia',
    fr: 'Villages d’enfants SOS Tunisie',
  },
  /* The contribution is stated by the credit line, so it is not repeated here. */
  description: {
    en: 'A report on SOS Children’s Villages in Tunisia.',
    fr: 'Un reportage sur les villages d’enfants SOS en Tunisie.',
  },
  categories: ['16-9'],
  primaryCategory: '16-9',
  contentKind: 'video',
  mediaGrouping: 'films',
  authorship: 'contributor',
  credits: {
    production: 'Freesh',
    productionPublished: true,
    roles: [ROLE.editing],
    editing: ['Adobe Premiere Pro'],
  },
  featured: false,
  order: 5,
  videos: [
    youtube({
      id: '01',
      videoId: 'H2bJOsHEuAM',
      posterKey: 'poster/yt-04',
      posterAlt: {
        en: 'Title card for the SOS Children’s Villages Tunisia report.',
        fr: 'Carton-titre du reportage sur les villages d’enfants SOS Tunisie.',
      },
      originalTitle: 'قرى أطفال SOS تونس ... شنيا الحالة وشنوا يستحقوا ؟',
    }),
  ],
}
