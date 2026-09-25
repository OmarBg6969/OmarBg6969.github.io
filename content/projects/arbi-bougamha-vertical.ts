import type { Project } from '../types.ts'
import { ROLE, reel } from './_helpers.ts'

/**
 * Two vertical films credited in the original site to Arbi Bougamha.
 * Shot and lit by Omar on an iPhone with a single umbrella.
 *
 * Source: legacy/original-site/Gallery.html (REELS_DATA reel-4, reel-5).
 * Note: that page paired reel 4 with Reel5.png and reel 5 with Reel4.jpg. The
 * pairing was right and the filenames were misleading; verified by comparing
 * each poster against the video's own frames before renaming.
 */
const IPHONE_UMBRELLA = {
  camera: ['iPhone 14 Pro Max'],
  lighting: [ 'Umbrella' ],
}

export const arbiBougamhaVertical: Project = {
  id: 'arbi-bougamha-vertical',
  slug: 'arbi-bougamha-vertical',
  status: 'published',
  title: {
    en: 'Arbi Bougamha — Vertical Films',
    fr: 'Arbi Bougamha — Films verticaux',
  },
  titleRole: 'collection',
  description: {
    en: 'Two pieces to camera, lit with a single umbrella and shot on a phone.',
    fr: 'Deux prises de parole face caméra, éclairées avec un seul parapluie et tournées au téléphone.',
  },
  categories: ['9-16'],
  primaryCategory: '9-16',
  contentKind: 'video',
  mediaGrouping: 'reels',
  authorship: 'contributor',
  credits: {
    production: 'Arbi Bougamha',
    productionPublished: true,
    roles: [ROLE.camera, ROLE.lighting],
    ...IPHONE_UMBRELLA,
  },
  featured: false,
  order: 2,
  videos: [
    reel({
      n: '04',
      durationSeconds: 24,
      posterAlt: {
        en: 'A man in a hat and suit speaking to camera in a room of pottery and folk decor.',
        fr: 'Un homme en chapeau et costume s’adressant à la caméra dans une pièce ornée de poteries et d’objets traditionnels.',
      },
      credits: { ...IPHONE_UMBRELLA, roles: [ROLE.camera, ROLE.lighting] },
    }),
    reel({
      n: '05',
      durationSeconds: 42,
      posterAlt: {
        en: 'A man speaking to camera in a furnished room, with an Arabic caption across the frame.',
        fr: 'Un homme s’adressant à la caméra dans une pièce meublée, avec un titre en arabe en travers de l’image.',
      },
      credits: { ...IPHONE_UMBRELLA, roles: [ROLE.camera, ROLE.lighting] },
    }),
  ],
}
