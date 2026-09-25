/**
 * French UI strings — authored French, not machine translation.
 * Must carry exactly the same keys as en.ts.
 *
 * French agreement is why the counted sentences are functions here rather than
 * templates filled in by a component: "deux vidéos produites" and "deux épisodes
 * produits" differ, and only this file can know that.
 */
import type { MediaGrouping } from '../types.ts'
import type { Dictionary } from './en.ts'

/** Singular, plural, and grammatical gender of each grouping noun. */
const GROUPING = {
  episodes: ['épisode', 'épisodes', 'm'],
  videos: ['vidéo', 'vidéos', 'f'],
  reels: ['reel', 'reels', 'm'],
  films: ['film', 'films', 'm'],
} satisfies Record<MediaGrouping, [string, string, 'm' | 'f']>

const noun = (grouping: MediaGrouping, n: number) => GROUPING[grouping][n === 1 ? 0 : 1]

const Plural = (grouping: MediaGrouping) =>
  GROUPING[grouping][1].replace(/^./, (c) => c.toUpperCase())

/** Past participle agreeing with the noun it follows. */
const agree = (grouping: MediaGrouping, n: number, stem: string) =>
  stem + (GROUPING[grouping][2] === 'f' ? 'e' : '') + (n === 1 ? '' : 's')

const list = (values: string[]) =>
  new Intl.ListFormat('fr-FR', { style: 'long', type: 'conjunction' }).format(values)

