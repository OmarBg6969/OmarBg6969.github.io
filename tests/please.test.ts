import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

import { aspectFor, orientationOf } from '../content/aspect.ts'
import { attributionLine, authorshipOf, structuredCredits } from '../content/attribution.ts'
import { intake } from '../content/intake.ts'
import { featuredOrder, findProject, projects, publishedProjects } from '../content/projects/index.ts'
import type { PendingMedia, Project } from '../content/types.ts'

/**
 * Every YouTube id Omar supplied for the Please.tn stage, in the order he gave
 * them, with the dimensions read off each finished video on 2026-09-25.
 *
 * `held` marks the ones YouTube was still processing, which are recorded
 * privately instead of published. This table is the contract: nothing supplied
 * may go missing, and nothing may be published at a shape it is not.
 */
const SUPPLIED: {
  id: string
  project: string
  width?: number
  height?: number
  held?: boolean
}[] = [
  { id: 'QmG8kZtoUCU', project: 'padel-reels', width: 2160, height: 3840 },
  { id: 'oqMw-M8Wwks', project: 'padel-reels', held: true },
  { id: '4REKKbiGPt8', project: 'padel-reels', width: 1080, height: 1920 },
  { id: 'z7YrggFSqSQ', project: 'padel-reels', held: true },
  { id: 'YU-aX1N3Aoo', project: 'frigotechnique', width: 2160, height: 3840 },
  { id: 'gz6PZEuVvRY', project: 'movenpick-spa', held: true },
  { id: 'rcMu1jR39Zs', project: 'safari-voyage', width: 3840, height: 2160 },
  { id: '5OZPlXn-yvU', project: 'safari-voyage', width: 3840, height: 2160 },
  { id: 'Nw4twh3il64', project: 'safari-voyage', width: 3840, height: 2160 },
  { id: 'qndYym-S0Rw', project: 'safari-voyage', width: 3840, height: 2160 },
  { id: 'jj3JE7hcP3g', project: 'castrol-advertisement', width: 2160, height: 3840 },
  { id: 'QOXhSZmspuk', project: 'nociceptol-campaign', width: 2160, height: 3840 },
  { id: 'aGReYzrczCg', project: 'nociceptol-campaign', width: 2160, height: 3840 },
  { id: 'pDcT6sx91CQ', project: 'nociceptol-campaign', width: 2160, height: 3840 },
  { id: 's2Sn18UhBQ0', project: 'nociceptol-campaign', width: 2160, height: 3840 },
  { id: '2l9wgTI3_5A', project: 'nociceptol-campaign', width: 2160, height: 3840 },
  { id: 'cpCG6vJDfHE', project: 'nociceptol-campaign', width: 2160, height: 3840 },
  { id: 'fV05-xnz9Eg', project: 'nociceptol-campaign', width: 2160, height: 3840 },
  { id: 'z_OxJMDizPI', project: 'avene-event', held: true },
  { id: 'e-8sHbV1NvQ', project: 'derma-padella', width: 1080, height: 1920 },
  { id: 'xVqNhGk-dlc', project: 'derma-padella', width: 2160, height: 3840 },
  { id: 'r6IVYfCW1JU', project: 'bouchee-fine', held: true },
  { id: 'pOCcJrbXSv0', project: 'avene-reels', held: true },
  { id: 'hApqioXJB0M', project: 'avene-reels', held: true },
]

/** The ten Please.tn records, in the order Omar asked for. */
const REQUESTED_ORDER = [
  'please-padel-reels',
  'please-frigotechnique',
  'please-movenpick-spa',
  'please-safari-voyage',
  'please-castrol',
  'please-nociceptol',
  'please-avene-event',
  'please-derma-padella',
  'please-bouchee-fine',
  'please-avene-reels',
]

const allRecords: Project[] = [...projects, ...intake]
const pendingOf = (p: Project): PendingMedia[] => p.internal?.pending ?? []
const pleaseProjects = allRecords.filter((p) => p.id.startsWith('please-'))

describe('the Please.tn collection', () => {
  it('records all ten projects', () => {
    for (const id of REQUESTED_ORDER) {
      expect(allRecords.some((p) => p.id === id), id).toBe(true)
    }
  })

  it('credits Please.tn as the production on every one', () => {
    for (const project of pleaseProjects) {
      if (project.id === 'please-padel-reels-pending') continue
      expect(project.credits?.production, project.id).toBe('Please.tn')
    }
  })

  it('never names Please.tn as the client', () => {
    for (const project of pleaseProjects) {
      expect(project.credits?.client, project.id).not.toBe('Please.tn')
    }
  })

  it('makes Omar a contributor, never the creator', () => {
    for (const project of pleaseProjects) {
      if (project.id === 'please-padel-reels-pending') continue
      expect(authorshipOf(project), project.id).toBe('contributor')
    }
  })

  it('does not claim Please.tn published what it produced', () => {
    for (const project of pleaseProjects) {
      expect(project.credits?.productionPublished, project.id).toBeUndefined()
    }
  })

  it('dates the collection 2026', () => {
    for (const project of pleaseProjects) {
      if (project.id === 'please-padel-reels-pending') continue
      expect(project.year, project.id).toBe(2026)
    }
  })
})

