import type { Project } from '../types.ts'
import { ROLE, youtube } from './_helpers.ts'

/**
 * Seven vertical advertisements for Nociceptol, produced by Please.tn.
 *
 * They are `videos`, not `episodes`: seven pieces of one campaign, published
 * alongside each other rather than in sequence, and calling them episodes would
 * invent a running order that does not exist.
 *
 * Every one was confirmed 2160x3840 on YouTube.
 *
 * Source: supplied by Omar; dimensions and durations read off YouTube.
 */
const STUDIO = {
  camera: ['Sony FX3'],
  lighting: ['Amaran', 'Godox'],
}

const ROLES = [ROLE.camera, ROLE.lighting]

export const nociceptolCampaign: Project = {
  id: 'please-nociceptol',
  slug: 'nociceptol-campaign',
  status: 'published',
  title: { en: 'Nociceptol', fr: 'Nociceptol' },
  categories: ['9-16'],
  primaryCategory: '9-16',
  contentKind: 'video',
  mediaGrouping: 'videos',
  authorship: 'contributor',
  credits: {
    client: 'Nociceptol',
    production: 'Please.tn',
    roles: ROLES,
    ...STUDIO,
  },
  year: 2026,
  featured: false,
  order: -50,
  videos: [
    youtube({
      id: '01',
      videoId: 'QOXhSZmspuk',
      dimensions: { width: 2160, height: 3840 },
      durationSeconds: 17,
      posterKey: 'please/nociceptol-01',
      posterAlt: {
        en: 'A woman pulling a navy Nociceptol cap down over her eyes against a bright blue background, with the words “écran”, “bruit” and “pression” around her.',
        fr: 'Une femme rabattant une casquette Nociceptol bleu marine sur ses yeux devant un fond bleu vif, entourée des mots « écran », « bruit » et « pression ».',
      },
      originalTitle: 'NOCICEPTOL PUB',
      credits: { ...STUDIO, roles: ROLES },
    }),
    youtube({
      id: '02',
      videoId: 'aGReYzrczCg',
      dimensions: { width: 2160, height: 3840 },
      durationSeconds: 11,
      posterKey: 'please/nociceptol-02',
      posterAlt: {
        en: 'Overhead view of a woman lying on a dark pillow, holding a navy Nociceptol eye mask against her white t-shirt.',
        fr: 'Vue en plongée d’une femme allongée sur un oreiller sombre, tenant un masque de nuit Nociceptol bleu marine contre son t-shirt blanc.',
      },
      originalTitle: 'NOCICEPTOL pub 2',
      credits: { ...STUDIO, roles: ROLES },
    }),
    youtube({
      id: '03',
      videoId: 'pDcT6sx91CQ',
      dimensions: { width: 2160, height: 3840 },
      durationSeconds: 28,
      posterKey: 'please/nociceptol-03',
      posterAlt: {
        en: 'A woman in a green armchair wearing a navy Nociceptol eye mask, the product box resting on the chair arm.',
        fr: 'Une femme dans un fauteuil vert portant un masque Nociceptol bleu marine, la boîte du produit posée sur l’accoudoir.',
      },
      originalTitle: 'NOCICEPTOL pub 3',
      credits: { ...STUDIO, roles: ROLES },
    }),
    youtube({
      id: '04',
      videoId: 's2Sn18UhBQ0',
      dimensions: { width: 2160, height: 3840 },
      durationSeconds: 19,
      posterKey: 'please/nociceptol-04',
      posterAlt: {
        en: 'A woman with her eyes closed holding a small tube to her temple, against a dark background.',
        fr: 'Une femme, les yeux fermés, portant un petit tube à sa tempe, sur fond sombre.',
      },
      originalTitle: 'NOCICEPTOL pub 4',
      credits: { ...STUDIO, roles: ROLES },
    }),
    youtube({
      id: '05',
      videoId: '2l9wgTI3_5A',
      dimensions: { width: 2160, height: 3840 },
      durationSeconds: 28,
      posterKey: 'please/nociceptol-05',
      posterAlt: {
        en: 'A pale blue Nociceptol elbow support worn on a forearm, with the line “une coudière” above it.',
        fr: 'Une coudière Nociceptol bleu clair portée à l’avant-bras, surmontée de la mention « une coudière ».',
      },
      originalTitle: 'nociceptol pub 5',
      credits: { ...STUDIO, roles: ROLES },
    }),
    youtube({
      id: '06',
      videoId: 'cpCG6vJDfHE',
      dimensions: { width: 2160, height: 3840 },
      durationSeconds: 18,
      posterKey: 'please/nociceptol-06',
      posterAlt: {
        en: 'A bent arm wearing a pale blue Nociceptol elbow support, captioned “la coudière Nociceptol”.',
        fr: 'Un bras plié portant une coudière Nociceptol bleu clair, légendé « la coudière Nociceptol ».',
      },
      originalTitle: 'NOCICEPTOL PUB 6',
      credits: { ...STUDIO, roles: ROLES },
    }),
    youtube({
      id: '07',
      videoId: 'fV05-xnz9Eg',
      dimensions: { width: 2160, height: 3840 },
      durationSeconds: 21,
      posterKey: 'please/nociceptol-07',
      posterAlt: {
        en: 'Two hands holding a knee wearing a pale blue Nociceptol support.',
        fr: 'Deux mains tenant un genou portant une genouillère Nociceptol bleu clair.',
      },
      originalTitle: 'NOCICEPTOL PUB 7',
      credits: { ...STUDIO, roles: ROLES },
    }),
  ],
}