const COUNT_WORD_M = ['aucun', 'Un', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf']
const COUNT_WORD_F = ['aucune', 'Une', ...COUNT_WORD_M.slice(2)]

const count = (grouping: MediaGrouping, n: number) =>
  (GROUPING[grouping][2] === 'f' ? COUNT_WORD_F : COUNT_WORD_M)[n] ?? String(n)

export const fr: Dictionary = {
  nav: {
    home: 'Accueil',
    work: 'Travaux',
    about: 'À propos',
    contact: 'Contact',
    menu: 'Menu',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    skipToContent: 'Aller au contenu',
    language: 'Langue',
    theme: 'Thème',
    switchToLight: 'Passer au thème clair',
    switchToDark: 'Passer au thème sombre',
  },
  hero: {
    viewWork: 'Voir les travaux',
    scroll: 'Défiler',
  },
  home: {
    selectedWork: 'Travaux choisis',
    selectedWorkNote: 'Une sélection de travail. L’ordre et les choix sont modifiables.',
    viewAllWork: 'Voir tous les travaux',
    selectFormat: 'Choisir un format',
    selectFormatHint: 'Choisissez un format pour l’aperçu, puis entrez dans la catégorie.',
    enterCategory: 'Entrer',
    context: 'Parcours',
    contactTitle: 'Me contacter',
    contactLead:
      'Disponible pour le cadrage, la lumière et la post-production, à Tunis et ailleurs.',
  },
  work: {
    allWork: 'Tous les travaux',
    title: 'Travaux',
    lead: 'Vidéo et photographie, regroupées par projet.',
    formats: 'Formats',
    projectCount: (n: number) => (n === 1 ? '1 projet' : `${n} projets`),
    mediaCount: (grouping: MediaGrouping, n: number) => `${n} ${noun(grouping, n)}`,
    photoCount: (n: number) => (n === 1 ? '1 photographie' : `${n} photographies`),
    empty: 'Aucun travail publié dans cette catégorie pour le moment.',
    backToWork: 'Retour à tous les travaux',
    previous: 'Précédent',
    next: 'Suivant',
    previousProject: 'Projet précédent',
    nextProject: 'Projet suivant',
  },
  categories: {
    '16-9': {
      label: '16:9',
      name: 'Film horizontal',
      short: 'Horizontal',
      backTo: 'Retour au film horizontal',
    },
    '9-16': {
      label: '9:16',
      name: 'Film vertical',
      short: 'Vertical',
      backTo: 'Retour au film vertical',
    },
    photography: {
      label: 'Photographie',
      name: 'Photographies',
      short: 'Photo',
      backTo: 'Retour aux photographies',
    },
  },
  project: {
    details: 'Détails',
    playlistHeading: (grouping: MediaGrouping, n: number) => `${Plural(grouping)} · ${n}`,
    playlistLabel: (grouping: MediaGrouping) => `${Plural(grouping)} de ce projet`,
    itemPrefix: (grouping: MediaGrouping, n: number) => {
      const short = grouping === 'episodes' ? 'ÉP' : noun(grouping, 1).toUpperCase()
      return `${short} ${String(n).padStart(2, '0')}`
    },
    playlistScrollHint: 'Faites glisser',
    nowPlaying: 'En lecture',
    collection: 'Collection',
    watchOn: 'Regarder sur',
    watchOnYouTube: 'Regarder sur YouTube',
    watchOnVimeo: 'Regarder sur Vimeo',
    playVideo: 'Lire la vidéo',
    loadPlayer: 'Charger le lecteur',
    embedBlocked:
      'Le lecteur n’a pas pu être chargé ici. La vidéo reste accessible à sa source.',
    openGallery: 'Ouvrir la galerie',
    partialTranslation:
      'Ce projet n’a pas encore été rédigé en français. Les informations vérifiées sont affichées telles quelles.',
    attribution: {
      producedBy: (n: number, grouping: MediaGrouping, producer: string) =>
        `${count(grouping, n)} ${noun(grouping, n)} ${agree(grouping, n, 'produit')} par ${producer}.`,
      producedAndPublishedBy: (n: number, grouping: MediaGrouping, producer: string) =>
        `${count(grouping, n)} ${noun(grouping, n)} ${agree(grouping, n, 'produit')} et ${agree(grouping, n, 'publié')} par ${producer}.`,
      producedFor: (n: number, grouping: MediaGrouping, producer: string, client: string) =>
        `${count(grouping, n)} ${noun(grouping, n)} ${agree(grouping, n, 'produit')} par ${producer} pour ${client}.`,
      commissionedBy: (n: number, grouping: MediaGrouping, client: string) =>
        `${count(grouping, n)} ${noun(grouping, n)} ${agree(grouping, n, 'commandé')} par ${client}.`,
      contributed: (name: string, roles: string[]) => `${name} a assuré ${list(roles)}.`,
      ownWork: (name: string, roles: string[]) =>
        `Projet personnel. ${name} a assuré ${list(roles)}.`,
    },
    fields: {
      client: 'Client',
      production: 'Production',
      role: 'Rôle',
      year: 'Année',
      format: 'Format',
      camera: 'Caméra',
      lens: 'Optique',
      lighting: 'Éclairage',
      stabilisation: 'Stabilisateur',
      audio: 'Son',
      editing: 'Montage',
      credits: 'Crédits',
      originalTitle: 'Publié sous le titre',
    },
  },
  lightbox: {
    open: 'Ouvrir l’image',
    close: 'Fermer',
    previous: 'Image précédente',
    next: 'Image suivante',
    counter: (i: number, total: number) => `${i} sur ${total}`,
  },
  contact: {
    email: 'E-mail',
    phone: 'Téléphone',
    linkedin: 'LinkedIn',
    copy: 'Copier',
    copied: 'Copié',
    requestCv: 'Demander mon CV',
    cvSubject: 'CV Request — Omar Bougamha',
    cvBody:
      'Bonjour Omar,\n\nJ’ai découvert votre portfolio et je souhaiterais recevoir votre CV.\n\n— ',
  },
  notFound: {
    title: 'Page introuvable',
    lead: 'Cette page n’existe pas, ou elle a changé d’adresse lors de la refonte du site.',
    toHome: 'Aller à l’accueil',
    toWork: 'Parcourir les travaux',
  },
  a11y: {
    mainContent: 'Contenu principal',
    projectList: 'Liste des projets',
    formatSelector: 'Sélecteur de format',
    imageGallery: 'Galerie d’images',
  },
}
