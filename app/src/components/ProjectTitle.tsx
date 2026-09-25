import type { ReactNode } from 'react'

import { displayTitle, flatTitle, type DisplayTitle } from '@content/title.ts'
import type { Locale, Project } from '@content/types.ts'

/**
 * A work's title, as its publisher wrote it.
 *
 * The official title takes the heading; a translation, where one exists and
 * says something the official title does not, sits underneath in a smaller
 * secondary line. An Arabic title is rendered with its own `lang` and `dir` so
 * it shapes and orders correctly, and it is never uppercased or letter-spaced
 * by the display styles (see `.title__primary[dir='rtl']`).
 */
export function projectTitle(project: Project, locale: Locale): DisplayTitle {
  return displayTitle(project, locale, project.slug)
}

/** The same title flattened for a tab title, an aria-label or a share card. */
export function projectTitleText(project: Project, locale: Locale): string {
  return flatTitle(projectTitle(project, locale))
}

interface Props {
  title: DisplayTitle
  /** The element the primary line is rendered as. */
  as?: 'h1' | 'h2' | 'h3' | 'span'
  className?: string
  /** Rendered above the title — the production and Omar's roles. */
  eyebrow?: ReactNode
  /** Suppress the translation line where space genuinely does not allow it. */
  primaryOnly?: boolean
}

export function ProjectTitle({ title, as: Tag = 'h2', className, eyebrow, primaryOnly }: Props) {
  return (
    <div className={['title', className].filter(Boolean).join(' ')}>
      {eyebrow && <p className="u-label title__eyebrow">{eyebrow}</p>}
      <Tag
        className="title__primary u-display"
        lang={title.primaryLang}
        dir={title.primaryDir}
        data-script={title.primaryDir === 'rtl' ? 'rtl' : undefined}
      >
        {title.primary}
      </Tag>
      {!primaryOnly && title.secondary && (
        <p className="title__secondary">{title.secondary}</p>
      )}
    </div>
  )
}
