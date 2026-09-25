/**
 * Who made the work, and what Omar did on it.
 *
 * Most of this portfolio is other people's productions that Omar shot, lit or
 * cut. A portfolio that prints a title over a play button and says nothing else
 * quietly implies ownership of all of it, so the credit line and the structured
 * data are both derived here, from the recorded facts, rather than written by
 * hand per project where they could drift.
 */
import { dict } from './i18n/index.ts'
import type { Authorship, Locale, MediaGrouping, Project } from './types.ts'

/**
 * Omar owns a project only when nobody else is credited with it. Stated
 * authorship wins; otherwise a credited production or client makes him a
 * contributor, which is the safer of the two mistakes.
 */
export function authorshipOf(project: Project): Authorship {
  if (project.authorship) return project.authorship
  return project.credits?.production || project.credits?.client ? 'contributor' : 'creator'
}

/** The organisation that published or commissioned the work, if there is one. */
export function producerOf(project: Project): { name: string; kind: 'production' | 'client' } | undefined {
  if (project.credits?.production) return { name: project.credits.production, kind: 'production' }
  if (project.credits?.client) return { name: project.credits.client, kind: 'client' }
  return undefined
}

/** How many pieces the credit line is talking about. */
function mediaCount(project: Project): number {
  if (project.contentKind === 'photography') return project.gallery?.length ?? 0
  return project.videos?.length ?? 0
}

/** Falls back to a neutral noun so a project without a stated grouping still reads. */
function groupingOf(project: Project): MediaGrouping {
  return project.mediaGrouping ?? (project.primaryCategory === '9-16' ? 'reels' : 'videos')
}

/**
 * The line above the title: `FREESH · CAMERA + LIGHTING`.
 *
 * The production comes first because that is the honest reading order — whose
 * work this is, then what Omar did on it.
 */
export function eyebrow(project: Project, locale: Locale): string | undefined {
  const producer = producerOf(project)
  const roles = project.credits?.roles?.map((r) => r.label[locale]) ?? []
  const parts = [producer?.name, roles.length > 0 ? roles.join(' + ') : undefined].filter(Boolean)
  return parts.length > 0 ? parts.join(' · ') : undefined
}

/**
 * The factual sentence under the title.
 *
 * Only ever states what the data records: who produced or commissioned it, how
 * many pieces it contains, and Omar's verified roles. Nothing about what a
 * series "represents".
 */
export function attributionLine(project: Project, locale: Locale): string | undefined {
  const t = dict(locale).project.attribution
  const producer = producerOf(project)
  const roles = project.credits?.roles?.map((r) => r.phrase[locale]) ?? []
  const count = mediaCount(project)

  if (authorshipOf(project) === 'creator') {
    return roles.length > 0 ? t.ownWork('Omar Bougamha', roles) : undefined
  }

  if (!producer) return roles.length > 0 ? t.contributed('Omar Bougamha', roles) : undefined

  /*
   * Photography has no media grouping of its own; the count sentence is only
   * written for video, where "two episodes" is a fact a reader needs.
   *
   * Three shapes, because conflating them misattributes the work: a channel
   * that produced and published its own programme, a production company that
   * made something for a named brand, and a client who commissioned Omar with
   * no production company in between.
   */
  const client = project.credits?.client
  const origin =
    project.contentKind === 'photography' || count === 0
      ? undefined
      : producer.kind !== 'production'
        ? t.commissionedBy(count, groupingOf(project), producer.name)
        : client
          ? t.producedFor(count, groupingOf(project), producer.name, client)
          : project.credits?.productionPublished
            ? t.producedAndPublishedBy(count, groupingOf(project), producer.name)
            : t.producedBy(count, groupingOf(project), producer.name)

  const contribution = roles.length > 0 ? t.contributed('Omar Bougamha', roles) : undefined
  return [origin, contribution].filter(Boolean).join(' ') || undefined
}

/**
 * Schema.org roles for a project.
 *
 * `creator` is claimed only where Omar genuinely made the work. Everywhere else
 * he is a `contributor` with his roles, and the credited company is the
 * `producer` — the distinction search engines and share cards read.
 */
export function structuredCredits(project: Project, locale: Locale): Record<string, unknown> {
  const person = { '@type': 'Person', name: 'Omar Bougamha' }
  const producer = producerOf(project)
  const roles = project.credits?.roles?.map((r) => r.label[locale]) ?? []

  if (authorshipOf(project) === 'creator') {
    return { creator: person, ...(roles.length > 0 ? { creditText: roles.join(', ') } : {}) }
  }

  const client = project.credits?.client
  return {
    contributor: {
      ...person,
      ...(roles.length > 0 ? { jobTitle: roles.join(', ') } : {}),
    },
    ...(producer?.kind === 'production'
      ? { producer: { '@type': 'Organization', name: producer.name } }
      : {}),
    /*
     * `publisher` is only claimed for a channel that both made and published
     * the work. A production company that made an advertisement for a brand did
     * not publish it, and saying so would be an invented fact.
     */
    ...(producer?.kind === 'production' && !client && project.credits?.productionPublished
      ? { publisher: { '@type': 'Organization', name: producer.name } }
      : {}),
    ...(client ? { sponsor: { '@type': 'Organization', name: client } } : {}),
  }
}
