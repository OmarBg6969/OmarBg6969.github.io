import type { Project } from '../types.ts'
import { ROLE, youtube } from './_helpers.ts'

/**
 * Two vertical advertisements produced by Please.tn and shot in studio.
 *
 * Three spellings of this brand are in play: `Derma Padella`, which Omar
 * supplied and which is used as the project and client name; `DERMA PAELLA`,
 * which is how both uploads are titled and is therefore preserved verbatim in
 * `originalTitle`; and `derma Pella`, which is what the packaging in the first
 * film reads. The difference is flagged for Omar rather than resolved here —
 * guessing which is the real trading name would be inventing a client.
 *
 * Source: supplied by Omar; dimensions and durations read off YouTube.
 */
const STUDIO = {
  camera: ['Sony FX3'],
  lighting: ['Amaran'],
}

const ROLES = [ROLE.camera, ROLE.lighting]

export const dermaPadella: Project = {
  id: 'please-derma-padella',
  slug: 'derma-padella',
  status: 'published',
  title: { en: 'Derma Padella', fr: 'Derma Padella' },
  description: {
    en: 'Shot in studio.',
    fr: 'Tourné en studio.',
  },
  categories: ['9-16'],
  primaryCategory: '9-16',
  contentKind: 'video',
  mediaGrouping: 'videos',
  authorship: 'contributor',
  credits: {
    client: 'Derma Padella',
    production: 'Please.tn',
    roles: ROLES,
    ...STUDIO,
  },
  year: 2026,
  featured: false,
  order: -30,
  videos: [
    youtube({
      id: '01',
      videoId: 'e-8sHbV1NvQ',
      dimensions: { width: 1080, height: 1920 },
      durationSeconds: 17,
      posterKey: 'please/derma-padella-01',
      posterAlt: {
        en: 'A mint green carton and tube of Instant Youth Cream on a white surface beside a monstera leaf, with the line “c’est un effet réel”.',
        fr: 'Un étui et un tube vert d’eau d’Instant Youth Cream sur une surface blanche, à côté d’une feuille de monstera, avec la mention « c’est un effet réel ».',
      },
      originalTitle: 'DERMA PAELLA PUB 1',
      credits: { ...STUDIO, roles: ROLES },
    }),
    youtube({
      id: '02',
      videoId: 'xVqNhGk-dlc',
      dimensions: { width: 2160, height: 3840 },
      durationSeconds: 15,
      posterKey: 'please/derma-padella-02',
      posterAlt: {
        en: 'Three slim applicator pens held up against a pink background, with the line “le soin expert pour une densité réelle”.',
        fr: 'Trois stylos applicateurs fins tenus devant un fond rose, avec la mention « le soin expert pour une densité réelle ».',
      },
      originalTitle: 'DERMA PAELLA PUB 2',
      credits: { ...STUDIO, roles: ROLES },
    }),
  ],
}
