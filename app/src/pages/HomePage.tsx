import { Link, useLocation } from 'react-router-dom'

import { featuredProjects, publishedProjects } from '@content/projects/index.ts'
import { disciplines, identity, portrait, seo, showreel } from '@content/site.config.ts'
import { ContactSection } from '@/components/ContactSection.tsx'
import { FormatSelector } from '@/components/FormatSelector.tsx'
import { HeroVisual } from '@/components/HeroVisual.tsx'
import { Image } from '@/components/Image.tsx'
import { Intro } from '@/components/Intro.tsx'
import { SectionHead } from '@/components/SectionHead.tsx'
import { SheetEntry } from './WorkPage.tsx'
import { useHead } from '@/lib/head.tsx'
import { useLocale } from '@/lib/locale.tsx'
import { usePointerDepth, useReveal } from '@/lib/motion.ts'
import { path } from '@/lib/routes.ts'

/**
 * The hero: who, what it is made with, and who made it.
 *
 * Three roles standing side by side on a desktop — the identity and the way
 * into the work on the left, a drawn lens in the middle, the portrait at the
 * end — rather than one enormous name filling the screen. It is sized so that
 * at 1920x1080 all three, the View all work action, and the first row of real
 * projects are in the first viewport together.
 *
 * On a phone the three roles collapse to two: the name and the small round
 * portrait sit on one line, so identity is one glance rather than two screens,
 * and the lens is dropped entirely below 700px — it is an accent, and an
 * accent is not worth a screen of scrolling on the way to the work.
 */
function Hero() {
  const { locale, t } = useLocale()
  const depthRef = usePointerDepth<HTMLDivElement>(9)

  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="hero__inner u-container">
        <div className="hero__text">
          <h1 className="hero__name u-display" id="hero-name">
            <span className="ob-mask">
              <span>Omar</span>
            </span>
            <span className="ob-mask">
              <span>Bougamha</span>
            </span>
          </h1>

          <p className="hero__role">{identity.title[locale]}</p>

          <p className="hero__support">
            <span>{identity.study[locale]}</span>
            <span className="hero__dot" aria-hidden="true">
              ·
            </span>
            <span>{identity.specialisation[locale]}</span>
          </p>

          <p className="u-label hero__place">{identity.location[locale]}</p>

          {/* Straight to the index. The curated selection is still below,
              but the fastest path to the range of the work is one click. */}
          <p className="hero__cta">
            <Link className="button button--solid" to={path.work(locale)}>
              {t.home.viewAllWork}
              <span aria-hidden="true"> →</span>
            </Link>
          </p>
        </div>

        {/* Decorative, and dropped on narrow screens — see HeroVisual. */}
        <HeroVisual />

        {/*
          The portrait is a plain <img> with dimensions inside a round frame:
          if it fails or is slow the circle is still drawn, so the hero stays a
          complete composition rather than collapsing to two columns.
        */}
        <div className="hero__portrait" ref={depthRef}>
          <Image image={portrait} locale={locale} sizeKey="portrait" priority />
        </div>
      </div>
    </section>
  )
}

function Context() {
  const { locale, t } = useLocale()
  const reveal = useReveal<HTMLDivElement>()

  return (
    // tabIndex so the router can put focus here after scrolling; it is not in
    // the tab order, it is only a landing pad for the About link.
    <section className="context" id="about" tabIndex={-1} aria-labelledby="context-title">
      <div className="u-container context__inner" ref={reveal} data-reveal>
        <p className="u-label">04</p>
        <h2 className="context__title u-display" id="context-title">
          <span className="ob-mask">
            <span>{t.home.context}</span>
          </span>
        </h2>

        <div className="context__grid">
          <p className="context__lead">
            {locale === 'fr'
              ? 'Vidéaste à Tunis, en parallèle d’études de cinéma et d’arts audiovisuels, spécialité image et lumière. Le travail publié ici va du documentaire au podcast et au format vertical : cadrage, lumière, et souvent le montage.'
              : 'A videographer working in Tunis alongside a degree in cinema and audiovisual arts, specialising in image and lighting. The work published here runs from documentary to podcast to vertical formats: camera, lighting, and often the cut as well.'}
          </p>

          <ul className="context__disciplines">
            {disciplines.map((discipline) => (
              <li key={discipline.en} className="context__discipline">
                {discipline[locale]}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function HomePage() {
  const { locale, t } = useLocale()
  const { pathname } = useLocation()
  const featured = featuredProjects

  useHead({
    title: seo.defaultTitle[locale],
    description: seo.defaultDescription[locale],
    pathname,
    locale,
    image: seo.ogImage,
    imageWidth: seo.ogImageWidth,
    imageHeight: seo.ogImageHeight,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: identity.name,
        jobTitle: identity.title.en,
        address: { '@type': 'PostalAddress', addressLocality: 'Tunis', addressCountry: 'TN' },
        knowsLanguage: ['ar', 'fr', 'en'],
        image: seo.ogImage,
      },
    ],
  })

  return (
    <>
      <Intro />
      <Hero />

      {/*
        Selected work and the formats are one section, not two.
        They were separated by a section heading, a lead line and roughly two
        screens of space, which meant a visitor met "Select format" before they
        had finished meeting the work it was offering to filter.
      */}
      {featured.length > 0 && (
        <section className="selected" id="selected-work" aria-labelledby="selected-title">
          <div className="u-container">
            <SectionHead index="02" title={t.home.selectedWork} />
          </div>
          <span className="u-visually-hidden" id="selected-title">
            {t.home.selectedWork}
          </span>

          <div className="u-container">
            <ol className="index-sheet index-sheet--selected" aria-label={t.home.selectedWork}>
              {featured.map((project, i) => (
                <SheetEntry key={project.id} project={project} n={i + 1} />
              ))}
            </ol>
          </div>

          <div className="u-container selected__action">
            <Link className="button button--line" to={path.work(locale)}>
              {t.home.viewAllWork}
              <span aria-hidden="true"> →</span>
            </Link>
            <p className="u-label selected__count">
              {t.work.projectCount(publishedProjects.length)}
            </p>
          </div>

          <div className="u-container selected__formats">
            <h3 className="u-label selected__formats-title">{t.home.selectFormat}</h3>
            <FormatSelector />
          </div>
        </section>
      )}

      <Context />

      {/* The showreel does not exist yet. While it is disabled nothing renders
          here at all — no empty frame, no placeholder player. */}
      {showreel.enabled && showreel.source && (
        <section className="showreel" aria-label="Showreel">
          <div className="u-container">
            <p className="u-label">Showreel</p>
          </div>
        </section>
      )}

      <ContactSection />
    </>
  )
}