describe('every supplied video is accounted for', () => {
  const publishedIds = publishedProjects.flatMap((p) =>
    (p.videos ?? []).filter((v) => v.provider === 'youtube').map((v) => v.source),
  )
  const heldIds = allRecords.flatMap((p) => pendingOf(p).map((m) => m.source))

  it('represents each of the 24 ids exactly once', () => {
    const all = [...publishedIds, ...heldIds]
    for (const { id } of SUPPLIED) {
      expect(all.filter((x) => x === id).length, id).toBe(1)
    }
  })

  it('publishes exactly the ids that were playable', () => {
    for (const entry of SUPPLIED) {
      const where = entry.held ? heldIds : publishedIds
      expect(where.includes(entry.id), entry.id).toBe(true)
    }
  })

  it('keeps a watch URL and a reason on every held video', () => {
    for (const project of allRecords) {
      for (const media of pendingOf(project)) {
        expect(media.watchUrl).toMatch(/^https:\/\/www\.youtube\.com\/watch\?v=/)
        expect(media.watchUrl).toContain(media.source)
        expect(media.reason.length).toBeGreaterThan(10)
        expect(media.originalTitle.length).toBeGreaterThan(0)
      }
    }
  })

  it('keeps held media out of every public record', () => {
    for (const project of publishedProjects) {
      expect(project.internal, project.slug).toBeUndefined()
    }
  })
})

describe('real aspect ratios', () => {
  it('derives the supported aspect from real dimensions', () => {
    expect(aspectFor(3840, 2160)).toBe('16:9')
    expect(aspectFor(2160, 3840)).toBe('9:16')
    expect(aspectFor(1080, 1920)).toBe('9:16')
    expect(aspectFor(1080, 1350)).toBe('4:5')
    expect(aspectFor(1000, 1000)).toBe('1:1')
    expect(orientationOf(2160, 3840)).toBe('portrait')
    expect(orientationOf(3840, 2160)).toBe('landscape')
  })

  it('stores the dimensions that were actually measured', () => {
    for (const entry of SUPPLIED) {
      if (entry.held) continue
      const project = findProject(entry.project)
      const video = (project?.videos ?? []).find((v) => v.source === entry.id)
      expect(video, entry.id).toBeDefined()
      expect(video?.dimensions, entry.id).toEqual({ width: entry.width, height: entry.height })
    }
  })

  it('never lets a stated aspect contradict the source', () => {
    for (const project of publishedProjects) {
      for (const video of project.videos ?? []) {
        if (!video.dimensions) continue
        expect(video.aspect, `${project.slug}/${video.id}`).toBe(
          aspectFor(video.dimensions.width, video.dimensions.height),
        )
      }
    }
  })

  it('gives every video a poster of its own shape', () => {
    for (const project of publishedProjects) {
      for (const video of project.videos ?? []) {
        if (!video.dimensions) continue
        expect(aspectFor(video.poster.width, video.poster.height), `${project.slug}/${video.id}`).toBe(
          aspectFor(video.dimensions.width, video.dimensions.height),
        )
      }
    }
  })

  it('keeps Safari Voyage horizontal and the rest of the batch vertical', () => {
    const safari = findProject('safari-voyage')
    expect(safari?.primaryCategory).toBe('16-9')
    for (const video of safari?.videos ?? []) expect(video.aspect).toBe('16:9')

    for (const slug of ['padel-reels', 'frigotechnique', 'castrol-advertisement', 'nociceptol-campaign', 'derma-padella']) {
      const project = findProject(slug)
      expect(project?.primaryCategory, slug).toBe('9-16')
      for (const video of project?.videos ?? []) expect(video.aspect, slug).toBe('9:16')
    }
  })
})

