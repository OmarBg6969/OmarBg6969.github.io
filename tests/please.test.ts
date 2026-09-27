import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

import { aspectFor, orientationOf } from '../content/aspect.ts'
import { attributionLine, authorshipOf, structuredCredits } from '../content/attribution.ts'
import { intake } from '../content/intake.ts'
import {
  coverImage,
  featuredOrder,
  featuredProjects,
  findProject,
  projects,
  projectsInCategory,
  publishedProjects,
} from '../content/projects/index.ts'
import type { PendingMedia, Project } from '../content/types.ts'

/**
 * Every video Omar supplied for the Please.tn stage, in his order, with the
 * dimensions read off each finished upload.
 *
 * `blocked` marks the two whose YouTube uploads are unplayable worldwide over
 * their soundtracks. Those ids are kept privately and the work is published
 * from Vimeo instead — the supplied id must still be accounted for, and must
 * never appear in a public record.
 */
const SUPPLIED: {
  id: string
  project: string
  width: number
  height: number
  blocked?: { vimeo: string }
}[] = [
  { id: 'QmG8kZtoUCU', project: 'padel-reels', width: 2160, height: 3840 },
  { id: 'oqMw-M8Wwks', project: 'padel-reels', width: 2160, height: 3840 },
  { id: '4REKKbiGPt8', project: 'padel-reels', width: 1080, height: 1920 },
  { id: 'z7YrggFSqSQ', project: 'padel-reels', width: 2160, height: 3840 },
  { id: 'YU-aX1N3Aoo', project: 'frigotechnique', width: 2160, height: 3840 },
  { id: 'gz6PZEuVvRY', project: 'movenpick-spa', width: 3840, height: 2160 },
  { id: 'rcMu1jR39Zs', project: 'safari-voyage', width: 3840, height: 2160 },
  { id: '5OZPlXn-yvU', project: 'safari-voyage', width: 3840, height: 2160 },
  { id: 'Nw4twh3il64', project: 'safari-voyage', width: 3840, height: 2160 },
  { id: 'qndYym-S0Rw', project: 'safari-voyage', width: 3840, height: 2160 },
  {
    id: 'jj3JE7hcP3g',
    project: 'castrol-advertisement',
    width: 1080,
    height: 1920,
    blocked: { vimeo: '1230502617' },
  },
  { id: 'QOXhSZmspuk', project: 'nociceptol-campaign', width: 2160, height: 3840 },
  { id: 'aGReYzrczCg', project: 'nociceptol-campaign', width: 2160, height: 3840 },
  { id: 'pDcT6sx91CQ', project: 'nociceptol-campaign', width: 2160, height: 3840 },
  { id: 's2Sn18UhBQ0', project: 'nociceptol-campaign', width: 2160, height: 3840 },
  { id: '2l9wgTI3_5A', project: 'nociceptol-campaign', width: 2160, height: 3840 },
  { id: 'cpCG6vJDfHE', project: 'nociceptol-campaign', width: 2160, height: 3840 },
  { id: 'fV05-xnz9Eg', project: 'nociceptol-campaign', width: 2160, height: 3840 },
  { id: 'z_OxJMDizPI', project: 'avene-event', width: 3840, height: 2160 },
  { id: 'e-8sHbV1NvQ', project: 'derma-padella', width: 1080, height: 1920 },
  { id: 'xVqNhGk-dlc', project: 'derma-padella', width: 2160, height: 3840 },
  {
    id: 'r6IVYfCW1JU',
    project: 'bouchee-fine',
    width: 1080,
    height: 1920,
    blocked: { vimeo: '1230502704' },
  },
  { id: 'pOCcJrbXSv0', project: 'avene-reels', width: 2160, height: 3840 },
  { id: 'hApqioXJB0M', project: 'avene-reels', width: 2160, height: 3840 },
]

/** The ten Please.tn projects, in the order Omar asked for. */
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
/** The ten real projects, not the provenance stubs that hold a blocked id. */
const pleaseProjects = allRecords.filter((p) => REQUESTED_ORDER.includes(p.id))

describe('the Please.tn collection', () => {
  it('publishes all ten projects', () => {
    for (const id of REQUESTED_ORDER) {
      expect(publishedProjects.find((p) => p.id === id), id).toBeDefined()
    }
  })

  it('credits Please.tn as the production on every one', () => {
    for (const project of pleaseProjects) {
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
      expect(project.year, project.id).toBe(2026)
    }
  })
})

