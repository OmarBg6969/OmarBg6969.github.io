import type { Project } from '../types.ts'
import { official } from '../title.ts'
import { ROLE, youtube } from './_helpers.ts'

/**
 * Two episodes of a documentary series on Tunisian court cases, published on
 * the Freesh channel. Grouped from the shared series title and the EP1 / EP2
 * numbering in the published YouTube titles.
 *
 * Source: legacy/original-site/Gallery.html; YouTube oEmbed, checked 2026-09-24.
 */
const SINGLE_CAMERA = {
  camera: ['Sony A7III'],
  lens: ['Sigma 24-70mm'],
  lighting: ['Godox'],
}

export const tunisianCourtStories: Project = {
  id: 'freesh-court-stories',
  slug: 'tunisian-court-stories',
  status: 'published',
  /*
   * The series is published under this Arabic title and nothing else. The
   * English and French lines below are translations of it, never replacements.
   */
  officialTitle: official('حكايات محاكم تونسية'),
  title: {
    en: 'Tunisian Court Stories',
    fr: 'Histoires de tribunaux tunisiens',
  },
  description: {
    en: 'Two episodes, shot and lit on location.',
    fr: 'Deux épisodes, cadrés et éclairés en décor réel.',
  },
  categories: ['16-9'],
  primaryCategory: '16-9',
  contentKind: 'video',
  mediaGrouping: 'episodes',
  authorship: 'contributor',
  credits: {
    production: 'Freesh',
    productionPublished: true,
    roles: [ROLE.camera, ROLE.lighting],
    ...SINGLE_CAMERA,
  },
  featured: true,
  order: 2,
  videos: [
    youtube({
      id: '01',
      videoId: 'kZO9d5Ou5p8',
      posterKey: 'poster/yt-07',
      posterAlt: {
        en: 'Tunisian Court Stories episode 1 title card.',
        fr: 'Carton-titre du premier épisode d’Histoires de tribunaux tunisiens.',
      },
      originalTitle: 'حكايات محاكم تونسية EP1 - بوليس عمل كمين يخي توقف هو والمجرم؟',
      credits: { ...SINGLE_CAMERA, roles: [ROLE.camera, ROLE.lighting] },
    }),
    youtube({
      id: '02',
      videoId: 'XaVtbrxw0wU',
      posterKey: 'poster/yt-10',
      posterAlt: {
        en: 'Tunisian Court Stories episode 2 title card.',
        fr: 'Carton-titre du deuxième épisode d’Histoires de tribunaux tunisiens.',
      },
      originalTitle: 'حكايات محاكم تونسية EP2 - ينجم تعليق على الفايسبوك يدخل للحبس؟',
      credits: { ...SINGLE_CAMERA, roles: [ROLE.camera, ROLE.lighting] },
    }),
  ],
}
