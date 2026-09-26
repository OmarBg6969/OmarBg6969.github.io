import type { Project } from '../types.ts'
import { ROLE, shot } from './_helpers.ts'

/**
 * A cross-event selection, imported from the OTHER PICS folder of Omar's
 * photography masters. Twenty-one frames, every one he put in that folder.
 *
 * It is deliberately one project and not five. Omar grouped these himself from
 * several different jobs, and the folder does not record which photograph came
 * from which — so no photograph here is labelled with a brand, a client, an
 * event or a person's name. Guessing would attach a real company to a picture
 * on nothing better than a hunch, and a wrong credit is worse than none.
 *
 * "OTHER PICS" is the working folder name and never appears on the site.
 *
 * Captions are deliberately empty. Alt text describes what is visible in the
 * frame and nothing more.
 *
 * Source: F:\Portfolio media\PHOTOGRAPHY\OTHER PICS, imported 2026-09-26. Each
 * derivative maps back to its master in content/photo-manifest.ts.
 */
export const selectedEventPhotography: Project = {
  id: 'photo-selected-events',
  slug: 'selected-event-photography',
  status: 'published',
  title: {
    en: 'Selected Event Photography',
    fr: 'Photographies d’événements sélectionnées',
  },
  titleRole: 'collection',
  description: {
    en: 'A selection across several events: launches, conferences, sport and detail.',
    fr: 'Une sélection issue de plusieurs événements : lancements, conférences, sport et détails.',
  },
  categories: ['photography'],
  primaryCategory: 'photography',
  contentKind: 'photography',
  authorship: 'creator',
  credits: { roles: [ROLE.photography] },
  featured: false,
  order: -5,
  coverId: '12',
  gallery: [
    shot('01', 'shoot/events-01', {
      en: 'Two women standing together at an indoor event, display screens behind them.',
      fr: 'Deux femmes debout ensemble lors d’un événement en intérieur, des écrans derrière elles.',
    }),
    shot('02', 'shoot/events-02', {
      en: 'A man in a light blue uniform shirt speaking, a lit blue wall behind him.',
      fr: 'Un homme en chemise d’uniforme bleu clair prenant la parole, un mur bleu éclairé derrière lui.',
    }),
    shot('03', 'shoot/events-03', {
      en: 'A group holding an oversized presentation card together for the camera.',
      fr: 'Un groupe tenant ensemble une carte de présentation surdimensionnée face à l’objectif.',
    }),
    shot('04', 'shoot/events-04', {
      en: 'A group standing on a blue carpet at the entrance to a building, under an Arabic sign.',
      fr: 'Un groupe debout sur un tapis bleu à l’entrée d’un bâtiment, sous une enseigne en arabe.',
    }),
    shot('05', 'shoot/events-05', {
      en: 'A young player in a red cap running across a clay court, racket in hand.',
      fr: 'Un jeune joueur à la casquette rouge courant sur un court en terre battue, raquette à la main.',
    }),
    shot('06', 'shoot/events-06', {
      en: 'A racket and ball resting on the ground beside a player’s feet, seen through the strings.',
      fr: 'Une raquette et une balle au sol près des pieds d’un joueur, vues à travers le cordage.',
    }),
    shot('07', 'shoot/events-07', {
      en: 'A young player in a white cap and blue shirt preparing to serve, ball in hand.',
      fr: 'Un jeune joueur en casquette blanche et maillot bleu s’apprêtant à servir, balle en main.',
    }),
    shot('08', 'shoot/events-08', {
      en: 'A young player in an orange shirt stretching into a forehand, both feet off the ground.',
      fr: 'Un jeune joueur en maillot orange étiré sur un coup droit, les deux pieds décollés du sol.',
    }),
    shot('09', 'shoot/events-09', {
      en: 'A young player in white standing on a teal court, racket held low.',
      fr: 'Un jeune joueur en blanc debout sur un court turquoise, raquette abaissée.',
    }),
    shot('10', 'shoot/events-10', {
      en: 'A young player leaping into a forehand, a printed banner along the fence behind.',
      fr: 'Un jeune joueur bondissant sur un coup droit, une banderole imprimée le long de la clôture.',
    }),
    shot('11', 'shoot/events-11', {
      en: 'Hands turning the pages of a printed document at a table in warm light.',
      fr: 'Des mains tournant les pages d’un document imprimé sur une table, dans une lumière chaude.',
    }),
    shot('12', 'shoot/events-12', {
      en: 'A woman speaking into a handheld microphone at an event while others film on their phones.',
      fr: 'Une femme parlant dans un micro lors d’un événement, d’autres personnes filmant avec leur téléphone.',
    }),
    shot('13', 'shoot/events-13', {
      en: 'Close-up of an embroidered sleeve and a pair of hands resting together.',
      fr: 'Gros plan sur une manche brodée et deux mains posées l’une sur l’autre.',
    }),
    shot('14', 'shoot/events-14', {
      en: 'A row of skincare products displayed inside a clear case against a pink backdrop.',
      fr: 'Une rangée de produits de soin présentés dans une vitrine transparente sur fond rose.',
    }),
    shot('15', 'shoot/events-15', {
      en: 'Hands tying a red ribbon around a small gift.',
      fr: 'Des mains nouant un ruban rouge autour d’un petit cadeau.',
    }),
    shot('16', 'shoot/events-16', {
      en: 'Guests seated around a table at an event, the room lit in pink.',
      fr: 'Des invités assis autour d’une table lors d’un événement, la salle éclairée en rose.',
    }),
    shot('17', 'shoot/events-17', {
      en: 'An audience seated in rows facing a presentation screen in a bright conference room.',
      fr: 'Un public assis en rangs face à un écran de présentation dans une salle de conférence claire.',
    }),
    shot('18', 'shoot/events-18', {
      en: 'People watching a presentation, a man in a wheelchair among them in the foreground.',
      fr: 'Des personnes suivant une présentation, un homme en fauteuil roulant au premier plan.',
    }),
    shot('19', 'shoot/events-19', {
      en: 'Seated guests listening at a conference, one leaning forward with his hands clasped.',
      fr: 'Des invités assis écoutant lors d’une conférence, l’un penché en avant, les mains jointes.',
    }),
    shot('20', 'shoot/events-20', {
      en: 'A group in orange and white standing together on stage in front of a large printed backdrop.',
      fr: 'Un groupe en orange et blanc réuni sur scène devant un grand fond imprimé.',
    }),
    shot('21', 'shoot/events-21', {
      en: 'A moulded logo sign on a white office wall beside a green plant.',
      fr: 'Une enseigne en relief sur un mur de bureau blanc, à côté d’une plante verte.',
    }),
  ],
}
