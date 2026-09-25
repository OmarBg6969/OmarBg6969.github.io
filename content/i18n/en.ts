/**
 * English UI strings. `fr.ts` must define exactly the same keys — a test
 * (tests/content.test.ts) fails the build if the two ever drift apart.
 *
 * Sentences that vary with a number, a list or a grammatical gender are written
 * as functions, so each language owns its own grammar instead of assembling one
 * language's word order out of fragments.
 */
import type { MediaGrouping } from '../types.ts'

/** Singular and plural of each grouping noun. */
const GROUPING = {
  episodes: ['episode', 'episodes'],
  videos: ['video', 'videos'],
  reels: ['reel', 'reels'],
  films: ['film', 'films'],
} satisfies Record<MediaGrouping, [string, string]>

const noun = (grouping: MediaGrouping, n: number) => GROUPING[grouping][n === 1 ? 0 : 1]

const Plural = (grouping: MediaGrouping) =>
  GROUPING[grouping][1].replace(/^./, (c) => c.toUpperCase())

const list = (values: string[]) =>
  new Intl.ListFormat('en-GB', { style: 'long', type: 'conjunction' }).format(values)

const COUNT_WORD = ['no', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine']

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
    /** "4 reels", "2 episodes" — what this project actually contains. */
    mediaCount: (grouping: MediaGrouping, n: number) => `${n} ${noun(grouping, n)}`,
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
    /** Playlist heading: "EPISODES · 2". */
    playlistHeading: (grouping: MediaGrouping, n: number) => `${Plural(grouping)} · ${n}`,
    /** Accessible name for the playlist itself. */
    playlistLabel: (grouping: MediaGrouping) => `${Plural(grouping)} in this project`,
    /** Short prefix on a playlist item: "EP 01", "REEL 03". */
    itemPrefix: (grouping: MediaGrouping, n: number) => {
      const short = grouping === 'episodes' ? 'EP' : noun(grouping, 1).toUpperCase()
      return `${short} ${String(n).padStart(2, '0')}`
    },
    /** Hint that the mobile strip scrolls sideways. */
    playlistScrollHint: 'Swipe for more',
    nowPlaying: 'Now playing',
    collection: 'Collection',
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
    /**
     * Who made the thing, and what Omar did on it. Built from the recorded
     * credits rather than written by hand, so a new project cannot accidentally
     * claim authorship of someone else's production.
     */
    attribution: {
      /** "Two reels produced by Please.tn." */
      producedBy: (n: number, grouping: MediaGrouping, producer: string) =>
        `${COUNT_WORD[n] ?? n} ${noun(grouping, n)} produced by ${producer}.`,
      /** "Two videos produced and published by Freesh" — a channel's own work. */
      producedAndPublishedBy: (n: number, grouping: MediaGrouping, producer: string) =>
        `${COUNT_WORD[n] ?? n} ${noun(grouping, n)} produced and published by ${producer}.`,
      /**
       * "Four films produced by Please.tn for Safari Voyage." — used where a
       * production company made the work for a named brand, so neither the
       * agency nor the client is mistaken for the other.
       */
      producedFor: (n: number, grouping: MediaGrouping, producer: string, client: string) =>
        `${COUNT_WORD[n] ?? n} ${noun(grouping, n)} produced by ${producer} for ${client}.`,
      /** "One reel commissioned by Thabet Academy." */
      commissionedBy: (n: number, grouping: MediaGrouping, client: string) =>
        `${COUNT_WORD[n] ?? n} ${noun(grouping, n)} commissioned by ${client}.`,
      /** "Omar Bougamha contributed camera and lighting." */
      contributed: (name: string, roles: string[]) => `${name} contributed ${list(roles)}.`,
      /** Omar's own work: "A personal project. Photography by Omar Bougamha." */
      ownWork: (name: string, roles: string[]) =>
        `A personal project. ${list(roles).replace(/^./, (c) => c.toUpperCase())} by ${name}.`,
    },
    fields: {
      client: 'Client',
      production: 'Production',
      role: 'Role',
      year: 'Year',
      format: 'Format',
      camera: 'Camera',
      lens: 'Lens',
      lighting: 'Lighting',
      stabilisation: 'Stabiliser',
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
