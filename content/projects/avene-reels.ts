import type { Project } from '../types.ts'
import { ROLE, youtube } from './_helpers.ts'

/**
 * Two vertical films for Avène, produced by Please.tn and shot on a pharmacy
 * set.
 *
 * Kept separate from Avène Event: same brand, different job. `Avène Reels` is a
 * grouping label rather than a published title, which is what `titleRole`
 * records.
 *
 * The microphone model was never supplied, so the credit says only what is
 * known. Inventing a model would be inventing equipment.
 *
 * Source: supplied by Omar; dimensions and durations read off YouTube. The
 * first poster is a frame taken from the film itself — YouTube had not yet
 * generated a portrait thumbnail for it, and a cropped 16:9 one would have
 * thrown away most of the frame.
 */
const SET = {
  camera: ['Sony FX3'],
  lighting: ['Amaran tube light', 'Amaran lights'],
  audio: ['RØDE microphone'],
}

const ROLES = [ROLE.camera, ROLE.lighting]

export const aveneReels: Project = {
  id: 'please-avene-reels',
  slug: 'avene-reels',
  status: 'published',
  title: { en: 'Avène Reels', fr: 'Reels Avène' },
  titleRole: 'collection',
  categories: ['9-16'],
  primaryCategory: '9-16',
  contentKind: 'video',
  mediaGrouping: 'reels',
  authorship: 'contributor',
  credits: {
    client: 'Avène',
    production: 'Please.tn',
    roles: ROLES,
    ...SET,
  },
  year: 2026,
  featured: false,
  order: -10,
  videos: [
    youtube({
      id: '01',
      videoId: 'pOCcJrbXSv0',
      dimensions: { width: 2160, height: 3840 },
      durationSeconds: 213,
      posterKey: 'please/avene-reels-01',
      posterAlt: {
        en: 'A woman in a white coat holding up an orange Avène sunscreen tube behind a counter, shelves of product behind her.',
        fr: 'Une femme en blouse blanche brandissant un tube de protection solaire Avène orange derrière un comptoir, des étagères de produits derrière elle.',
      },
      originalTitle: 'Avène x Raja jomni',
      credits: { ...SET, roles: ROLES },
    }),
    youtube({
      id: '02',
      videoId: 'hApqioXJB0M',
      dimensions: { width: 2160, height: 3840 },
      durationSeconds: 89,
      posterKey: 'please/avene-reels-02',
      posterAlt: {
        en: 'A man in a white coat over an orange t-shirt raising one finger, in the same warm-lit pharmacy set.',
        fr: 'Un homme en blouse blanche sur un t-shirt orange levant l’index, dans le même décor de pharmacie à la lumière chaude.',
      },
      originalTitle: 'Avène x Heni Chaker',
      credits: { ...SET, roles: ROLES },
    }),
  ],
}
