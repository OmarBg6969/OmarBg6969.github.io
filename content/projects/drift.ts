import type { Project } from '../types.ts'
import { ROLE, photo } from './_helpers.ts'

/**
 * Six photographs from a single drift event, grouped as one shoot.
 *
 * Grouping signal: all six show the same arena — the same yellow-and-black oil
 * drums, the same cones, the same crowd line and the same overcast light — so
 * they are one commission, not six unrelated stills.
 *
 * The original site labelled every one of these "Portrait professionnel
 * élégant" and similar. Those labels described nothing in the frame and were
 * discarded; the alt text below describes what is actually in each photograph.
 *
 * Unknown and therefore not claimed: the event's name, its organiser, the date,
 * and the camera used.
 *
 * Source: legacy/original-site/Gallery.html (photo grid items 1-6).
 */
export const drift: Project = {
  id: 'photo-drift',
  slug: 'drift',
  status: 'published',
  title: { en: 'Drift', fr: 'Drift' },
  description: {
    en: 'Cars, smoke and a close crowd, shot through a single afternoon at a drift meet.',
    fr: 'Des voitures, de la fumée et un public tout proche, photographiés le temps d’un après-midi lors d’une rencontre de drift.',
  },
  categories: ['photography'],
  primaryCategory: 'photography',
  contentKind: 'photography',
  authorship: 'creator',
  credits: {
    roles: [ROLE.photography],
  },
  featured: true,
  order: 1,
  gallery: [
    photo('01', 'photo/drift-01', {
      en: 'A black coupé sliding sideways past a row of oil drums, tyre smoke trailing behind it.',
      fr: 'Un coupé noir en glisse devant une rangée de bidons, un panache de fumée de pneus derrière lui.',
    }),
    photo('02', 'photo/drift-02', {
      en: 'A deep red saloon mid-drift, spectators lining the barrier and the sea behind them.',
      fr: 'Une berline rouge foncé en plein drift, les spectateurs massés le long de la barrière et la mer derrière eux.',
    }),
    photo('03', 'photo/drift-03', {
      en: 'A pale blue coupé with a tall rear wing laying smoke in front of a packed crowd.',
      fr: 'Un coupé bleu pâle à grand aileron laissant un voile de fumée devant une foule compacte.',
    }),
    photo('04', 'photo/drift-04', {
      en: 'A yellow and blue liveried coupé clipping a cone, smoke rising across the spectators.',
      fr: 'Un coupé à la livrée jaune et bleue frôlant un cône, la fumée s’élevant devant les spectateurs.',
    }),
    photo('05', 'photo/drift-05', {
      en: 'A red car numbered 86 mid-slide, front wheels turned hard into the corner.',
      fr: 'Une voiture rouge numérotée 86 en pleine glisse, les roues avant braquées dans le virage.',
    }),
    photo('06', 'photo/drift-06', {
      en: 'A black car threading between orange cones, the crowd watching from behind the fence.',
      fr: 'Une voiture noire se faufilant entre des cônes orange, le public regardant derrière la grille.',
    }),
  ],
}