describe('every supplied video is accounted for', () => {
  const publicVideos = publishedProjects.flatMap((p) => p.videos ?? [])
  const publicSources = publicVideos.map((v) => v.source)
  const heldIds = allRecords.flatMap((p) => pendingOf(p).map((m) => m.source))

  it('accounts for each of the 24 supplied ids exactly once', () => {
    const all = [...publicSources, ...heldIds]
    for (const { id } of SUPPLIED) {
      expect(all.filter((x) => x === id).length, id).toBe(1)
    }
  })

  it('counts 24 supplied ids — Vimeo replaces a source, it does not add a video', () => {
    expect(SUPPLIED).toHaveLength(24)
    expect(new Set(SUPPLIED.map((s) => s.id)).size).toBe(24)
    expect(publicVideos.filter((v) => v.provider === 'vimeo')).toHaveLength(2)
    for (const entry of SUPPLIED.filter((s) => s.blocked)) {
      expect(findProject(entry.project)?.videos, entry.project).toHaveLength(1)
    }
  })

  it('publishes a blocked video from Vimeo and keeps its YouTube id private', () => {
    for (const entry of SUPPLIED) {
      if (!entry.blocked) continue
      expect(publicSources, entry.id).not.toContain(entry.id)
      expect(heldIds, entry.id).toContain(entry.id)
      const video = findProject(entry.project)?.videos?.[0]
      expect(video?.provider, entry.project).toBe('vimeo')
      expect(video?.source, entry.project).toBe(entry.blocked.vimeo)
    }
  })

  it('never links a visitor to a blocked page', () => {
    const blocked = SUPPLIED.filter((s) => s.blocked).map((s) => s.id)
    for (const project of publishedProjects) {
      for (const video of project.videos ?? []) {
        for (const id of blocked) {
          expect(video.watchUrl ?? '', `${project.slug}/${video.id}`).not.toContain(id)
        }
      }
    }
  })

  it('publishes every id that was not blocked', () => {
    for (const entry of SUPPLIED) {
      if (entry.blocked) continue
      expect(publicSources, entry.id).toContain(entry.id)
    }
  })

  it('keeps a watch URL and a reason on every privately held video', () => {
    for (const project of allRecords) {
      for (const media of pendingOf(project)) {
        expect(media.watchUrl).toMatch(/^https:\/\/www\.youtube\.com\/watch\?v=/)
        expect(media.watchUrl).toContain(media.source)
        expect(media.reason.length).toBeGreaterThan(10)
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
      const wanted = entry.blocked ? entry.blocked.vimeo : entry.id
      const video = (findProject(entry.project)?.videos ?? []).find((v) => v.source === wanted)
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
        expect(
          aspectFor(video.poster.width, video.poster.height),
          `${project.slug}/${video.id}`,
        ).toBe(aspectFor(video.dimensions.width, video.dimensions.height))
      }
    }
  })

  it('does not read orientation off the URL shape', () => {
    // Supplied as youtu.be links, yet landscape; supplied as /shorts/ links,
    // yet portrait. Either assumption would have placed these wrongly.
    expect(findProject('movenpick-spa')?.videos?.[0]?.aspect).toBe('16:9')
    expect(findProject('avene-event')?.videos?.[0]?.aspect).toBe('16:9')
    expect(findProject('padel-reels')?.videos?.[1]?.aspect).toBe('9:16')
    expect(findProject('avene-reels')?.videos?.[0]?.aspect).toBe('9:16')
  })

  it('files each project in the category its media actually is', () => {
    const landscape = ['safari-voyage', 'movenpick-spa', 'avene-event']
    const portrait = [
      'padel-reels', 'frigotechnique', 'castrol-advertisement',
      'nociceptol-campaign', 'derma-padella', 'bouchee-fine', 'avene-reels',
    ]
    for (const slug of landscape) {
      expect(findProject(slug)?.primaryCategory, slug).toBe('16-9')
      for (const v of findProject(slug)?.videos ?? []) expect(v.aspect, slug).toBe('16:9')
    }
    for (const slug of portrait) {
      expect(findProject(slug)?.primaryCategory, slug).toBe('9-16')
      for (const v of findProject(slug)?.videos ?? []) expect(v.aspect, slug).toBe('9:16')
    }
  })
})

