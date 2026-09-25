import { Link, useLocation } from 'react-router-dom'

import { producerOf } from '@content/attribution.ts'
import {
  coverImage,
  featuredProjects,
  mediaCountLabel,
  publishedProjects,
} from '@content/projects/index.ts'
import { disciplines, identity, portrait, seo, showreel } from '@content/site.config.ts'
import type { Project } from '@content/types.ts'
import { ContactSection } from '@/components/ContactSection.tsx'
import { FormatSelector } from '@/components/FormatSelector.tsx'
import { Image } from '@/components/Image.tsx'
import { Intro } from '@/components/Intro.tsx'
import { PreviewFrame } from '@/components/PreviewFrame.tsx'
import { ProjectTitle, projectTitle } from '@/components/ProjectTitle.tsx'
import { SectionHead } from '@/components/SectionHead.tsx'
import { useHead } from '@/lib/head.tsx'
import { useLocale } from '@/lib/locale.tsx'
import { usePointerDepth, useReveal } from '@/lib/motion.ts'
import { path } from '@/lib/routes.ts'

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

          <p className="hero__cta">
            <Link className="button button--solid" to="#selected-work">
              {t.hero.viewWork}
              <span aria-hidden="true"> ↓</span>
            </Link>
          </p>
        </div>

        {/*
          The portrait is the anchor, and it is a plain <img> with dimensions:
          if it fails or is slow, the hero is still a complete, readable page.
        */}
        <div className="hero__portrait" ref={depthRef}>
          <Image image={portrait} locale={locale} sizeKey="portrait" priority />
          <span className="u-label hero__frame-mark" aria-hidden="true">
            01 — Portrait
          </span>
        </div>
      </div>
    </section>
  )
}

function FeatureEntry({ project, index }: { project: Project; index: number }) {
  const { locale, t } = useLocale()
  const reveal = useReveal<HTMLElement>()
  const cover = coverImage(project)
  const video = project.videos?.[0]
  const title = projectTitle(project, locale)
  const producer = producerOf(project)
  const category = t.categories[project.primaryCategory]

  return (
    <article
      className="feature"
      ref={reveal}
      data-reveal="focus"
      data-format={project.primaryCategory}
      data-side={index % 2 ? 'right' : 'left'}
    >
      <Link className="feature__link" to={path.project(locale, project.slug)}>
        <div className="feature__media" data-kind={project.contentKind}>
          {video ? (
            <PreviewFrame video={video} locale={locale} sizeKey="feature" cover />
          ) : (
            cover && <Image image={cover} locale={locale} sizeKey="feature" />
          )}
        </div>

        <div className="feature__body">
          <p className="u-label feature__index">
            {String(index + 1).padStart(2, '0')} — {category.label}
          </p>
          <ProjectTitle as="h3" title={title} className="title--feature" />
          {/* What it is and whose it is. The roles belong on the project
              page, where there is room to read them. */}
          <p className="u-label feature__count">
            <span>{mediaCountLabel(project, t)}</span>
            {producer && (
              <>
                <span aria-hidden="true"> · </span>
                <span>{producer.name}</span>
              </>
            )}
          </p>
        </div>
      </Link>
    </article>
  )
}

function Context() {
  const { locale, t } = useLocale()
  const reveal = useReveal<HTMLDivElement>()

  return (
    <section className="context" id="about" aria-labelledby="context-title">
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

      {featured.length > 0 && (
        <section className="selected" id="selected-work" aria-labelledby="selected-title">
          <div className="u-container">
            <SectionHead index="02" title={t.home.selectedWork} />
          </div>
          <span className="u-visually-hidden" id="selected-title">
            {t.home.selectedWork}
          </span>

          <div className="selected__list">
            {featured.map((project, i) => (
              <FeatureEntry key={project.id} project={project} index={i} />
            ))}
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
        </section>
      )}

      <section className="formats-section" aria-labelledby="formats-title">
        <div className="u-container">
          <SectionHead index="03" title={t.home.selectFormat} note={t.home.selectFormatHint} />
        </div>
        <span className="u-visually-hidden" id="formats-title">
          {t.home.selectFormat}
        </span>
        <div className="u-container">
          <FormatSelector />
        </div>
      </section>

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
