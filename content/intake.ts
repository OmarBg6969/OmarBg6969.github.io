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
  // Provenance for two published projects whose public source had to move.
  //
  // Both edits are cut to licensed music, and YouTube's Content ID blocks both
  // uploads worldwide — the pages load, the players do not. The work is
  // published from Vimeo instead; these records keep the original YouTube ids
  // so the history is not lost, and keep them OUT of the public pages so no
  // visitor is ever sent to a video that will not play.
  //
  // Nothing here is a fallback link. A fallback to a blocked page is worse
  // than no fallback.
  // ---------------------------------------------------------------------
  {
    id: 'please-castrol-youtube-source',
    slug: 'castrol-advertisement-youtube-source',
    status: 'archived',
    title: { en: 'Castrol — blocked YouTube source' },
    categories: ['9-16'],
    primaryCategory: '9-16',
    contentKind: 'video',
    order: 130,
    internal: {
      source: 'Supplied by Omar 2026-09-25; re-checked 2026-09-26.',
      confidence: 'verified',
      reviewNotes: [
        'Belongs to the published project content/projects/castrol-advertisement.ts, which now plays from Vimeo 1230502617.',
        'Checked 2026-09-25: playable, 2160x3840. Re-checked 2026-09-26: "Video unavailable" — blocked over the soundtrack.',
        'Do not restore this as a public source or a fallback link unless YouTube clears the claim. The edit is cut to its music and must not be re-cut.',
        'The Vimeo upload is titled after a working file, "CASTROLE,vf7". The site shows the published title "CASTROLE PUB" instead; renaming it on Vimeo would make the two agree.',
      ],
      pending: [
        {
          provider: 'youtube',
          source: 'jj3JE7hcP3g',
          watchUrl: 'https://www.youtube.com/watch?v=jj3JE7hcP3g',
          originalTitle: 'CASTROLE PUB',
          intendedId: '01',
          reason: 'Blocked worldwide by a music claim (checked 2026-09-26). Replaced publicly by Vimeo 1230502617.',
        },
      ],
    },
  },
  {
    id: 'please-bouchee-fine-youtube-source',
    slug: 'bouchee-fine-youtube-source',
    status: 'archived',
    title: { en: 'Bouchée Fine — blocked YouTube source' },
    categories: ['9-16'],
    primaryCategory: '9-16',
    contentKind: 'video',
    order: 131,
    internal: {
      source: 'Supplied by Omar 2026-09-25; re-checked 2026-09-26.',
      confidence: 'verified',
      reviewNotes: [
        'Belongs to the published project content/projects/bouchee-fine.ts, which now plays from Vimeo 1230502704.',
        'Never became playable on YouTube: "processing" on 2026-09-25, "Video unavailable" on 2026-09-26.',
        'Do not restore this as a public source or a fallback link unless YouTube clears the claim. The edit is cut to its music and must not be re-cut.',
        'The Vimeo upload is titled after a working file, "BOUCHEE FINE_V2". The site shows the published title "BOUCHEE FINE" instead.',
      ],
      pending: [
        {
          provider: 'youtube',
          source: 'r6IVYfCW1JU',
          watchUrl: 'https://www.youtube.com/watch?v=r6IVYfCW1JU',
          originalTitle: 'BOUCHEE FINE',
          intendedId: '01',
          reason: 'Blocked worldwide by a music claim (checked 2026-09-26). Replaced publicly by Vimeo 1230502704.',
        },
      ],
    },
  },

  // ---------------------------------------------------------------------
  // Photography. Omar's masters are now imported as two published projects —
  // Padel Photography and Selected Event Photography — straight from the two
  // folders he curates by hand.
  //
  // The five per-event placeholders that used to sit here (BTK, Avène, Padel,
  // Tennis, Mantu) are gone deliberately. The event photographs Omar selected
  // are mixed together in one folder with nothing recording which job each
  // frame came from, so splitting them into per-client projects would mean
  // guessing, and a guessed client is a wrong credit on a real company.
  // ---------------------------------------------------------------------
]
