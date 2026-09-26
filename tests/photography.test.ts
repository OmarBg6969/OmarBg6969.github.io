import { existsSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

import { photoManifest } from '../content/photo-manifest.ts'
import { coverImage, findProject, projectsInCategory } from '../content/projects/index.ts'
import type { Project } from '../content/types.ts'

const padel = () => findProject('padel-photography') as Project
const events = () => findProject('selected-event-photography') as Project

describe('the imported photography', () => {
  it('publishes exactly the two projects, from the two source folders', () => {
    expect(padel()).toBeDefined()
    expect(events()).toBeDefined()
    expect(padel().title.en).toBe('Padel Photography')
    expect(padel().title.fr).toBe('Photographie de padel')
    expect(events().title.en).toBe('Selected Event Photography')
    expect(events().title.fr).toBe('Photographies d’événements sélectionnées')
  })

  it('imports every photograph Omar selected', () => {
    // 19 in PADEL, 21 in OTHER PICS, all readable and none duplicated.
    expect(padel().gallery).toHaveLength(19)
    expect(events().gallery).toHaveLength(21)
    expect(Object.keys(photoManifest)).toHaveLength(40)
  })

  it('does not split the event selection into per-client projects', () => {
    // The folder records no per-frame provenance, so a per-client split would
    // be guesswork attached to real companies.
    for (const name of ['avene', 'btk', 'mantu', 'onat', 'tennis']) {
      expect(
        projectsInCategory('photography').some((p) => p.slug.includes(name)),
        name,
      ).toBe(false)
    }
  })

  it('never shows the working folder name', () => {
    const text = JSON.stringify([padel(), events()])
    expect(text).not.toMatch(/other pics/i)
  })

  it('orders the new photography ahead of the older shoots', () => {
    const order = projectsInCategory('photography').map((p) => p.slug)
    expect(order.slice(0, 2)).toEqual(['padel-photography', 'selected-event-photography'])
    expect(order).toContain('drift')
  })

  it('keeps the padel photographs separate from the padel reels', () => {
    expect(padel().id).not.toBe(findProject('padel-reels')?.id)
    expect(padel().contentKind).toBe('photography')
  })
})

describe('covers are chosen, not inherited', () => {
  it('records each cover explicitly and resolves it', () => {
    for (const project of [padel(), events()]) {
      expect(project.coverId, project.slug).toBeTruthy()
      const chosen = project.gallery?.find((g) => g.id === project.coverId)
      expect(chosen, project.slug).toBeDefined()
      expect(coverImage(project), project.slug).toBe(chosen?.image)
    }
  })

  it('leaves the chosen frame in the gallery, uncropped', () => {
    for (const project of [padel(), events()]) {
      const chosen = project.gallery?.find((g) => g.id === project.coverId)
      expect(project.gallery, project.slug).toContain(chosen)
    }
  })

  it('still falls back to the first frame when no cover is named', () => {
    const drift = findProject('drift') as Project
    expect(drift.coverId).toBeUndefined()
    expect(coverImage(drift)).toBe(drift.gallery?.[0]?.image)
  })
})

describe('what the gallery claims about each photograph', () => {
  const all = [...(padel().gallery ?? []), ...(events().gallery ?? [])]

  it('describes every frame in both languages, distinctly', () => {
    const seen = new Set<string>()
    for (const item of all) {
      expect(item.image.alt.en.length, item.id).toBeGreaterThan(20)
      expect(item.image.alt.fr.length, item.id).toBeGreaterThan(20)
      expect(item.image.alt.en).not.toBe(item.image.alt.fr)
      expect(seen.has(item.image.alt.en), item.image.alt.en).toBe(false)
      seen.add(item.image.alt.en)
    }
  })

  it('names no brand, client or event in the event selection', () => {
    const forbidden = /av[eè]ne|btk|mantu|onat|castrol|please\.tn|nociceptol/i
    for (const item of events().gallery ?? []) {
      expect(item.image.alt.en, item.id).not.toMatch(forbidden)
      expect(item.image.alt.fr, item.id).not.toMatch(forbidden)
    }
  })

  it('leaves captions empty rather than inventing them', () => {
    for (const item of all) {
      expect(item.caption, item.id).toBeUndefined()
    }
  })

  it('claims no client, year or equipment that was never supplied', () => {
    for (const project of [padel(), events()]) {
      expect(project.credits?.client, project.slug).toBeUndefined()
      expect(project.credits?.production, project.slug).toBeUndefined()
      expect(project.year, project.slug).toBeUndefined()
      expect(project.credits?.camera, project.slug).toBeUndefined()
      expect(project.credits?.lens, project.slug).toBeUndefined()
    }
  })

  it('credits the photographs to Omar, because they are his', () => {
    for (const project of [padel(), events()]) {
      expect(project.authorship, project.slug).toBe('creator')
    }
  })
})

describe('the derivatives that actually ship', () => {
  const root = process.cwd()

  it('maps every published frame back to the master it came from', () => {
    for (const [key, entry] of Object.entries(photoManifest)) {
      expect(entry.sourceFile, key).toMatch(/^(PADEL|OTHER PICS)\//)
      expect(entry.sourceFile, key).toMatch(/\.(jpg|jpeg|png)$/i)
    }
    const sources = Object.values(photoManifest).map((e) => e.sourceFile)
    expect(new Set(sources).size, 'each master is published once').toBe(sources.length)
  })

  it('writes every file the gallery references', () => {
    for (const item of [...(padel().gallery ?? []), ...(events().gallery ?? [])]) {
      const image = item.image
      for (const width of image.widths) {
        const file = join(root, 'public', `${image.base}-${width}.webp`)
        expect(existsSync(file), file).toBe(true)
      }
      expect(existsSync(join(root, 'public', image.fallback)), image.fallback).toBe(true)
    }
  })

  it('offers a real responsive ladder without upscaling anything', () => {
    for (const [key, entry] of Object.entries(photoManifest)) {
      // Two widths is the floor, and it is what the smallest master honestly
      // supports: ferdaous5.png is 1254px wide, so it gets 480 and 960 and no
      // invented 1600. Every other frame gets three or four.
      expect(entry.widths.length, key).toBeGreaterThanOrEqual(2)
      expect([...entry.widths], key).toEqual([...entry.widths].sort((a, b) => a - b))
      expect(Math.max(...entry.widths), key).toBeLessThanOrEqual(2400)
      expect(entry.width, key).toBeLessThanOrEqual(2400)
    }
    const laddered = Object.values(photoManifest).filter((e) => e.widths.length >= 3)
    expect(laddered.length).toBe(39)
  })

  it('carries intrinsic dimensions, so no frame shifts the layout', () => {
    for (const item of [...(padel().gallery ?? []), ...(events().gallery ?? [])]) {
      expect(item.image.width, item.id).toBeGreaterThan(0)
      expect(item.image.height, item.id).toBeGreaterThan(0)
    }
  })

  it('commits no camera originals', () => {
    const shoot = join(root, 'public', 'm', 'shoot')
    for (const name of readdirSync(shoot)) {
      expect(name, name).toMatch(/\.(webp|jpg)$/)
      // A master is 1.5-11 MB; nothing that heavy belongs in the repository.
      expect(statSync(join(shoot, name)).size, name).toBeLessThan(1_200_000)
    }
  })

  it('keeps the contact sheets out of the public folder', () => {
    expect(existsSync(join(root, 'docs', 'review', 'contact-sheet-padel.jpg'))).toBe(true)
    expect(existsSync(join(root, 'docs', 'review', 'contact-sheet-events.jpg'))).toBe(true)
    expect(existsSync(join(root, 'public', 'm', 'shoot', 'contact-sheet-padel.jpg'))).toBe(false)
  })
})
