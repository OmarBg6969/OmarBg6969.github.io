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
  // Named by Omar, media not yet supplied. Counts and formats UNVERIFIED.
  // ---------------------------------------------------------------------
  {
    id: 'padel-video',
    slug: 'padel',
    status: 'draft',
    title: { en: 'Padel' },
    categories: ['9-16'],
    primaryCategory: '9-16',
    contentKind: 'video',
    order: 100,
    internal: {
      source: 'Named by Omar, 2026-09-24',
      confidence: 'unverified',
      reviewNotes: [
        'Reported as one project containing four reels. Verify the count and confirm the files really are 9:16 before setting the category.',
        'A Padel photography shoot is also listed below. Do NOT merge them on the strength of the shared name — only if the source files show they are the same commission.',
      ],
    },
  },
  {
    id: 'frigotechnique',
    slug: 'frigotechnique',
    status: 'draft',
    title: { en: 'Frigotechnique' },
    categories: ['16-9'],
    primaryCategory: '16-9',
    contentKind: 'video',
    order: 101,
    internal: {
      source: 'Named by Omar, 2026-09-24',
      confidence: 'unverified',
      reviewNotes: [
        'One video. Format unknown — the 16:9 category above is a placeholder, not a finding.',
        'Confirm the spelling and whether Frigotechnique is the client or the project name.',
      ],
    },
  },
  {
    id: 'nociceptol',
    slug: 'nociceptol',
    status: 'draft',
    title: { en: 'Nociceptol' },
    categories: ['16-9'],
    primaryCategory: '16-9',
    contentKind: 'video',
    order: 102,
    internal: {
      source: 'Named by Omar, 2026-09-24',
      confidence: 'unverified',
      reviewNotes: [
        'Reported as roughly five or six videos. Exact count and per-item format both need checking.',
        'Confirm the spelling and the client relationship before publishing.',
      ],
    },
  },
  {
    id: 'safari-voyage',
    slug: 'safari-voyage',
    status: 'draft',
    title: { en: 'Safari Voyage' },
    categories: ['16-9'],
    primaryCategory: '16-9',
    contentKind: 'video',
    order: 103,
    internal: {
      source: 'Named by Omar, 2026-09-24',
      confidence: 'unverified',
      reviewNotes: [
        'Four videos, formats reported as possibly differing per item. If some are 9:16, add both categories and keep one canonical slug.',
      ],
    },
  },
  {
    id: 'movenpick',
    slug: 'movenpick',
    status: 'draft',
    title: { en: 'Mövenpick' },
    categories: ['16-9'],
    primaryCategory: '16-9',
    contentKind: 'video',
    order: 104,
    internal: {
      source: 'Named by Omar, 2026-09-24',
      confidence: 'unverified',
      reviewNotes: [
        'Project exists; nothing else is known — not the count, the format, the role, or the year.',
        'Mövenpick is a hotel and food brand: confirm whether the client is the brand, a specific property, or an agency, and get the capitalisation and umlaut right.',
      ],
    },
  },
  {
    id: 'bouchee-fine',
    slug: 'bouchee-fine',
    status: 'draft',
    title: { en: 'Bouchée Fine' },
    categories: ['16-9'],
    primaryCategory: '16-9',
    contentKind: 'video',
    order: 105,
    internal: {
      source: 'Named by Omar, 2026-09-24',
      confidence: 'unverified',
      reviewNotes: [
        'One project containing four videos, reported as likely horizontal. Verify the format.',
        'Confirm the accents in the name.',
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
