import type { Project } from '../types.ts'
import { ROLE, reel } from './_helpers.ts'

/**
 * One vertical film for Thabet Academy.
 *
 * A second Thabet Academy piece exists in the repository (reel-07) carrying the
 * same on-screen brand mark, but it was never published and the original site
 * recorded no role or equipment for it. It is held in content/intake.ts until
 * Omar confirms his contribution.
 *
 * Source: legacy/original-site/Gallery.html (REELS_DATA reel-6).
 */
/*
 * ARCHIVED on 2026-09-26 at Omar's request.
 *
 * `archived` is not `deleted`: the record, its media and its credits are all
 * still here and still valid. It is simply no longer public — `isPublic()`
 * admits only `published`, so the project leaves every listing, the homepage,
 * the category counts, the sitemap and the prerendered routes at once, and its
 * URL answers a real 404 rather than a thin page. Setting `status` back to
 * `published` restores it exactly as it was.
 */
export const thabetAcademyVertical: Project = {
  id: 'thabet-academy-vertical',
  slug: 'thabet-academy-vertical',
  status: 'archived',
  title: {
    en: 'Thabet Academy — Vertical Films',
    fr: 'Thabet Academy — Films verticaux',
  },
  titleRole: 'collection',
  categories: ['9-16'],
  primaryCategory: '9-16',
  contentKind: 'video',
  mediaGrouping: 'reels',
  authorship: 'contributor',
  credits: {
    client: 'Thabet Academy',
    roles: [ROLE.camera, ROLE.lighting, ROLE.editing],
    camera: ['iPhone 14 Pro Max'],
    lighting: ['Godox'],
    audio: ['DJI Mic 2'],
  },
  featured: false,
  order: 3,
  videos: [
    reel({
      n: '06',
      durationSeconds: 40,
      posterAlt: {
        en: 'A man speaking to camera against a dark blue backdrop under the Thabet Academy logo.',
        fr: 'Un homme s’adressant à la caméra sur un fond bleu foncé, sous le logo Thabet Academy.',
      },
    }),
  ],
}
