import { Link } from 'react-router-dom'

import { coverImage, projectsInCategory } from '@content/projects/index.ts'
import type { Category } from '@content/types.ts'
import { Image } from '@/components/Image.tsx'
import { useLocale } from '@/lib/locale.tsx'
import { path } from '@/lib/routes.ts'

const ORDER: Category[] = ['16-9', '9-16', 'photography']

/**
 * The three formats, as three links.
 *
 * This replaces a full-height "Select format" stage that spent roughly 1200px
 * of a desktop screen, and a whole phone screen, on three choices: an index
 * number, a display-size label, a name, a count, a separate ENTER control, and
 * a large hover preview that only a mouse could reach. A visitor had to scroll
 * through a mostly empty screen to find out that the options were 16:9, 9:16
 * and Photography.
 *
 * Now each format is one card the height of its own thumbnail, all three are in
 * view at once, and the whole card is the link — so a mouse, a keyboard and a
 * thumb all enter a category the same way, with no hover step and no second
 * control to find. The thumbnail is a real poster from the first project in
 * that category, and the frame keeps the format's own shape: the 9:16 card is a
 * portrait frame, which says more about the category than the label does.
 */
export function FormatSelector() {
  const { locale, t } = useLocale()

  return (
    <nav className="formats" aria-label={t.a11y.formatSelector}>
      <ul className="formats__list">
        {ORDER.map((category) => {
          const projects = projectsInCategory(category)
          const meta = t.categories[category]
          const lead = projects[0]
          const cover = lead ? coverImage(lead) : undefined

          return (
            <li className="formats__item" key={category}>
              <Link className="formats__card" to={path.category(locale, category)}>
                <span className="formats__frame" data-aspect={category} aria-hidden="true">
                  {cover && <Image image={cover} locale={locale} sizeKey="thumb" cover />}
                </span>

                <span className="formats__text">
                  <span className="formats__label u-display">{meta.label}</span>
                  <span className="formats__name">{meta.name}</span>
                  <span className="u-label formats__count">
                    {t.work.projectCount(projects.length)}
                  </span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
