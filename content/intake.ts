/**
 * Work that is recorded but not published.
 *
 * NOTHING IN src/ IMPORTS THIS FILE, and that is deliberate: these records hold
 * unverified facts, review notes and provenance, and none of it should reach a
 * public HTML page, the sitemap, or the client bundle. A test asserts the
 * isolation (tests/content.test.ts).
 *
 * TO PUBLISH one of these: once the media, the attribution and a real title
 * exist, move the record into its own content/projects/<slug>.ts file, set
 * `status: 'published'`, drop the `internal` block, and register it in
 * content/projects/index.ts. See docs/EDITING.md.
 *
 * Every count and format below came from Omar verbally and is marked
 * `unverified` until the actual files are in hand. None of it is asserted
 * anywhere a visitor can see.
 */
import { ROLE } from './projects/_helpers.ts'
import type { Project } from './types.ts'

export const intake: Project[] = [
  // ---------------------------------------------------------------------
  // Carried over from the previous site: real media, insufficient credits.
  // ---------------------------------------------------------------------
  {
    id: 'thabet-academy-reel-07',
    slug: 'thabet-academy-vertical-second',
    status: 'draft',
    title: { en: 'Thabet Academy — second vertical film' },
    categories: ['9-16'],
    primaryCategory: '9-16',
    contentKind: 'video',
    order: 90,
    internal: {
      source: 'media/video/reels/reel-07.mp4 (+ reel-07.jpg)',
      confidence: 'probable',
      reviewNotes: [
        'The file exists in the repository and carries the Thabet Academy brand mark on screen, but it was never listed on the live site and the old page recorded no role or equipment for it.',
        'Publish by adding it to content/projects/thabet-academy-vertical.ts once Omar confirms what he did on it.',
        'Media is already processed: /m/reel/reel-07-*.webp and reel-07-preview.mp4 exist.',
      ],
    },
  },

  // ---------------------------------------------------------------------
  // Please.tn, 2026. Held back only because YouTube had not finished
  // processing the video when the record was written: there is no playable
  // stream, no real dimensions and no frame to take a poster from, and
  // publishing any of those as a guess would be worse than waiting.
  //
  // Each record below is otherwise complete. To publish one: re-check the
  // watch URL, read the finished dimensions, fetch its poster into
  // media/video/please/, run `npm run media`, move the record into its own
  // content/projects/<slug>.ts with the `order` noted on it, drop `internal`,
  // and register it in content/projects/index.ts.
  // ---------------------------------------------------------------------
  {
    id: 'please-padel-reels-pending',
    slug: 'padel-reels-pending',
    status: 'draft',
    title: { en: 'Padel Reels — held pieces' },
    categories: ['9-16'],
    primaryCategory: '9-16',
    contentKind: 'video',
    order: 120,
    internal: {
      source: 'Supplied by Omar with the YouTube links; checked 2026-09-25.',
      confidence: 'verified',
      reviewNotes: [
        'These two belong to the published project content/projects/padel-reels.ts, which already carries the other two.',
        'Add each one back at the id noted below so Omar’s running order and the shareable ?video= links both stay as he gave them.',
      ],
      pending: [
        {
          provider: 'youtube',
          source: 'oqMw-M8Wwks',
          watchUrl: 'https://www.youtube.com/watch?v=oqMw-M8Wwks',
          originalTitle: 'padel AMIRA HANDOUS',
          intendedId: '02',
          reason: 'YouTube: “We’re processing this video. Check back later.” (2026-09-25)',
        },
        {
          provider: 'youtube',
          source: 'z7YrggFSqSQ',
          watchUrl: 'https://www.youtube.com/watch?v=z7YrggFSqSQ',
          originalTitle: 'padel MCM x ITF training',
          intendedId: '04',
          reason: 'YouTube: “We’re processing this video. Check back later.” (2026-09-25)',
        },
      ],
    },
  },
  {
    id: 'please-movenpick-spa',
    slug: 'movenpick-spa',
    status: 'draft',
    title: { en: 'Mövenpick Spa' },
    categories: ['16-9'],
    primaryCategory: '16-9',
    contentKind: 'video',
    mediaGrouping: 'films',
    authorship: 'contributor',
    credits: {
      client: 'Mövenpick Spa',
      production: 'Please.tn',
      roles: [ROLE.cameraGimbal],
      camera: ['Sony FX3'],
      stabilisation: ['DJI RS 3 Pro'],
    },
    year: 2026,
    order: 121,
    internal: {
      source: 'Supplied by Omar; watch page checked 2026-09-25.',
      confidence: 'probable',
      reviewNotes: [
        'Third in Omar’s homepage order. The commented line is already in featuredOrder; publish with order -80 and featured: true.',
        'The category above is a PLACEHOLDER, not a finding: the finished dimensions could not be read while the video was processing. Read them before publishing and let the aspect follow them.',
      ],
      pending: [
        {
          provider: 'youtube',
          source: 'gz6PZEuVvRY',
          watchUrl: 'https://www.youtube.com/watch?v=gz6PZEuVvRY',
          originalTitle: 'Movenpick SPA PUB',
          intendedId: '01',
          reason: 'YouTube: “We’re processing this video. Check back later.” (2026-09-25)',
        },
      ],
    },
  },
  {
    id: 'please-avene-event',
    slug: 'avene-event',
    status: 'draft',
    title: { en: 'Avène Event' },
    categories: ['16-9'],
    primaryCategory: '16-9',
    contentKind: 'video',
    mediaGrouping: 'videos',
    authorship: 'contributor',
    credits: {
      client: 'Avène',
      production: 'Please.tn',
      roles: [ROLE.camera],
      camera: ['Sony FX3'],
    },
    year: 2026,
    order: 122,
    internal: {
      source: 'Supplied by Omar; watch page checked 2026-09-25.',
      confidence: 'probable',
      reviewNotes: [
        'Publish with order -40, featured: false.',
        'The category above is a PLACEHOLDER. Read the finished dimensions before publishing.',
        '“Avène Event” is a grouping label, not a published title — set titleRole: \'collection\' when publishing.',
      ],
      pending: [
        {
          provider: 'youtube',
          source: 'z_OxJMDizPI',
          watchUrl: 'https://www.youtube.com/watch?v=z_OxJMDizPI',
          originalTitle: 'Avène event',
          intendedId: '01',
          reason: 'YouTube: “We’re processing this video. Check back later.” (2026-09-25)',
        },
      ],
    },
  },
  {
    id: 'please-bouchee-fine',
    slug: 'bouchee-fine',
    status: 'draft',
    title: { en: 'Bouchée Fine' },
    categories: ['9-16'],
    primaryCategory: '9-16',
    contentKind: 'video',
    mediaGrouping: 'videos',
    authorship: 'contributor',
    credits: {
      client: 'Bouchée Fine',
      production: 'Please.tn',
      roles: [ROLE.camera, ROLE.lighting],
      camera: ['Sony FX3'],
      lighting: ['Amaran'],
    },
    year: 2026,
    order: 123,
    internal: {
      source: 'Supplied by Omar; watch page checked 2026-09-25.',
      confidence: 'probable',
      reviewNotes: [
        'Publish with order -20, featured: false.',
        'Intended 9:16, but the link is a Shorts URL and that proves nothing about the finished file. Read the real dimensions before publishing.',
        'One video only. An earlier intake note guessed four; that guess is withdrawn.',
      ],
      pending: [
        {
          provider: 'youtube',
          source: 'r6IVYfCW1JU',
          watchUrl: 'https://www.youtube.com/watch?v=r6IVYfCW1JU',
          originalTitle: 'BOUCHEE FINE',
          intendedId: '01',
          reason: 'YouTube: “We’re processing this video. Check back later.” (2026-09-25)',
        },
      ],
    },
  },
  {
    id: 'please-avene-reels',
    slug: 'avene-reels',
    status: 'draft',
    title: { en: 'Avène Reels' },
    categories: ['9-16'],
    primaryCategory: '9-16',
    contentKind: 'video',
    mediaGrouping: 'reels',
    authorship: 'contributor',
    credits: {
      client: 'Avène',
      production: 'Please.tn',
      roles: [ROLE.camera, ROLE.lighting],
      camera: ['Sony FX3'],
      lighting: ['Amaran tube light', 'Amaran lights'],
      audio: ['RØDE microphone'],
    },
    year: 2026,
    order: 124,
    internal: {
      source: 'Supplied by Omar; watch pages checked 2026-09-25.',
      confidence: 'probable',
      reviewNotes: [
        'Publish with order -10, featured: false.',
        'Both videos are unavailable, so the whole project is held rather than published half-empty.',
        '“Avène Reels” is a grouping label, not a published title — set titleRole: \'collection\' when publishing.',
        'The microphone model was not supplied; “RØDE microphone” is all that is known and nothing more should be written.',
      ],
      pending: [
        {
          provider: 'youtube',
          source: 'pOCcJrbXSv0',
          watchUrl: 'https://www.youtube.com/watch?v=pOCcJrbXSv0',
          originalTitle: 'Avène x Raja jomni',
          intendedId: '01',
          reason: 'YouTube: “We’re processing this video. Check back later.” (2026-09-25)',
        },
        {
          provider: 'youtube',
          source: 'hApqioXJB0M',
          watchUrl: 'https://www.youtube.com/watch?v=hApqioXJB0M',
          originalTitle: 'Avène x Heni Chaker',
          intendedId: '02',
          reason: 'YouTube: “We’re processing this video. Check back later.” (2026-09-25)',
        },
      ],
    },
  },

  // ---------------------------------------------------------------------
  // Photography shoots named by Omar. No files supplied yet.
  // ---------------------------------------------------------------------
  {
    id: 'photo-btk',
    slug: 'btk-photography',
    status: 'draft',
    title: { en: 'BTK' },
    categories: ['photography'],
    primaryCategory: 'photography',
    contentKind: 'photography',
    order: 110,
    internal: {
      source: 'Named by Omar, 2026-09-24',
      confidence: 'unverified',
      reviewNotes: ['Confirm what BTK stands for and whether it is the client or the shoot.'],
    },
  },
  {
    id: 'photo-avene',
    slug: 'avene-photography',
    status: 'draft',
    title: { en: 'Avène' },
    categories: ['photography'],
    primaryCategory: 'photography',
    contentKind: 'photography',
    order: 111,
    internal: {
      source: 'Named by Omar, 2026-09-24',
      confidence: 'unverified',
      reviewNotes: [
        'Avène is a skincare brand. Confirm whether the commission came from the brand, a distributor, or an agency before naming a client.',
      ],
    },
  },
  {
    id: 'photo-padel',
    slug: 'padel-photography',
    status: 'draft',
    title: { en: 'Padel' },
    categories: ['photography'],
    primaryCategory: 'photography',
    contentKind: 'photography',
    order: 112,
    internal: {
      source: 'Named by Omar, 2026-09-24',
      confidence: 'unverified',
      reviewNotes: [
        'Deliberately a separate id and slug from the Padel video project. Merge into one mixed project only if the files show a single commission — a shared word is not evidence.',
      ],
    },
  },
  {
    id: 'photo-tennis',
    slug: 'tennis-photography',
    status: 'draft',
    title: { en: 'Tennis' },
    categories: ['photography'],
    primaryCategory: 'photography',
    contentKind: 'photography',
    order: 113,
    internal: {
      source: 'Named by Omar, 2026-09-24',
      confidence: 'unverified',
      reviewNotes: ['Confirm whether this is a club, a tournament, or a personal series.'],
    },
  },
  {
    id: 'photo-mantu',
    slug: 'mantu-photography',
    status: 'draft',
    title: { en: 'Mantu' },
    categories: ['photography'],
    primaryCategory: 'photography',
    contentKind: 'photography',
    order: 114,
    internal: {
      source: 'Named by Omar, 2026-09-24',
      confidence: 'unverified',
      reviewNotes: ['Confirm the spelling and who Mantu is.'],
    },
  },
]