describe('running order', () => {
  it('sorts the published Please.tn work the way Omar asked', () => {
    const wanted = REQUESTED_ORDER.filter((id) => publishedProjects.some((p) => p.id === id))
    const actual = publishedProjects.filter((p) => p.id.startsWith('please-')).map((p) => p.id)
    expect(actual).toEqual(wanted)
  })

  it('puts the whole Please.tn collection ahead of the older work', () => {
    const ids = publishedProjects.map((p) => p.id)
    const isNew = ids.map((id) => id.startsWith('please-'))
    const lastNew = isNew.lastIndexOf(true)
    const firstOld = isNew.indexOf(false)
    expect(lastNew).toBeLessThan(firstOld)
  })

  it('leads the homepage with the requested projects, in order', () => {
    expect(featuredOrder.slice(0, 4)).toEqual([
      'please-padel-reels',
      'please-frigotechnique',
      'please-safari-voyage',
      'please-castrol',
    ])
  })

  it('keeps the older featured entries after them', () => {
    for (const id of ['freesh-hadra-podcast', 'photo-drift', 'photo-selected-stills']) {
      expect(featuredOrder).toContain(id)
    }
  })

  it('keeps Omar’s two preferred padel pieces first', () => {
    // #1 is published; #2 is held, so #3 follows it and #2 reclaims its place
    // by the id reserved for it.
    const padel = findProject('padel-reels')
    expect(padel?.videos?.map((v) => v.source)).toEqual(['QmG8kZtoUCU', '4REKKbiGPt8'])
    const held = intake.find((p) => p.id === 'please-padel-reels-pending')
    expect(pendingOf(held as Project).map((m) => m.intendedId)).toEqual(['02', '04'])
  })
})

describe('published titles', () => {
  const exact: Record<string, string> = {
    QmG8kZtoUCU: 'oceana padel cup (ferdaous bahri)',
    '4REKKbiGPt8': 'padel MCM X SOCITY',
    'YU-aX1N3Aoo': 'Frigotechnique Beja',
    rcMu1jR39Zs: 'SAFARI VOYAGE  PUB',
    '5OZPlXn-yvU': 'SAFARI VOYAGE PUB 2',
    Nw4twh3il64: 'SAFARI VOYAGE PUB 3',
    'qndYym-S0Rw': 'SAFARI VOYAGE PUB 4',
    jj3JE7hcP3g: 'CASTROLE PUB',
    QOXhSZmspuk: 'NOCICEPTOL PUB',
    aGReYzrczCg: 'NOCICEPTOL pub 2',
    pDcT6sx91CQ: 'NOCICEPTOL pub 3',
    s2Sn18UhBQ0: 'NOCICEPTOL pub 4',
    '2l9wgTI3_5A': 'nociceptol pub 5',
    cpCG6vJDfHE: 'NOCICEPTOL PUB 6',
    'fV05-xnz9Eg': 'NOCICEPTOL PUB 7',
    'e-8sHbV1NvQ': 'DERMA PAELLA PUB 1',
    'xVqNhGk-dlc': 'DERMA PAELLA PUB 2',
  }

  it('preserves every upload’s own spelling and capitalisation', () => {
    for (const project of publishedProjects) {
      for (const video of project.videos ?? []) {
        const want = exact[video.source]
        if (!want) continue
        expect(video.originalTitle?.text, video.source).toBe(want)
      }
    }
  })

  it('keeps the brand spelling on the project and the upload spelling on the video', () => {
    const castrol = findProject('castrol-advertisement')
    expect(castrol?.title.en).toBe('Castrol')
    expect(castrol?.credits?.client).toBe('Castrol')
    expect(castrol?.videos?.[0]?.originalTitle?.text).toBe('CASTROLE PUB')

    const derma = findProject('derma-padella')
    expect(derma?.title.en).toBe('Derma Padella')
    expect(derma?.videos?.map((v) => v.originalTitle?.text)).toEqual([
      'DERMA PAELLA PUB 1',
      'DERMA PAELLA PUB 2',
    ])
  })

  it('never calls an advertisement an episode', () => {
    for (const project of pleaseProjects) {
      expect(project.mediaGrouping, project.id).not.toBe('episodes')
    }
    expect(findProject('padel-reels')?.mediaGrouping).toBe('reels')
    expect(findProject('safari-voyage')?.mediaGrouping).toBe('films')
    expect(findProject('nociceptol-campaign')?.mediaGrouping).toBe('videos')
  })
})

