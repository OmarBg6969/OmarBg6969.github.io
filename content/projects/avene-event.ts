import type { Project } from '../types.ts'
import { ROLE, youtube } from './_helpers.ts'

/**
 * Coverage of an Avène event, produced by Please.tn.
 *
 * Landscape, 3840x2160, read off the upload once YouTube finished processing
 * it — the category this record carried while it was unavailable was explicitly
 * a placeholder and is replaced here.
 *
 * `Avène Event` is a portfolio grouping label rather than a published title,
 * which is what `titleRole` records. Kept deliberately separate from Avène
 * Reels: the two were shot for the same brand but are not the same job.
 *
 * Source: supplied by Omar; dimensions and duration read off YouTube.
 */
export const aveneEvent: Project = {
  id: 'please-avene-event',
  slug: 'avene-event',
  status: 'published',
  title: { en: 'Avène Event', fr: 'Événement Avène' },
  titleRole: 'collection',
  categories: ['16-9'],
  primaryCategory: '16-9',
  contentKind: 'video',
  mediaGrouping: 'films',
  authorship: 'contributor',
  credits: {
    client: 'Avène',
    production: 'Please.tn',
    roles: [ROLE.camera],
    camera: ['Sony FX3'],
  },
  year: 2026,
  featured: false,
  order: -40,
  videos: [
    youtube({
      id: '01',
      videoId: 'z_OxJMDizPI',
      dimensions: { width: 3840, height: 2160 },
      durationSeconds: 55,
      posterKey: 'please/avene-event-01',
      posterAlt: {
        en: 'An audience seated at round tables facing a lit stage screen, the room washed in pink and purple light.',
        fr: 'Un public assis à des tables rondes face à un écran de scène éclairé, la salle baignée de lumière rose et violette.',
      },
      originalTitle: 'Avène event',
    }),
  ],
}
