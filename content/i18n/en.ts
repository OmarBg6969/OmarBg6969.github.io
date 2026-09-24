/**
 * English UI strings. `fr.ts` must define exactly the same keys — a test
 * (tests/content.test.ts) fails the build if the two ever drift apart.
 */
export const en = {
  nav: {
    home: 'Home',
    work: 'Work',
    about: 'About',
    contact: 'Contact',
    menu: 'Menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    skipToContent: 'Skip to content',
    language: 'Language',
    theme: 'Theme',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
  },
  hero: {
    viewWork: 'View selected work',
    scroll: 'Scroll',
  },
  home: {
    selectedWork: 'Selected work',
    selectedWorkNote: 'A working selection. Order and choices are editable.',
    viewAllWork: 'View all work',
    selectFormat: 'Select format',
    selectFormatHint: 'Choose a format to preview, then enter the category.',
    enterCategory: 'Enter',
    context: 'Context',
    contactTitle: 'Get in touch',
    contactLead:
      'Available for camera, lighting and post-production work, in Tunis and beyond.',
  },
  work: {
    allWork: 'All work',
    title: 'Work',
    lead: 'Video and photography, grouped by project.',
    formats: 'Formats',
    projectCount: (n: number) => (n === 1 ? '1 project' : `${n} projects`),
    pieceCount: (n: number) => (n === 1 ? '1 piece' : `${n} pieces`),
    photoCount: (n: number) => (n === 1 ? '1 photograph' : `${n} photographs`),
    empty: 'No published work in this category yet.',
    backToWork: 'Back to all work',
    previous: 'Previous',
    next: 'Next',
    previousProject: 'Previous project',
    nextProject: 'Next project',
  },
  categories: {
    '16-9': {
      label: '16:9',
      name: 'Horizontal Film',
      short: 'Horizontal',
      backTo: 'Back to horizontal film',
    },
    '9-16': {
      label: '9:16',
      name: 'Vertical Film',
      short: 'Vertical',
      backTo: 'Back to vertical film',
    },
    photography: {
      label: 'Photography',
      name: 'Stills',
      short: 'Stills',
      backTo: 'Back to photography',
    },
  },
  project: {
    details: 'Details',
    selectPiece: 'Select a piece',
    piece: 'Piece',
    watchOn: 'Watch on',
    watchOnYouTube: 'Watch on YouTube',
    watchOnVimeo: 'Watch on Vimeo',
    playVideo: 'Play video',
    loadPlayer: 'Load player',
    embedBlocked:
      'The player could not be loaded here. The video is available at its source.',
    openGallery: 'Open gallery',
    partialTranslation:
      'This project has not been written in French yet. Verified details are shown as recorded.',
    fields: {
      client: 'Client',
      production: 'Production',
      role: 'Role',
      year: 'Year',
      format: 'Format',
      camera: 'Camera',
      lens: 'Lens',
      lighting: 'Lighting',
      audio: 'Audio',
      editing: 'Editing',
      credits: 'Credits',
      originalTitle: 'Published as',
    },
  },
  lightbox: {
    open: 'Open image',
    close: 'Close',
    previous: 'Previous image',
    next: 'Next image',
    counter: (i: number, total: number) => `${i} of ${total}`,
  },
  contact: {
    email: 'Email',
    phone: 'Phone',
    linkedin: 'LinkedIn',
    copy: 'Copy',
    copied: 'Copied',
    requestCv: 'Request my CV',
    cvSubject: 'CV Request — Omar Bougamha',
    cvBody:
      "Hello Omar,\n\nI came across your portfolio and I'd like to receive your CV.\n\n— ",
  },
  notFound: {
    title: 'Page not found',
    lead: 'That page does not exist, or it moved when this site was rebuilt.',
    toHome: 'Go to the homepage',
    toWork: 'Browse the work',
  },
  a11y: {
    mainContent: 'Main content',
    projectList: 'Project list',
    formatSelector: 'Format selector',
    imageGallery: 'Image gallery',
  },
}

/**
 * The shape both languages must share. Deliberately not `as const`: the keys
 * and value types are the contract, the wording is not.
 */
export type Dictionary = typeof en
