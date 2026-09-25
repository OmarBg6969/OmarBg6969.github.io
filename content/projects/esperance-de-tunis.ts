import type { Project } from '../types.ts'
import { official } from '../title.ts'
import { ROLE, youtube } from './_helpers.ts'

/**
 * Single-film sports report for the Freesh channel.
 * Source: legacy/original-site/Gallery.html; YouTube oEmbed, checked 2026-09-24.
 */
export const esperanceDeTunis: Project = {
  id: 'freesh-esperance-report',
  slug: 'esperance-de-tunis-report',
  status: 'published',
  officialTitle: official('الحقيقة الكاملة حول حل الترجي التونسي و هبوطو للقسم الثاني'),
  title: {
    en: 'Espérance de Tunis — The Full Story',
    fr: 'Espérance de Tunis — toute l’histoire',
  },
  description: {
    en: 'A report on the dissolution of Espérance de Tunis and its relegation to the second division.',
    fr: 'Un reportage sur la dissolution de l’Espérance de Tunis et sa relégation en deuxième division.',
  },
  categories: ['16-9'],
  primaryCategory: '16-9',
  contentKind: 'video',
  mediaGrouping: 'films',
  authorship: 'contributor',
  credits: {
    production: 'Freesh',
    productionPublished: true,
    roles: [ROLE.camera, ROLE.lighting],
    camera: ['Sony A7III'],
    lens: ['Sigma 24-70mm'],
    lighting: ['Godox'],
  },
  featured: false,
  order: 4,
  videos: [
    youtube({
      id: '01',
      videoId: 'aTsfwMZQx3A',
      posterKey: 'poster/yt-09',
      posterAlt: {
        en: 'Title card for the Espérance de Tunis report.',
        fr: 'Carton-titre du reportage sur l’Espérance de Tunis.',
      },
      originalTitle: 'الحقيقة الكاملة حول حل الترجي التونسي و هبوطو للقسم الثاني',
    }),
  ],
}
