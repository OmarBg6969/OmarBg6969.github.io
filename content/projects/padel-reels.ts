import type { Project } from '../types.ts'
import { ROLE, youtube } from './_helpers.ts'

/**
 * Vertical films shot on padel courts for Please.tn.
 *
 * No client is recorded: the four pieces name different events, clubs and
 * players, so there is no single commissioning brand to claim. Please.tn
 * produced them; Omar operated the camera.
 *
 * Two of the four were still being processed by YouTube when this record was
 * written and are held in content/intake.ts under `please-padel-reels-pending`,
 * with their ids and the numbering they will take here. Nothing is lost, and no
 * broken player is published.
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
  ],
}
