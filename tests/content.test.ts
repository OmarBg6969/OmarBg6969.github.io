import { describe, expect, it } from 'vitest'

import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

import { contact, portrait, showreel, signature } from '../content/site.config.ts'
import { en } from '../content/i18n/en.ts'
import { fr } from '../content/i18n/fr.ts'
import { intake } from '../content/intake.ts'
import {
  CATEGORIES,
  coverImage,
  featuredProjects,
  findProject,
  isPublic,
  pieceCount,
  projects,
  projectsInCategory,
  publishedProjects,
  siblings,
} from '../content/projects/index.ts'
import { ROLE } from '../content/projects/_helpers.ts'
import { validateCollection } from '../content/schema.ts'
import { RESERVED_SLUGS } from '../app/src/lib/routes.ts'
import type { Project } from '../content/types.ts'

describe('project schema', () => {
  it('accepts every public record', () => {
    expect(validateCollection(projects, { requirePublished: true })).toEqual([])
  })

  it('accepts every intake record', () => {
    expect(validateCollection(intake)).toEqual([])
  })

  it('rejects an empty string where a fact is unknown', () => {
    const bad: Project = {
      ...(projects[0] as Project),
      id: 'blank-field',
      slug: 'blank-field',
      credits: { client: '', roles: [ROLE.camera] },
    }
    expect(validateCollection([bad], { requirePublished: true }).join(' ')).toMatch(/client/)
  })

  it('rejects a published project carrying internal notes', () => {
    const bad: Project = {
      ...(projects[0] as Project),
      id: 'leaky',
      slug: 'leaky',
      internal: { reviewNotes: ['private'] },
    }
    expect(validateCollection([bad], { requirePublished: true }).join(' ')).toMatch(/internal/)
  })

  it('refuses to guess what several videos are', () => {
    const source = projects.find((p) => (p.videos?.length ?? 0) > 1) as Project
    const { mediaGrouping, ...rest } = source
    expect(mediaGrouping).toBeDefined()
    const bad: Project = { ...rest, id: 'ungrouped', slug: 'ungrouped' }
    expect(validateCollection([bad], { requirePublished: true }).join(' ')).toMatch(
      /episodes, videos, reels or films/,
    )
  })

  it('refuses to name Omar the creator of someone else’s production', () => {
    const source = projects.find((p) => p.credits?.production) as Project
    const bad: Project = { ...source, id: 'overclaim', slug: 'overclaim', authorship: 'creator' }
    expect(validateCollection([bad], { requirePublished: true }).join(' ')).toMatch(
      /cannot also name Omar as its creator/,
    )
  })

  it('rejects an embed URL where a provider id belongs', () => {
    const source = projects.find((p) => p.videos?.[0]?.provider === 'youtube') as Project
    const bad: Project = {
      ...source,
      id: 'url-source',
      slug: 'url-source',
      videos: [
        { ...source.videos![0]!, source: 'https://youtube.com/watch?v=abc' },
      ],
    }
    expect(validateCollection([bad], { requirePublished: true }).join(' ')).toMatch(/provider id/)
  })
})