describe('running order', () => {
  it('sorts the Please.tn work the way Omar asked', () => {
    const actual = publishedProjects.filter((p) => REQUESTED_ORDER.includes(p.id)).map((p) => p.id)
    expect(actual).toEqual(REQUESTED_ORDER)
  })

  it('puts all of the new work ahead of the older work', () => {
    // "New" is the Please.tn collection plus the photography imported with it.
    // Padel Photography sits inside that run by design, so the Please.tn ids
    // are no longer contiguous — what must hold is that nothing older gets in.
    const NEW = [...REQUESTED_ORDER, 'photo-padel-shoot', 'photo-selected-events']
    const isNew = publishedProjects.map((p) => NEW.includes(p.id))
    expect(isNew.lastIndexOf(true)).toBeLessThan(isNew.indexOf(false))
  })

  it('leads the homepage with the six requested projects, in order', () => {
    // Padel Photography sits third, among the films rather than after them.
    expect(featuredOrder).toEqual([
      'please-padel-reels',
      'please-frigotechnique',
      'photo-padel-shoot',
      'please-movenpick-spa',
      'please-safari-voyage',
      'please-castrol',
    ])
  })

  it('opens the global index in the same editorial order', () => {
    expect(publishedProjects.slice(0, 6).map((p) => p.slug)).toEqual([
      'padel-reels',
      'frigotechnique',
      'padel-photography',
      'movenpick-spa',
      'safari-voyage',
      'castrol-advertisement',
    ])
  })

  it('keeps the padel photography out of the video categories', () => {
    for (const category of ['16-9', '9-16'] as const) {
      expect(
        projectsInCategory(category).some((p) => p.slug === 'padel-photography'),
        category,
      ).toBe(false)
    }
    // And first within its own.
    expect(projectsInCategory('photography')[0]?.slug).toBe('padel-photography')
  })

  it('does not fold the padel photography into the padel reels', () => {
    const photos = findProject('padel-photography') as Project
    const reels = findProject('padel-reels') as Project
    expect(photos.id).not.toBe(reels.id)
    expect(photos.gallery).toHaveLength(19)
    expect(reels.videos).toHaveLength(4)
    expect(photos.videos).toBeUndefined()
    expect(reels.gallery).toBeUndefined()
  })

  it('features nothing whose player would be dead', () => {
    for (const project of featuredProjects) {
      expect(project.status, project.id).toBe('published')
      expect((project.videos?.length ?? 0) + (project.gallery?.length ?? 0)).toBeGreaterThan(0)
    }
  })

  it('keeps the homepage to six entries', () => {
    // An overview, not the index.
    expect(featuredOrder).toHaveLength(6)
    expect(featuredProjects).toHaveLength(6)
  })

  it('does not unpublish the projects it stopped featuring', () => {
    for (const slug of [
      'drift', 'ram-fighting', 'tunisian-court-stories', 'freesh-vertical', 'hadra-podcast',
    ]) {
      expect(findProject(slug), slug).toBeDefined()
    }
  })

  it('keeps Omar’s four padel reels in the order he gave them', () => {
    expect(findProject('padel-reels')?.videos?.map((v) => v.source)).toEqual([
      'QmG8kZtoUCU', 'oqMw-M8Wwks', '4REKKbiGPt8', 'z7YrggFSqSQ',
    ])
  })
})

