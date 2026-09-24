import type { ReactNode } from 'react'

import { useReveal } from '@/lib/motion.ts'

interface Props {
  /** The small mono line above the heading. */
  index?: string
  title: string
  note?: string
  action?: ReactNode
  /** Rendered as h2 by default; pages that need h1 pass it. */
  as?: 'h1' | 'h2'
}

export function SectionHead({ index, title, note, action, as: Tag = 'h2' }: Props) {
  const ref = useReveal<HTMLDivElement>()

  return (
    <div className="section-head" ref={ref} data-reveal>
      <div className="section-head__text">
        {index && <p className="u-label section-head__index">{index}</p>}
        <Tag className="section-head__title u-display">
          <span className="ob-mask">
            <span>{title}</span>
          </span>
        </Tag>
        {note && <p className="section-head__note">{note}</p>}
      </div>
      {action && <div className="section-head__action">{action}</div>}
    </div>
  )
}
