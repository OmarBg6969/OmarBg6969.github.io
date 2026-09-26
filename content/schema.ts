/**
 * Runtime validation for the content layer.
 *
 * Imported only by scripts/validate-content.ts and the test suite — never by
 * src/ — so Zod stays out of the browser bundle. `npm run build` runs the
 * validator first and fails the build on a malformed public record.
 */
import { z } from 'zod'

import { aspectFor } from './aspect.ts'

const localized = z.object({ en: z.string().min(1), fr: z.string().min(1) })
const localizedOptional = z.object({ en: z.string().min(1), fr: z.string().min(1).optional() })

/**
 * An unknown fact must be absent, never blank. This is the rule that keeps
 * "Lens —" and "Coming soon" off a public page.
 */
const nonEmpty = z.string().min(1, 'use undefined for an unknown value, never an empty string')

const responsiveImage = z.object({
  base: nonEmpty.startsWith('/m/'),
  widths: z.array(z.number().int().positive()).min(1),
  fallback: nonEmpty.startsWith('/m/'),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  alt: localized,
})

/** A published name, plus the script it is written in. Never translated. */
const officialTitle = z.object({
  text: nonEmpty,
  lang: nonEmpty.optional(),
  dir: z.enum(['ltr', 'rtl']).optional(),
})

const role = z.object({ label: localized, phrase: localized })

const credits = z.object({
  client: nonEmpty.optional(),
  production: nonEmpty.optional(),
  productionPublished: z.boolean().optional(),
  roles: z.array(role).min(1).optional(),
  camera: z.array(nonEmpty).min(1).optional(),
  lens: z.array(nonEmpty).min(1).optional(),
  lighting: z.array(nonEmpty).min(1).optional(),
  stabilisation: z.array(nonEmpty).min(1).optional(),
  audio: z.array(nonEmpty).min(1).optional(),
  editing: z.array(nonEmpty).min(1).optional(),
  additional: z.array(localized).min(1).optional(),
})

const videoMedia = z.object({
  kind: z.literal('video'),
  id: z.string().regex(/^[a-z0-9-]+$/, 'video ids are used in ?video= and must be url-safe'),
  provider: z.enum(['youtube', 'vimeo', 'file']),
  source: nonEmpty,
  watchUrl: z.url().optional(),
  aspect: z.enum(['16:9', '9:16', '4:5', '1:1']),
  dimensions: z
    .object({ width: z.number().int().positive(), height: z.number().int().positive() })
    .optional(),
  poster: responsiveImage,
  preview: nonEmpty.optional(),
  label: localizedOptional.optional(),
  originalTitle: officialTitle.optional(),
  durationSeconds: z.number().positive().optional(),
  credits: credits.optional(),
}).refine(
  // The stated shape has to be the source's shape. Catching this here is what
  // stops a portrait advertisement from being laid out in a landscape frame
  // because someone assumed a YouTube link meant 16:9.
  (v) => !v.dimensions || v.aspect === aspectFor(v.dimensions.width, v.dimensions.height),
  { message: 'aspect does not match the recorded dimensions', path: ['aspect'] },
).refine(
  // A poster that is not the shape of its video letterboxes or crops itself.
  (v) =>
    !v.dimensions ||
    aspectFor(v.poster.width, v.poster.height) === aspectFor(v.dimensions.width, v.dimensions.height),
  { message: 'the poster is not the same shape as the video', path: ['poster'] },
).refine(
  (v) => v.provider !== 'file' || v.source.startsWith('/'),
  { message: 'a file-provider video needs a site-root-relative path', path: ['source'] },
).refine(
  (v) => v.provider === 'file' || /^[A-Za-z0-9_-]+$/.test(v.source),
  { message: 'a hosted video needs a bare provider id, not a URL or embed markup', path: ['source'] },
)

const photoMedia = z.object({
  kind: z.literal('photo'),
  id: z.string().regex(/^[a-z0-9-]+$/),
  image: responsiveImage,
  caption: localizedOptional.optional(),
})

const pendingMedia = z.object({
  provider: z.enum(['youtube', 'vimeo', 'file']),
  source: nonEmpty,
  watchUrl: z.url(),
  originalTitle: nonEmpty,
  intendedId: z.string().regex(/^[a-z0-9-]+$/).optional(),
  reason: nonEmpty,
})

const internal = z.object({
  source: nonEmpty.optional(),
  reviewNotes: z.array(nonEmpty).optional(),
  confidence: z.enum(['verified', 'probable', 'unverified']).optional(),
  pending: z.array(pendingMedia).min(1).optional(),
})