describe('published titles', () => {
  const exact: Record<string, string> = {
    QmG8kZtoUCU: 'oceana padel cup (ferdaous bahri)',
    'oqMw-M8Wwks': 'padel AMIRA HANDOUS',
    '4REKKbiGPt8': 'padel MCM X SOCITY',
    z7YrggFSqSQ: 'padel MCM x ITF training',
    'YU-aX1N3Aoo': 'Frigotechnique Beja',
    gz6PZEuVvRY: 'Movenpick SPA PUB',
    rcMu1jR39Zs: 'SAFARI VOYAGE  PUB',
    '5OZPlXn-yvU': 'SAFARI VOYAGE PUB 2',
    Nw4twh3il64: 'SAFARI VOYAGE PUB 3',
    'qndYym-S0Rw': 'SAFARI VOYAGE PUB 4',
    QOXhSZmspuk: 'NOCICEPTOL PUB',
    aGReYzrczCg: 'NOCICEPTOL pub 2',
    pDcT6sx91CQ: 'NOCICEPTOL pub 3',
    s2Sn18UhBQ0: 'NOCICEPTOL pub 4',
    '2l9wgTI3_5A': 'nociceptol pub 5',
    cpCG6vJDfHE: 'NOCICEPTOL PUB 6',
    'fV05-xnz9Eg': 'NOCICEPTOL PUB 7',
    z_OxJMDizPI: 'Avène event',
    'e-8sHbV1NvQ': 'DERMA PAELLA PUB 1',
    'xVqNhGk-dlc': 'DERMA PAELLA PUB 2',
    pOCcJrbXSv0: 'Avène x Raja jomni',
    hApqioXJB0M: 'Avène x Heni Chaker',
    // The Vimeo re-uploads carry working filenames; the site shows the title
    // each piece was actually published under.
    '1230502617': 'CASTROLE PUB',
    '1230502704': 'BOUCHEE FINE',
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

  it('shows every supplied clip’s real title, not a generated one', () => {
    for (const slug of ['padel-reels', 'safari-voyage', 'nociceptol-campaign', 'avene-reels']) {
      for (const video of findProject(slug)?.videos ?? []) {
        expect(video.originalTitle?.text, `${slug}/${video.id}`).toBeTruthy()
        expect(video.originalTitle?.text, `${slug}/${video.id}`).not.toMatch(/^Video \d+$/)
      }
    }
  })

  it('keeps the brand spelling on the project and the upload spelling on the video', () => {
    const castrol = findProject('castrol-advertisement')
    expect(castrol?.title.en).toBe('Castrol')
    expect(castrol?.credits?.client).toBe('Castrol')
    expect(castrol?.videos?.[0]?.originalTitle?.text).toBe('CASTROLE PUB')
    // One Castrol project, not a Castrol and a Castrole.
    expect(projects.filter((p) => /castrol/i.test(p.slug))).toHaveLength(1)
  })

  it('never calls an advertisement an episode', () => {
    for (const project of pleaseProjects) {
      expect(project.mediaGrouping, project.id).not.toBe('episodes')
    }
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
      'Four reels produced by Please.tn. Omar Bougamha contributed camera.',
    )
  })

  it('still says "produced and published by" for a channel’s own work', () => {
    const court = findProject('tunisian-court-stories') as Project
    expect(attributionLine(court, 'en')).toBe(
      'Two episodes produced and published by Freesh. Omar Bougamha contributed camera and lighting.',
    )
  })

  it('claims only the cut on Frigotechnique, never the grade', () => {
    const roles = findProject('frigotechnique')?.credits?.roles?.map((r) => r.label.en)
    expect(roles).toEqual(['Camera', 'Video editing'])
    expect(roles?.join(' ')).not.toMatch(/grading/i)
  })

  it('does not turn a microphone into a sound-recordist credit', () => {
    for (const slug of ['castrol-advertisement', 'avene-reels']) {
      const project = findProject(slug) as Project
      expect(project.credits?.audio, slug).toBeTruthy()
      const roles = project.credits?.roles?.map((r) => r.label.en).join(' ') ?? ''
      expect(roles, slug).not.toMatch(/sound|audio/i)
    }
  })

  it('records the gimbal as equipment rather than as an invented role', () => {
    expect(findProject('movenpick-spa')?.credits?.stabilisation).toEqual(['DJI RS 3 Pro'])
  })
})

describe('structured data', () => {
  it('makes Please.tn the producer and Omar a contributor', () => {
    const safari = findProject('safari-voyage') as Project
    const credits = structuredCredits(safari, 'en') as Record<
      string,
      { name?: string; jobTitle?: string }
    >
    expect(credits.creator).toBeUndefined()
    expect(credits.producer?.name).toBe('Please.tn')
    expect(credits.contributor?.name).toBe('Omar Bougamha')
    expect(credits.contributor?.jobTitle).toBe('Camera, Lighting')
    expect(credits.sponsor?.name).toBe('Safari Voyage')
  })

  it('does not claim Please.tn published the work', () => {
    for (const slug of ['padel-reels', 'safari-voyage', 'castrol-advertisement']) {
      expect(structuredCredits(findProject(slug) as Project, 'en').publisher, slug).toBeUndefined()
    }
  })
})