describe('status controls visibility', () => {
  it('lists only published projects with real media', () => {
    for (const project of publishedProjects) {
      expect(project.status).toBe('published')
      expect(pieceCount(project)).toBeGreaterThan(0)
    }
  })

  it('never resolves a draft slug to a page', () => {
    for (const record of intake) {
      expect(findProject(record.slug)).toBeUndefined()
    }
  })

  it('keeps a draft out of every category listing', () => {
    const draftIds = new Set(intake.map((p) => p.id))
    for (const category of CATEGORIES) {
      for (const project of projectsInCategory(category)) {
        expect(draftIds.has(project.id)).toBe(false)
      }
    }
  })

  it('treats a published project with no media as not public', () => {
    const empty: Project = {
      ...(publishedProjects[0] as Project),
      id: 'no-media',
      slug: 'no-media',
      videos: [],
      gallery: [],
    }
    expect(isPublic(empty)).toBe(false)
  })

  it('does not import intake anywhere under app/', () => {
    // The guarantee that draft titles and review notes never reach the browser
    // is structural, so it is asserted structurally.
    const sources = import.meta.glob('../app/**/*.{ts,tsx}', {
      eager: true,
      query: '?raw',
      import: 'default',
    }) as Record<string, string>
    const offenders = Object.entries(sources)
      .filter(([, source]) => /from ['"].*intake/.test(source))
      .map(([file]) => file)
    expect(offenders).toEqual([])
  })
})

describe('urls', () => {
  it('gives every project a unique slug', () => {
    const slugs = [...projects, ...intake].map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('gives every project a unique id', () => {
    const ids = [...projects, ...intake].map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('never uses a category segment as a slug', () => {
    for (const project of [...projects, ...intake]) {
      expect(RESERVED_SLUGS).not.toContain(project.slug)
    }
  })

  it('keeps the Padel video and photography projects separate', () => {
    // Both are published now. They stay two records: a shared word is not
    // evidence that the reels and the photographs are one commission.
    const reels = findProject('padel-reels')
    const photos = findProject('padel-photography')
    expect(reels?.contentKind).toBe('video')
    expect(photos?.contentKind).toBe('photography')
    expect(reels?.id).not.toBe(photos?.id)
    expect(photos?.videos).toBeUndefined()
    expect(reels?.gallery).toBeUndefined()
  })
})

describe('homepage curation', () => {
  it('only features published projects that are explicitly featured', () => {
    for (const project of featuredProjects) {
      expect(project.status).toBe('published')
      expect(project.featured).toBe(true)
      expect(coverImage(project)).toBeDefined()
    }
  })

  it('does not repeat a project', () => {
    const ids = featuredProjects.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})

describe('previous and next', () => {
  it('walks the primary category in order and stops at the ends', () => {
    for (const category of CATEGORIES) {
      const list = projectsInCategory(category).filter((p) => p.primaryCategory === category)
      if (list.length === 0) continue
      expect(siblings(list[0] as Project).previous).toBeUndefined()
      expect(siblings(list[list.length - 1] as Project).next).toBeUndefined()
      if (list.length > 1) {
        expect(siblings(list[0] as Project).next?.id).toBe(list[1]?.id)
      }
    }
  })
})

describe('multi-video projects', () => {
  it('gives every piece a url-safe id that is unique inside its project', () => {
    for (const project of publishedProjects) {
      const ids = (project.videos ?? []).map((v) => v.id)
      expect(new Set(ids).size).toBe(ids.length)
      for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/)
    }
  })

  it('counts pieces, not projects', () => {
    const hadra = findProject('hadra-podcast')
    expect(hadra?.videos).toHaveLength(5)
    expect(projectsInCategory('16-9').filter((p) => p.id === hadra?.id)).toHaveLength(1)
  })

  it('gives every off-site video a watch link for the embed fallback', () => {
    for (const project of publishedProjects) {
      for (const video of project.videos ?? []) {
        if (video.provider === 'file') continue
        expect(video.watchUrl).toMatch(/^https:\/\//)
      }
    }
  })
})

describe('alt text', () => {
  it('describes each image distinctly, in both languages', () => {
    const seen = new Map<string, string>()
    for (const project of publishedProjects) {
      for (const item of project.gallery ?? []) {
        expect(item.image.alt.en.length).toBeGreaterThan(12)
        expect(item.image.alt.fr.length).toBeGreaterThan(12)
        const previous = seen.get(item.image.alt.en)
        expect(previous, `"${item.image.alt.en}" is reused by ${previous}`).toBeUndefined()
        seen.set(item.image.alt.en, `${project.slug}/${item.id}`)
      }
    }
  })
})

describe('dictionaries', () => {
  const keysOf = (value: unknown, prefix = ''): string[] => {
    if (typeof value !== 'object' || value === null) return [prefix]
    return Object.entries(value).flatMap(([key, child]) =>
      typeof child === 'function' ? [`${prefix}${key}()`] : keysOf(child, `${prefix}${key}.`),
    )
  }

  it('defines exactly the same keys in English and French', () => {
    expect(keysOf(fr).sort()).toEqual(keysOf(en).sort())
  })

  /**
   * Guards against a French dictionary that has silently drifted back to
   * English. Entries that are genuinely the same word in both languages are
   * listed by path, so adding one is a deliberate decision rather than a
   * silent pass.
   */
  const IDENTICAL_BY_DESIGN = new Set([
    'work.formats',
    'project.collection',
    'project.fields.production',
    'project.fields.client',
    'project.fields.format',
    'contact.linkedin',
    'categories.16-9.label',
    'categories.16-9.short',
    'categories.9-16.label',
    'categories.9-16.short',
    'nav.menu',
    'nav.contact',
  ])

  it('actually translates: no French string is left as the English one', () => {
    const walk = (a: unknown, b: unknown, path: string) => {
      if (typeof a === 'string' && typeof b === 'string') {
        if (a.length > 4 && !IDENTICAL_BY_DESIGN.has(path)) expect(b, path).not.toBe(a)
        return
      }
      if (typeof a !== 'object' || a === null || typeof b !== 'object' || b === null) return
      for (const key of Object.keys(a)) {
        walk(
          (a as Record<string, unknown>)[key],
          (b as Record<string, unknown>)[key],
          path ? `${path}.${key}` : key,
        )
      }
    }
    walk(en, fr, '')
  })

  it('has no stale translation exemptions', () => {
    const flat = new Map<string, string>()
    const collect = (value: unknown, path: string) => {
      if (typeof value === 'string') return void flat.set(path, value)
      if (typeof value !== 'object' || value === null) return
      for (const [key, child] of Object.entries(value)) {
        collect(child, path ? `${path}.${key}` : key)
      }
    }
    collect(en, '')
    for (const path of IDENTICAL_BY_DESIGN) {
      expect(flat.get(path), `${path} is exempt but no longer exists`).toBeDefined()
    }
  })
})

describe('what actually gets published', () => {
  /*
   * The release copies a named list of directories to the repository root,
   * which is what GitHub Pages serves. A directory the site links to but the
   * list does not mention is a 404 that only appears once the site is live —
   * which is exactly how the signature mark was nearly shipped broken.
   */
  it('copies every directory the site serves out of public/', () => {
    const publish = readFileSync('scripts/publish-to-root.mjs', 'utf8')
    const line = publish.split(String.fromCharCode(10)).find((l) => l.includes("MANAGED_DIRS =")) ?? ""
    const listed = [...line.matchAll(/'([^']+)'/g)].map((m) => m[1])

    const inPublic = readdirSync('public', { withFileTypes: true })
      .filter((e) => e.isDirectory())
      .map((e) => e.name)

    for (const dir of inPublic) {
      expect(listed, `public/${dir} is served but never copied to the root`).toContain(dir)
    }
  })

  it('publishes the signature the contact block references', () => {
    expect(signature.src).toBe('/brand/signature.svg')
    expect(existsSync(join('public', signature.src))).toBe(true)
  })
})

describe('site configuration', () => {
  it('never carries a blank or placeholder contact channel', () => {
    for (const value of Object.values(contact)) {
      // A channel is either a usable value or absent. An empty string would
      // render a dead control, and the old draft's placeholder number must
      // never come back.
      if (value === undefined) continue
      expect(value).not.toBe('')
      expect(value).not.toMatch(/12 345 678/)
    }
  })

  it('does not publish a personal Instagram profile', () => {
    expect(JSON.stringify(contact)).not.toMatch(/instagram/i)
  })

  it('points the portrait at a derivative set that exists', () => {
    expect(portrait.base).toBe('/m/portrait/omar')
    expect(portrait.widths.length).toBeGreaterThan(1)
    expect(portrait.alt.en).not.toBe(portrait.alt.fr)
  })

  it('ships the showreel disabled until there is one', () => {
    expect(showreel.enabled).toBe(false)
    expect(showreel.source).toBe('')
  })
})