describe('attribution', () => {
  it('names the production and the brand without confusing them', () => {
    const safari = findProject('safari-voyage') as Project
    expect(attributionLine(safari, 'en')).toBe(
      'Four films produced by Please.tn for Safari Voyage. Omar Bougamha contributed camera and lighting.',
    )
    expect(attributionLine(safari, 'fr')).toBe(
      'Quatre films produits par Please.tn pour Safari Voyage. Omar Bougamha a assuré le cadrage et la lumière.',
    )
  })

  it('says only "produced by" where nobody published on Omar’s behalf', () => {
    const padel = findProject('padel-reels') as Project
    expect(attributionLine(padel, 'en')).toBe(
      'Two reels produced by Please.tn. Omar Bougamha contributed camera.',
    )
  })

  it('still says "produced and published by" for a channel’s own work', () => {
    const court = findProject('tunisian-court-stories') as Project
    expect(attributionLine(court, 'en')).toBe(
      'Two episodes produced and published by Freesh. Omar Bougamha contributed camera and lighting.',
    )
  })

  it('claims only the cut on Frigotechnique, never the grade', () => {
    const frigo = findProject('frigotechnique') as Project
    const roles = frigo.credits?.roles?.map((r) => r.label.en)
    expect(roles).toEqual(['Camera', 'Video editing'])
    expect(roles?.join(' ')).not.toMatch(/grading/i)
  })

  it('does not turn a microphone into a sound-recordist credit', () => {
    for (const slug of ['castrol-advertisement']) {
      const project = findProject(slug) as Project
      expect(project.credits?.audio).toBeTruthy()
      const roles = project.credits?.roles?.map((r) => r.label.en).join(' ') ?? ''
      expect(roles).not.toMatch(/sound|audio/i)
    }
  })
})

describe('structured data', () => {
  it('makes Please.tn the producer and Omar a contributor', () => {
    const safari = findProject('safari-voyage') as Project
    const credits = structuredCredits(safari, 'en') as Record<string, { name?: string; jobTitle?: string }>
    expect(credits.creator).toBeUndefined()
    expect(credits.producer?.name).toBe('Please.tn')
    expect(credits.contributor?.name).toBe('Omar Bougamha')
    expect(credits.contributor?.jobTitle).toBe('Camera, Lighting')
    expect(credits.sponsor?.name).toBe('Safari Voyage')
  })

  it('does not claim Please.tn published the work', () => {
    for (const slug of ['padel-reels', 'safari-voyage', 'castrol-advertisement']) {
      const credits = structuredCredits(findProject(slug) as Project, 'en')
      expect(credits.publisher, slug).toBeUndefined()
    }
  })
})

describe('the repository holds posters, not videos', () => {
  const walk = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const full = join(dir, entry.name)
      if (entry.isDirectory()) return entry.name === 'node_modules' ? [] : walk(full)
      return [full]
    })

  it('committed no full videos with the Please.tn posters', () => {
    const files = walk(join(process.cwd(), 'media', 'video', 'please'))
    for (const file of files) {
      expect(file, file).toMatch(/\.jpg$/)
      // A poster frame; anything near a video's size does not belong here.
      expect(statSync(file).size, file).toBeLessThan(1_500_000)
    }
  })

  it('keeps every Please.tn video on YouTube rather than in git', () => {
    for (const project of publishedProjects) {
      if (!project.id.startsWith('please-')) continue
      for (const video of project.videos ?? []) {
        expect(video.provider, video.id).toBe('youtube')
        expect(video.watchUrl, video.id).toMatch(/^https:\/\/www\.youtube\.com\/watch\?v=/)
        expect(video.preview, video.id).toBeUndefined()
      }
    }
  })

  it('generated a real derivative set for every poster it uses', () => {
    const manifest = readFileSync(join(process.cwd(), 'content', 'media-manifest.ts'), 'utf8')
    for (const project of publishedProjects) {
      if (!project.id.startsWith('please-')) continue
      for (const video of project.videos ?? []) {
        expect(video.poster.base, video.id).toMatch(/^\/m\/please\//)
        expect(manifest).toContain(video.poster.base.replace('/m/', ''))
        expect(video.poster.widths.length, video.id).toBeGreaterThan(1)
      }
    }
  })
})

describe('metadata rows', () => {
  it('never records an empty value where a fact is unknown', () => {
    for (const project of allRecords) {
      const credits = project.credits
      if (!credits) continue
      for (const [key, value] of Object.entries(credits)) {
        if (value === undefined) continue
        if (Array.isArray(value)) {
          expect(value.length, `${project.id}.${key}`).toBeGreaterThan(0)
          for (const item of value) {
            if (typeof item === 'string') expect(item.trim(), `${project.id}.${key}`).not.toBe('')
          }
        } else if (typeof value === 'string') {
          expect(value.trim(), `${project.id}.${key}`).not.toBe('')
        }
      }
    }
  })

  it('records the gimbal as equipment rather than as an invented role', () => {
    const movenpick = intake.find((p) => p.id === 'please-movenpick-spa') as Project
    expect(movenpick.credits?.stabilisation).toEqual(['DJI RS 3 Pro'])
  })
})