export const projectSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  slug: z.string().regex(/^[a-z0-9-]+$/, 'slugs form /work/:slug and must be url-safe'),
  status: z.enum(['draft', 'published', 'archived']),
  officialTitle: officialTitle.optional(),
  title: localizedOptional,
  titleRole: z.literal('collection').optional(),
  description: localizedOptional.optional(),
  categories: z.array(z.enum(['16-9', '9-16', 'photography'])).min(1),
  primaryCategory: z.enum(['16-9', '9-16', 'photography']),
  contentKind: z.enum(['video', 'photography', 'mixed']),
  mediaGrouping: z.enum(['episodes', 'videos', 'reels', 'films']).optional(),
  videos: z.array(videoMedia).min(1).optional(),
  gallery: z.array(photoMedia).min(1).optional(),
  coverId: nonEmpty.optional(),
  authorship: z.enum(['creator', 'contributor']).optional(),
  credits: credits.optional(),
  year: z.number().int().min(2000).max(2100).optional(),
  featured: z.boolean().optional(),
  order: z.number().int(),
  internal: internal.optional(),
}).refine(
  (p) => p.categories.includes(p.primaryCategory),
  { message: 'primaryCategory must be one of categories', path: ['primaryCategory'] },
)

/** Extra rules that only make sense for something a visitor can actually reach. */
export const publishedProjectSchema = projectSchema.superRefine((p, ctx) => {
  if (p.status !== 'published') return

  const videos = p.videos ?? []
  const gallery = p.gallery ?? []
  if (p.contentKind === 'video' && videos.length === 0) {
    ctx.addIssue({ code: 'custom', message: 'a published video project needs at least one video' })
  }
  if (p.contentKind === 'photography' && gallery.length === 0) {
    ctx.addIssue({ code: 'custom', message: 'a published photography project needs at least one photograph' })
  }
  if (p.contentKind === 'mixed' && videos.length + gallery.length === 0) {
    ctx.addIssue({ code: 'custom', message: 'a published mixed project needs media' })
  }
  if (p.internal) {
    ctx.addIssue({
      code: 'custom',
      path: ['internal'],
      message: 'published projects must not carry internal notes — they would ship to the browser',
    })
  }

  if (p.coverId && ![...videos, ...gallery].some((m) => m.id === p.coverId)) {
    ctx.addIssue({
      code: 'custom',
      path: ['coverId'],
      message: `coverId "${p.coverId}" is not one of this project's media ids`,
    })
  }

  const mediaIds = [...videos.map((v) => v.id), ...gallery.map((g) => g.id)]
  const seen = new Set<string>()
  for (const id of mediaIds) {
    if (seen.has(id)) {
      ctx.addIssue({ code: 'custom', path: ['videos'], message: `duplicate media id "${id}"` })
    }
    seen.add(id)
  }

  if (videos.length > 1 && !p.mediaGrouping) {
    ctx.addIssue({
      code: 'custom',
      path: ['mediaGrouping'],
      message:
        'a project with several videos must say what they are: episodes, videos, reels or films',
    })
  }

  if (p.authorship === 'creator' && (p.credits?.production || p.credits?.client)) {
    ctx.addIssue({
      code: 'custom',
      path: ['authorship'],
      message:
        'a project credited to a production or a client cannot also name Omar as its creator — use "contributor"',
    })
  }

  for (const v of videos) {
    if (v.provider !== 'file' && !v.watchUrl) {
      ctx.addIssue({
        code: 'custom',
        path: ['videos'],
        message: `video "${v.id}" is hosted off-site and needs a watchUrl for the embed fallback`,
      })
    }
  }
})

export function validateCollection(projects: unknown[], { requirePublished = false } = {}) {
  const schema = requirePublished ? publishedProjectSchema : projectSchema
  const errors: string[] = []
  const slugs = new Map<string, string>()
  const ids = new Set<string>()

  projects.forEach((raw, i) => {
    const result = schema.safeParse(raw)
    const label = (raw as { slug?: string })?.slug ?? `#${i}`
    if (!result.success) {
      for (const issue of result.error.issues) {
        errors.push(`${label}: ${issue.path.join('.') || '(root)'} — ${issue.message}`)
      }
      return
    }
    const p = result.data
    if (ids.has(p.id)) errors.push(`${label}: duplicate project id "${p.id}"`)
    ids.add(p.id)
    const owner = slugs.get(p.slug)
    if (owner) errors.push(`${label}: slug "${p.slug}" already used by ${owner}`)
    slugs.set(p.slug, p.id)
  })

  return errors
}
