import type { Project } from '../types.ts'
import { ROLE, reel } from './_helpers.ts'

/**
 * Four vertical films made for the Freesh channel. Grouped by the production
 * credit recorded against each one in the original site, and confirmed by the
 * Freesh channel mark burned into every frame.
 *
 * Roles differ per film and are recorded per film: three are post-production
 * only, one was shot and lit as well.
 *
 * Source: legacy/original-site/Gallery.html (REELS_DATA reel-1, 2, 3, 8).
 * Order follows the order they appeared in that page's grid.
 */
export const freeshVertical: Project = {
  id: 'freesh-vertical',
  slug: 'freesh-vertical',
  status: 'published',
  /*
   * A portfolio grouping, not a published title: these four reels were posted
   * individually on the Freesh channel and never as one named collection.
   */
  title: {
    en: 'Freesh — Vertical Films',
    fr: 'Freesh — Films verticaux',
  },
  titleRole: 'collection',
  description: {
    en: 'Four vertical films for the Freesh channel: short current-affairs pieces built for a phone screen.',
    fr: 'Quatre films verticaux pour la chaîne Freesh : de courts sujets d’actualité conçus pour l’écran d’un téléphone.',
  },
  categories: ['9-16'],
  primaryCategory: '9-16',
  contentKind: 'video',
  mediaGrouping: 'reels',
  authorship: 'contributor',
  credits: {
    production: 'Freesh',
    productionPublished: true,
    roles: [ROLE.camera, ROLE.lighting, ROLE.editing],
  },
  featured: true,
  order: 1,
  videos: [
    reel({
      n: '08',
      durationSeconds: 175,
      posterAlt: {
        en: 'Electricity pylons against a dusk sky, with an Arabic caption about summer power cuts.',
        fr: 'Des pylônes électriques sur un ciel de crépuscule, avec un titre en arabe sur les coupures d’électricité estivales.',
      },
      label: {
        en: 'Summer power and water cuts',
        fr: 'Coupures d’eau et d’électricité en été',
      },
      credits: { roles: [ROLE.editing], editing: ['Adobe Premiere Pro'] },
    }),
    reel({
      n: '01',
      durationSeconds: 168,
      posterAlt: {
        en: 'A woman in a green headscarf in front of a lit shrine interior, with an Arabic caption.',
        fr: 'Une femme en foulard vert devant l’intérieur éclairé d’un sanctuaire, avec un titre en arabe.',
      },
      credits: { roles: [ROLE.editing], editing: ['Adobe Premiere Pro'] },
    }),
    reel({
      n: '02',
      durationSeconds: 115,
      posterAlt: {
        en: 'A man behind prison bars under red light, with an Arabic caption about outdated laws.',
        fr: 'Un homme derrière des barreaux sous une lumière rouge, avec un titre en arabe sur des lois dépassées.',
      },
      credits: { roles: [ROLE.editing], editing: ['Adobe Premiere Pro'] },
    }),
    reel({
      n: '03',
      durationSeconds: 73,
      posterAlt: {
        en: 'Two presenters at studio microphones, framed vertically, with an Arabic caption about the cheque law.',
        fr: 'Deux présentateurs devant des micros de studio, cadrés à la verticale, avec un titre en arabe sur la loi sur les chèques.',
      },
      label: {
        en: 'Studio piece — the cheque law',
        fr: 'Sujet studio — la loi sur les chèques',
      },
      credits: {
        roles: [ROLE.camera, ROLE.lighting, ROLE.editing],
        camera: ['3 × Sony A7III'],
        lens: ['3 × Sigma 24-70mm'],
        lighting: ['Godox'],
      },
    }),
  ],
}
