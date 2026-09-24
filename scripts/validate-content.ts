/**
 * Build gate. Fails `npm run build` when a public record is malformed, when a
 * slug collides, or when a published project points at media that is not on
 * disk. Run on its own with: npm run content:check
 */
import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { RESERVED_SLUGS } from '../app/src/lib/routes.ts'
import { intake } from '../content/intake.ts'
import { featuredOrder, projects, publishedProjects } from '../content/projects/index.ts'
import { validateCollection } from '../content/schema.ts'
import type { Project, ResponsiveImage } from '../content/types.ts'

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)))
const errors: string[] = []
const warnings: string[] = []

errors.push(...validateCollection(projects, { requirePublished: true }))
errors.push(...validateCollection(intake).map((e) => `intake ${e}`))

// A project slug lives in the same /work/ namespace as the category segments,
// so a project may never take one of those words.
for (const record of [...projects, ...intake]) {
  if (RESERVED_SLUGS.includes(record.slug)) {
    errors.push(`${record.slug}: slug collides with the category route of the same name`)
  }
}

// A slug must be unique across BOTH collections, or publishing an intake record
// later would silently collide with a live URL.
const publicSlugs = new Set(projects.map((p) => p.slug))
for (const record of intake) {
  if (publicSlugs.has(record.slug)) {
    errors.push(`intake ${record.slug}: slug already belongs to a public project`)
  }
}

// Nothing in intake may claim to be published: it is never rendered, so a
// `published` record there would simply disappear.
for (const record of intake) {
  if (record.status === 'published') {
    errors.push(`intake ${record.slug}: status is "published" but this file is never rendered`)
  }
}

/** Every referenced derivative must exist under public/. */
function checkImage(project: Project, where: string, image: ResponsiveImage) {
  for (const w of image.widths) {
    const file = join(ROOT, 'public', `${image.base}-${w}.webp`.replace(/^\//, ''))
    if (!existsSync(file)) errors.push(`${project.slug}: ${where} missing ${image.base}-${w}.webp`)
  }
  const fallback = join(ROOT, 'public', image.fallback.replace(/^\//, ''))
  if (!existsSync(fallback)) errors.push(`${project.slug}: ${where} missing ${image.fallback}`)
}

for (const project of publishedProjects) {
  for (const video of project.videos ?? []) {
    checkImage(project, `video ${video.id} poster`, video.poster)
    if (video.preview) {
      const file = join(ROOT, 'public', video.preview.replace(/^\//, ''))
      if (!existsSync(file)) errors.push(`${project.slug}: missing preview ${video.preview}`)
    }
    if (video.provider === 'file' && !existsSync(join(ROOT, video.source.replace(/^\//, '')))) {
      errors.push(`${project.slug}: missing video file ${video.source}`)
    }
  }
  for (const item of project.gallery ?? []) {
    checkImage(project, `photo ${item.id}`, item.image)
  }
}

// featuredOrder is editorial, so a stale id there is a warning, not a failure —
// it just means that project is no longer eligible.
const byId = new Map(projects.map((p) => [p.id, p]))
for (const id of featuredOrder) {
  const project = byId.get(id)
  if (!project) warnings.push(`featuredOrder lists unknown project id "${id}"`)
  else if (project.status !== 'published') warnings.push(`featuredOrder lists "${id}", which is ${project.status}`)
  else if (!project.featured) warnings.push(`featuredOrder lists "${id}", which is not featured`)
}

const featuredCount = featuredOrder.filter((id) => {
  const p = byId.get(id)
  return p?.status === 'published' && p.featured === true
}).length
if (featuredCount < 5) {
  warnings.push(`only ${featuredCount} featured project(s) — the homepage will show fewer than five`)
}

for (const w of warnings) console.warn('warning:', w)

if (errors.length > 0) {
  console.error(`\ncontent validation failed (${errors.length}):`)
  for (const e of errors) console.error('  -', e)
  process.exit(1)
}

console.log(
  `content ok — ${publishedProjects.length} published, ${intake.length} in intake, ` +
  `${featuredCount} featured`,
)
