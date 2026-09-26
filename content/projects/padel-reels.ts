import type { Project } from '../types.ts'
import { ROLE, youtube } from './_helpers.ts'

/**
 * Vertical films shot on padel courts for Please.tn.
 *
 * No client is recorded: the four pieces name different events, clubs and
 * players, so there is no single commissioning brand to claim. Please.tn
 * produced them; Omar operated the camera.
 *
 * All four are published. Two of them finished processing on YouTube a day
 * after the others and were held privately until they did; they are back at the
 * numbers Omar gave them, so the running order and the shareable `?video=`
 * links are the ones he asked for.
 *
 * Source: supplied by Omar with the YouTube links; every dimension below was
 * read off the finished video on YouTube, not assumed from the link shape.
 */
const CAMERA = {
  camera: ['Sony FX3'],
}

export const padelReels: Project = {
  id: 'please-padel-reels',
  slug: 'padel-reels',
  status: 'published',
  title: { en: 'Padel Reels', fr: 'Padel Reels' },
  titleRole: 'collection',
  description: {
    en: 'Vertical films shot on padel courts.',
    fr: 'Films verticaux tournés sur des courts de padel.',
  },
  categories: ['9-16'],
  primaryCategory: '9-16',
  contentKind: 'video',
  mediaGrouping: 'reels',
  authorship: 'contributor',
  credits: {
    production: 'Please.tn',
    roles: [ROLE.camera],
    ...CAMERA,
  },
  year: 2026,
  featured: true,
  /* Negative, so the Please.tn work leads every listing without renumbering
     the older projects. Steps of ten leave room for the held pieces. */
  order: -100,
  videos: [
    youtube({
      id: '01',
      videoId: 'QmG8kZtoUCU',
      dimensions: { width: 2160, height: 3840 },
      durationSeconds: 32,
      posterKey: 'please/padel-01',
      posterAlt: {
        en: 'Two players on a floodlit blue padel court, with spectators behind the glass wall.',
        fr: 'Deux joueurs sur un court de padel bleu éclairé, des spectateurs derrière la paroi vitrée.',
      },
      originalTitle: 'oceana padel cup (ferdaous bahri)',
      credits: { ...CAMERA, roles: [ROLE.camera] },
    }),
    youtube({
      id: '02',
      videoId: 'oqMw-M8Wwks',
      dimensions: { width: 2160, height: 3840 },
      durationSeconds: 22,
      posterKey: 'please/padel-02',
      posterAlt: {
        en: 'A player in white, seen from behind, striking the ball on an outdoor padel court.',
        fr: 'Une joueuse en blanc, vue de dos, frappant la balle sur un court de padel extérieur.',
      },
      originalTitle: 'padel AMIRA HANDOUS',
      credits: { ...CAMERA, roles: [ROLE.camera] },
    }),
    youtube({
      id: '03',
      videoId: '4REKKbiGPt8',
      dimensions: { width: 1080, height: 1920 },
      durationSeconds: 41,
      posterKey: 'please/padel-03',
      posterAlt: {
        en: 'A player mid-swing on an indoor padel court, the ball in the air beside him.',
        fr: 'Un joueur en plein geste sur un court de padel couvert, la balle en suspension à côté de lui.',
      },
      originalTitle: 'padel MCM X SOCITY',
      credits: { ...CAMERA, roles: [ROLE.camera] },
    }),
    youtube({
      id: '04',
      videoId: 'z7YrggFSqSQ',
      dimensions: { width: 2160, height: 3840 },
      durationSeconds: 32,
      posterKey: 'please/padel-04',
      posterAlt: {
        en: 'A young player in a red shirt crouched low with a padel racket, waiting to receive.',
        fr: 'Un jeune joueur en maillot rouge accroupi, raquette de padel en main, prêt à recevoir.',
      },
      originalTitle: 'padel MCM x ITF training',
      credits: { ...CAMERA, roles: [ROLE.camera] },
    }),
  ],
}
