import type { Credits, Locale } from '@content/types.ts'
import { useLocale } from '@/lib/locale.tsx'

interface Row {
  label: string
  value: string
}

/**
 * Builds the metadata rows for a project or a single piece.
 *
 * A field appears only when it holds a real value. There is no "unknown" state
 * to render: an absent fact produces no row at all, which is why nothing on a
 * public page ever reads "Lens —" or "Coming soon".
 */
export function buildRows(
  credits: Credits | undefined,
  locale: Locale,
  t: ReturnType<typeof useLocale>['t'],
  extra: { year?: number; format?: string } = {},
): Row[] {
  const rows: Row[] = []
  if (!credits && !extra.year && !extra.format) return rows

  const join = (values: string[] | undefined) =>
    values && values.length > 0 ? values.join(', ') : undefined

  const candidates: [string, string | undefined][] = [
    [t.project.fields.client, credits?.client],
    [t.project.fields.production, credits?.production],
    [t.project.fields.role, join(credits?.roles?.map((r) => r.label[locale]))],
    [t.project.fields.year, extra.year ? String(extra.year) : undefined],
    [t.project.fields.format, extra.format],
    [t.project.fields.camera, join(credits?.camera)],
    [t.project.fields.lens, join(credits?.lens)],
    [t.project.fields.lighting, join(credits?.lighting)],
    [t.project.fields.stabilisation, join(credits?.stabilisation)],
    [t.project.fields.audio, join(credits?.audio)],
    [t.project.fields.editing, join(credits?.editing)],
    [t.project.fields.credits, join(credits?.additional?.map((c) => c[locale]))],
  ]

  for (const [label, value] of candidates) {
    if (value) rows.push({ label, value })
  }
  return rows
}

export function ProjectMeta({ rows, className }: { rows: Row[]; className?: string }) {
  if (rows.length === 0) return null

  return (
    <dl className={['meta', className].filter(Boolean).join(' ')}>
      {rows.map((row) => (
        <div className="meta__row" key={row.label + row.value}>
          <dt className="u-label meta__key">{row.label}</dt>
          <dd className="meta__value">{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}
