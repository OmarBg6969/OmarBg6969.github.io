/**
 * French UI strings — authored French, not machine translation.
 * Must carry exactly the same keys as en.ts.
 */
import type { Dictionary } from './en.ts'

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
    pieceCount: (n: number) => (n === 1 ? '1 pièce' : `${n} pièces`),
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
    selectPiece: 'Choisir une pièce',
    piece: 'Pièce',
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
    fields: {
      client: 'Client',
      production: 'Production',
      role: 'Rôle',
      year: 'Année',
      format: 'Format',
      camera: 'Caméra',
      lens: 'Optique',
      lighting: 'Éclairage',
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
