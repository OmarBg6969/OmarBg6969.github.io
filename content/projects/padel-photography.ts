import type { Project } from '../types.ts'
import { ROLE, shot } from './_helpers.ts'

/**
 * Omar's selected padel photographs, imported from the PADEL folder of his
 * photography masters. Nineteen frames, every one he put in that folder: the
 * selection is his, and this record follows it rather than second-guessing it.
 *
 * Deliberately separate from the Padel Reels video project. The two share a
 * sport, not a commission, and merging them on the strength of a shared word
 * would be inventing a job that may not exist.
 *
 * No client, date or event is claimed: none was supplied, and a padel court is
 * not evidence of who paid for the photographs. The alt text describes what is
 * visible and stops there — it does not name players, clubs or tournaments.
 *
 * Source: F:\Portfolio media\PHOTOGRAPHY\PADEL, imported 2026-09-26. Each
 * derivative maps back to its master in content/photo-manifest.ts.
 */
export const padelPhotography: Project = {
  id: 'photo-padel-shoot',
  slug: 'padel-photography',
  status: 'published',
  title: { en: 'Padel Photography', fr: 'Photographie de padel' },
  description: {
    en: 'Match play, portraits and studio frames from the padel court.',
    fr: 'Jeu, portraits et prises en studio autour du padel.',
  },
  categories: ['photography'],
  primaryCategory: 'photography',
  contentKind: 'photography',
  authorship: 'creator',
  credits: { roles: [ROLE.photography] },
  featured: true,
  /*
   * Third overall, between Frigotechnique and Mövenpick Spa — Omar wants the
   * photography read as part of the main body of work rather than as an
   * appendix to it. Being a photography project it only appears in that
   * category, so the 16:9 and 9:16 pages are unaffected; within Photography
   * this number also puts it first.
   */
  order: -85,
  /* The strongest frame, and one that survives being cropped to a card. */
  coverId: '02',
  gallery: [
    shot('01', 'shoot/padel-01', {
      en: 'A player in a red shirt at the net on a floodlit court at night, balls scattered at his feet.',
      fr: 'Un joueur en maillot rouge au filet sur un court éclairé de nuit, des balles éparpillées à ses pieds.',
    }),
    shot('02', 'shoot/padel-02', {
      en: 'A player lunging low to reach a ball on an indoor blue court, racket stretched out.',
      fr: 'Un joueur en fente basse pour atteindre une balle sur un court intérieur bleu, la raquette tendue.',
    }),
    shot('03', 'shoot/padel-03', {
      en: 'A player in a pale blue top smiling, the glass wall of the court behind her.',
      fr: 'Une joueuse en haut bleu pâle qui sourit, la paroi vitrée du court derrière elle.',
    }),
    shot('04', 'shoot/padel-04', {
      en: 'A player in a coral shirt seen from behind, facing the far end of a blue court.',
      fr: 'Une joueuse en maillot corail vue de dos, face à l’autre bout d’un court bleu.',
    }),
    shot('05', 'shoot/padel-05', {
      en: 'A player in a pale blue dress standing at the glass in low evening light, racket at her side.',
      fr: 'Une joueuse en robe bleu pâle debout contre la vitre dans la lumière du soir, raquette le long du corps.',
    }),
    shot('06', 'shoot/padel-06', {
      en: 'Studio portrait: a player in a blue dress holding a racket behind her head against a grey backdrop.',
      fr: 'Portrait studio : une joueuse en robe bleue tenant une raquette derrière la tête sur fond gris.',
    }),
    shot('07', 'shoot/padel-07', {
      en: 'Studio portrait: a player in an orange top holding a racket up beside her face.',
      fr: 'Portrait studio : une joueuse en haut orange tenant une raquette près du visage.',
    }),
    shot('08', 'shoot/padel-08', {
      en: 'Studio portrait: a player in an orange top with a racket resting behind her shoulders.',
      fr: 'Portrait studio : une joueuse en haut orange, raquette posée derrière les épaules.',
    }),
    shot('09', 'shoot/padel-09', {
      en: 'Studio portrait: a player in a red top with her arms folded, against a grey backdrop.',
      fr: 'Portrait studio : une joueuse en haut rouge, les bras croisés, sur fond gris.',
    }),
    shot('10', 'shoot/padel-10', {
      en: 'A player reaching up to serve on an indoor court, seen from across the glass.',
      fr: 'Un joueur au service sur un court couvert, vu depuis l’autre côté de la vitre.',
    }),
    shot('11', 'shoot/padel-11', {
      en: 'A player in a black shirt hitting a two-handed backhand on an indoor court.',
      fr: 'Un joueur en maillot noir frappant un revers à deux mains sur un court couvert.',
    }),
    shot('12', 'shoot/padel-12', {
      en: 'A player in a lilac shirt waiting in a ready stance, racket held in front of him.',
      fr: 'Un joueur en maillot lilas en position d’attente, la raquette devant lui.',
    }),
    shot('13', 'shoot/padel-13', {
      en: 'Two players meeting at the middle of the court, a full stand of spectators behind them.',
      fr: 'Deux joueuses se rejoignant au milieu du court, une tribune pleine derrière elles.',
    }),
    shot('14', 'shoot/padel-14', {
      en: 'A player stretching up into a smash, arm fully extended above the court lights.',
      fr: 'Une joueuse étirée dans un smash, le bras tendu sous les projecteurs du court.',
    }),
    shot('15', 'shoot/padel-15', {
      en: 'A player in white shouting in celebration on a teal court.',
      fr: 'Une joueuse en blanc criant sa joie sur un court turquoise.',
    }),
    shot('16', 'shoot/padel-16', {
      en: 'A player driving through a backhand at night, spectators watching from behind the glass.',
      fr: 'Une joueuse accompagnant un revers de nuit, les spectateurs derrière la vitre.',
    }),
    shot('17', 'shoot/padel-17', {
      en: 'A player at the net under floodlights, a row of spectators seated behind the court.',
      fr: 'Une joueuse au filet sous les projecteurs, une rangée de spectateurs assis derrière le court.',
    }),
    shot('18', 'shoot/padel-18', {
      en: 'A wide view of a floodlit court at night, a player stretching for a ball near the back glass.',
      fr: 'Vue large d’un court éclairé la nuit, une joueuse s’étirant vers une balle près de la vitre du fond.',
    }),
    shot('19', 'shoot/padel-19', {
      en: 'A player serving, the ball suspended in the air above her racket.',
      fr: 'Une joueuse au service, la balle en suspension au-dessus de sa raquette.',
    }),
  ],
}