describe('retired work leaves the public site without being deleted', () => {
  const RETIRED = ['arbi-bougamha-vertical', 'thabet-academy-vertical', 'selected-stills']

  it('keeps every record and its media', () => {
    for (const slug of RETIRED) {
      const record = projects.find((p) => p.slug === slug)
      expect(record, slug).toBeDefined()
      expect(record?.status, slug).toBe('archived')
      expect((record?.videos?.length ?? 0) + (record?.gallery?.length ?? 0), slug).toBeGreaterThan(0)
    }
  })

  it('removes them from every public listing', () => {
    for (const slug of RETIRED) {
      expect(findProject(slug), slug).toBeUndefined()
      expect(publishedProjects.some((p) => p.slug === slug), slug).toBe(false)
      for (const category of ['16-9', '9-16', 'photography'] as const) {
        expect(projectsInCategory(category).some((p) => p.slug === slug), slug).toBe(false)
      }
    }
  })

  it('leaves no dead reference in the homepage order', () => {
    for (const id of featuredOrder) {
      expect(publishedProjects.some((p) => p.id === id), id).toBe(true)
    }
  })

  it('keeps Drift and the photography category', () => {
    expect(findProject('drift')).toBeDefined()
    expect(projectsInCategory('photography').length).toBeGreaterThan(0)
  })
})

describe('the Freesh reel order Omar asked for', () => {
  const freesh = () => findProject('freesh-vertical') as Project

  it('opens on the reel about outdated laws', () => {
    expect(freesh().videos?.[0]?.originalTitle?.text).toBe('قوانين قديمة يلزم تتنقح؟')
  })

  it('uses that reel as the project cover', () => {
    expect(coverImage(freesh())).toBe(freesh().videos?.[0]?.poster)
  })

  it('keeps the other three in their existing relative order', () => {
    expect(freesh().videos?.map((v) => v.id)).toEqual(['reel-02', 'reel-08', 'reel-01', 'reel-03'])
  })

  it('still holds all four, with their Arabic titles', () => {
    const videos = freesh().videos ?? []
    expect(videos).toHaveLength(4)
    for (const video of videos) {
      expect(video.originalTitle?.text, video.id).toBeTruthy()
      expect(video.originalTitle?.text, video.id).toMatch(/[؀-ۿ]/)
    }
  })

  it('leaves the project’s identity and credits alone', () => {
    expect(freesh().credits?.production).toBe('Freesh')
    expect(freesh().credits?.productionPublished).toBe(true)
    expect(freesh().title.en).toBe('Freesh — Vertical Films')
  })
})

describe('the repository holds posters, not videos', () => {
  const walk = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const full = join(dir, entry.name)
      return entry.isDirectory() ? walk(full) : [full]
    })

  it('committed no full videos with the Please.tn posters', () => {
    for (const file of walk(join(process.cwd(), 'media', 'video', 'please'))) {
      expect(file, file).toMatch(/\.jpg$/)
      expect(statSync(file).size, file).toBeLessThan(1_500_000)
    }
  })

  it('keeps every Please.tn video on its platform rather than in git', () => {
    for (const project of publishedProjects) {
      if (!REQUESTED_ORDER.includes(project.id)) continue
      for (const video of project.videos ?? []) {
        expect(['youtube', 'vimeo'], video.id).toContain(video.provider)
        expect(video.watchUrl, video.id).toMatch(/^https:\/\/(www\.youtube\.com|vimeo\.com)\//)
      }
    }
  })

  it('builds a real derivative set for every poster it uses', () => {
    const manifest = readFileSync(join(process.cwd(), 'content', 'media-manifest.ts'), 'utf8')
    for (const project of publishedProjects) {
      if (!REQUESTED_ORDER.includes(project.id)) continue
      for (const video of project.videos ?? []) {
        expect(video.poster.base, video.id).toMatch(/^\/m\/please\//)
        expect(manifest).toContain(video.poster.base.replace('/m/', ''))
        expect(Math.max(...video.poster.widths), video.id).toBeGreaterThanOrEqual(720)
      }
    }
  })
})

describe('metadata rows', () => {
  it('never records an empty value where a fact is unknown', () => {
    for (const project of allRecords) {
      for (const [key, value] of Object.entries(project.credits ?? {})) {
        if (value === undefined || typeof value === 'boolean') continue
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
})
