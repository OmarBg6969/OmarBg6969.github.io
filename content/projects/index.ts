/**
 * The public project collection.
 *
 * Only records in this file reach the browser. Work that is not ready to be
 * seen lives in content/intake.ts, which nothing in src/ imports — so draft
 * titles, review notes and provenance never end up in a public HTML page or in
 * the client bundle.
 *
 * TO PUBLISH a project: create content/projects/<slug>.ts, import it here, and
 * add it to `projects` below. See docs/EDITING.md.
 */
import type { Category, Locale, MediaGrouping, Project } from '../types.ts'

import { arbiBougamhaVertical } from './arbi-bougamha-vertical.ts'
import { aveneEvent } from './avene-event.ts'
import { aveneReels } from './avene-reels.ts'
import { boucheeFine } from './bouchee-fine.ts'
import { castrolAdvertisement } from './castrol-advertisement.ts'
import { dermaPadella } from './derma-padella.ts'
import { drift } from './drift.ts'
import { esperanceDeTunis } from './esperance-de-tunis.ts'
import { freeshVertical } from './freesh-vertical.ts'
import { frigotechnique } from './frigotechnique.ts'
import { hadraPodcast } from './hadra-podcast.ts'
import { movenpickSpa } from './movenpick-spa.ts'
import { nociceptolCampaign } from './nociceptol-campaign.ts'
import { padelPhotography } from './padel-photography.ts'
import { padelReels } from './padel-reels.ts'
import { ramFighting } from './ram-fighting.ts'
import { safariVoyage } from './safari-voyage.ts'
import { selectedEventPhotography } from './selected-event-photography.ts'
import { selectedStills } from './selected-stills.ts'
import { sosChildrensVillages } from './sos-childrens-villages.ts'
import { thabetAcademyVertical } from './thabet-academy-vertical.ts'
import { tunisianCourtStories } from './tunisian-court-stories.ts'

export const projects: Project[] = [
  // Please.tn. Negative `order` values, so this work leads every listing
  // without renumbering anything that was already here.
  padelReels,
  frigotechnique,
  movenpickSpa,
  safariVoyage,
  castrolAdvertisement,
  nociceptolCampaign,
  aveneEvent,
  dermaPadella,
  boucheeFine,
  aveneReels,

  // Photography imported from Omar's masters, ahead of the older shoots.
  padelPhotography,
  selectedEventPhotography,

  hadraPodcast,
  tunisianCourtStories,
  ramFighting,
  esperanceDeTunis,
  sosChildrensVillages,
  freeshVertical,
  arbiBougamhaVertical,
  thabetAcademyVertical,
  drift,
  selectedStills,
]

/**
 * Homepage running order, by project id. Reorder these lines to reorder the
 * homepage. A project listed here still only appears if it is `published`,
 * `featured`, and has media — the three conditions are checked, not assumed.
 *
 * Six entries, which is what the homepage can show as one compact overview
 * rather than six screenfuls, and in the order Omar asked for — with the padel
 * photography third, among the films rather than after them.
 *
 * Every entry here has media that actually plays or displays; a featured
 * project whose player is dead is worse than one fewer featured project.
 *
 * Dropping a project from this list does not unpublish it: the four that came
 * off keep `featured: true` and stay in the index, and restoring one is a
 * single line. A retired project, by contrast, must not be left referenced
 * here at all — a test fails if one is.
 */
export const featuredOrder: string[] = [
  'please-padel-reels',
  'please-frigotechnique',
  'photo-padel-shoot',
  'please-movenpick-spa',
  'please-safari-voyage',
  'please-castrol',
]

export const CATEGORIES: Category[] = ['16-9', '9-16', 'photography']

function hasDisplayMedia(project: Project): boolean {
  if (project.contentKind === 'photography') return (project.gallery?.length ?? 0) > 0
  if (project.contentKind === 'mixed') {
    return (project.videos?.length ?? 0) > 0 || (project.gallery?.length ?? 0) > 0
  }
  return (project.videos?.length ?? 0) > 0
}

export function isPublic(project: Project): boolean {
  return project.status === 'published' && hasDisplayMedia(project)
}

/** Every project that may be listed publicly, in category-then-order sequence. */
export const publishedProjects: Project[] = projects
  .filter(isPublic)
  .sort((a, b) => a.order - b.order)

export function projectsInCategory(category: Category): Project[] {
  return publishedProjects
    .filter((p) => p.categories.includes(category))
    .sort((a, b) => a.order - b.order)
}

export function findProject(slug: string): Project | undefined {
  return publishedProjects.find((p) => p.slug === slug)
}

export const featuredProjects: Project[] = featuredOrder
  .map((id) => publishedProjects.find((p) => p.id === id && p.featured === true))
  .filter((p): p is Project => p !== undefined)

/**
 * Previous/next runs through the project's primary category, so "next" always
 * means the next thing of the same kind. A project that is the only one in its
 * category simply has neither.
 */
export function siblings(project: Project): { previous?: Project; next?: Project } {
  const list = projectsInCategory(project.primaryCategory)
  const i = list.findIndex((p) => p.id === project.id)
  if (i === -1) return {}
  return {
    ...(i > 0 ? { previous: list[i - 1] } : {}),
    ...(i < list.length - 1 ? { next: list[i + 1] } : {}),
  }
}

/** How many pieces a project shows, for the count under its title. */
export function pieceCount(project: Project): number {
  return (project.videos?.length ?? 0) + (project.gallery?.length ?? 0)
}

/**
 * What to call a project's videos.
 *
 * Stated in the project file wherever it matters. The fallback is deliberately
 * the weakest possible claim — "videos", or "reels" for portrait work — because
 * calling four unrelated films a four-part series would be an invention.
 */
export function mediaGroupingOf(project: Project): MediaGrouping {
  return project.mediaGrouping ?? (project.primaryCategory === '9-16' ? 'reels' : 'videos')
}

/**
 * The count a listing shows under a title: "4 reels", "5 episodes",
 * "7 photographs". Never "pieces" — a reader knows what they are looking at.
 */
export function mediaCountLabel(
  project: Project,
  t: { work: { mediaCount: (g: MediaGrouping, n: number) => string; photoCount: (n: number) => string } },
): string {
  if (project.contentKind === 'photography') return t.work.photoCount(project.gallery?.length ?? 0)
  return t.work.mediaCount(mediaGroupingOf(project), project.videos?.length ?? 0)
}

/**
 * The cover image for a project in a listing.
 *
 * An explicit `coverId` wins, so the strongest frame can represent a shoot
 * without being dragged to the front of the gallery. Otherwise a project leads
 * with its first piece of media — the first photograph, or the first poster.
 */
export function coverImage(project: Project) {
  if (project.coverId) {
    const photo = project.gallery?.find((g) => g.id === project.coverId)
    if (photo) return photo.image
    const video = project.videos?.find((v) => v.id === project.coverId)
    if (video) return video.poster
  }
  if (project.contentKind === 'photography') return project.gallery?.[0]?.image
  return project.videos?.[0]?.poster ?? project.gallery?.[0]?.image
}

/**
 * French copy may legitimately be missing on a project. Rather than shipping a
 * machine translation or an untagged English page, the UI falls back to English
 * and says so.
 */
export function localizedText(
  value: { en: string; fr?: string } | undefined,
  locale: Locale,
): { text: string; isFallback: boolean } | undefined {
  if (!value) return undefined
  if (locale === 'fr') {
    if (value.fr) return { text: value.fr, isFallback: false }
    return { text: value.en, isFallback: true }
  }
  return { text: value.en, isFallback: false }
}
