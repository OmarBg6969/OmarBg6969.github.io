import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'

import { App } from '../app/src/App.tsx'
import { projectsInCategory, publishedProjects } from '../content/projects/index.ts'
import { heroVisual } from '../content/site.config.ts'
import { routesToPrerender } from '../app/src/lib/prerender-routes.ts'
import { absolute, localeFromPath, path, translatePath } from '../app/src/lib/routes.ts'

function at(url: string) {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <App />
    </MemoryRouter>,
  )
}

describe('path helpers', () => {
  it('keeps English unprefixed and French under /fr', () => {
    expect(path.home('en')).toBe('/')
    expect(path.home('fr')).toBe('/fr')
    expect(path.work('en')).toBe('/work')
    expect(path.work('fr')).toBe('/fr/work')
    expect(path.category('fr', '9-16')).toBe('/fr/work/9-16')
    expect(path.project('en', 'drift')).toBe('/work/drift')
  })

  it('reads the locale back out of a path', () => {
    expect(localeFromPath('/work/drift')).toBe('en')
    expect(localeFromPath('/fr/work/drift')).toBe('fr')
    // "/french-something" is not French.
    expect(localeFromPath('/frost')).toBe('en')
  })

  it('switches language without losing the page', () => {
    expect(translatePath('/work/hadra-podcast', 'fr')).toBe('/fr/work/hadra-podcast')
    expect(translatePath('/fr/work/hadra-podcast', 'en')).toBe('/work/hadra-podcast')
    expect(translatePath('/', 'fr')).toBe('/fr')
    expect(translatePath('/fr', 'en')).toBe('/')
    // Idempotent: switching to the language you are already in changes nothing.
    expect(translatePath('/fr/work', 'fr')).toBe('/fr/work')
  })

  it('builds canonical URLs without a trailing slash, except the root', () => {
    expect(absolute('https://omar-bougamha.website', '/')).toBe('https://omar-bougamha.website/')
    expect(absolute('https://omar-bougamha.website', '/work/drift')).toBe(
      'https://omar-bougamha.website/work/drift',
    )
  })
})

describe('prerendered route table', () => {
  const routes = routesToPrerender()

  it('covers both languages for every published project', () => {
    for (const project of publishedProjects) {
      expect(routes.some((r) => r.url === `/work/${project.slug}`)).toBe(true)
      expect(routes.some((r) => r.url === `/fr/work/${project.slug}`)).toBe(true)
    }
  })

  it('writes nested routes as directories with their own index.html', () => {
    const category = routes.find((r) => r.url === '/work/16-9')
    expect(category?.file).toBe('work/16-9/index.html')
    expect(routes.find((r) => r.url === '/')?.file).toBe('index.html')
    expect(routes.find((r) => r.url === '/fr')?.file).toBe('fr/index.html')
  })

  it('keeps 404 out of the sitemap', () => {
    const notFound = routes.find((r) => r.file === '404.html')
    expect(notFound?.indexable).toBe(false)
  })

  it('never lists a draft or archived project', () => {
    for (const slug of [
      'btk-photography',
      'castrol-advertisement-youtube-source',
      'arbi-bougamha-vertical',
      'thabet-academy-vertical',
      'selected-stills',
    ]) {
      expect(routes.some((r) => r.url.endsWith('/' + slug)), slug).toBe(false)
    }
  })
})

describe('pages render at their routes', () => {
  it('renders the English homepage with one h1', () => {
    at('/')
    const headings = screen.getAllByRole('heading', { level: 1 })
    expect(headings).toHaveLength(1)
    expect(headings[0]?.textContent).toContain('Bougamha')
    // The hero now goes straight to the index rather than to a scroll position.
    const hero = document.querySelector('.hero') as HTMLElement
    const cta = within(hero).getByRole('link', { name: /view all work/i })
    expect(cta.getAttribute('href')).toBe('/work')
  })

  it('renders the French homepage in French', () => {
    at('/fr')
    const hero = document.querySelector('.hero') as HTMLElement
    const cta = within(hero).getByRole('link', { name: /voir tous les travaux/i })
    expect(cta.getAttribute('href')).toBe('/fr/work')
  })

  it('renders a category page with one h1 and its projects', () => {
    at('/work/16-9')
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByText('HADRA PODCAST')).toBeTruthy()
  })

  it('renders a project page with the selected piece’s own metadata', () => {
    at('/work/hadra-podcast')
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByText('Freesh')).toBeTruthy()
    // Episode 1 was shot on three bodies; the panel describes that piece, not
    // an average of the project.
    expect(screen.getByText('3 × Sony A7III')).toBeTruthy()
  })

  it('omits a metadata row entirely when the fact is unknown', () => {
    // No lens or lighting was ever recorded for these reels, so neither row
    // may appear — empty or otherwise.
    at('/work/padel-reels')
    // "Camera" is both a row label and the role's value here, so the row is
    // found by its key rather than by the word.
    const keys = screen.getAllByRole('term').map((k) => k.textContent)
    expect(keys).toContain('Camera')
    expect(keys).not.toContain('Lens')
    expect(keys).not.toContain('Lighting')
    expect(keys).not.toContain('Audio')
    expect(screen.queryByText(/coming soon/i)).toBeNull()
  })

  it('renders a French project page and falls back loudly, not silently', () => {
    at('/fr/work/hadra-podcast')
    expect(screen.getByText('Production')).toBeTruthy()
    // This project is fully translated, so no fallback notice should appear.
    expect(screen.queryByRole('note')).toBeNull()
  })

  it('renders a real 404 for an unknown slug', () => {
    at('/work/this-does-not-exist')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/not found/i)
    expect(screen.getByRole('link', { name: /browse the work/i })).toBeTruthy()
  })

  it('renders a 404 for a draft slug rather than a thin page', () => {
    at('/work/btk-photography')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/not found/i)
  })

  it('renders a 404 in French under /fr', () => {
    at('/fr/work/this-does-not-exist')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/introuvable/i)
  })
})

describe('the playlist inside a multi-video project', () => {
  /*
   * The playlist is the correction these tests were written for: a visitor who
   * lands on a five-episode project must be told that from the first screen,
   * and every entry must carry the title the episode was actually published
   * under rather than a generated "Episode 2".
   */
  const playlist = () => screen.getByRole('list', { name: /episodes in this project/i })

  it('names what the project holds, with the count', () => {
    at('/work/hadra-podcast')
    expect(screen.getByText('Episodes · 5')).toBeTruthy()
  })

  it('counts episodes rather than "pieces"', () => {
    at('/work/16-9')
    expect(screen.getByText('5 episodes')).toBeTruthy()
    expect(screen.queryByText(/pieces/i)).toBeNull()
  })

  it('lists one entry per piece', () => {
    at('/work/hadra-podcast')
    expect(within(playlist()).getAllByRole('button')).toHaveLength(5)
  })

  it('shows each episode’s own published title in the list', () => {
    at('/work/hadra-podcast')
    const buttons = within(playlist()).getAllByRole('button')
    expect(buttons[0]?.textContent).toContain(
      'HADRA PODCAST #1 | تاثير قانون الشيكات الجديد على الاقتصاد في تونس | مع خلود التومي',
    )
    expect(buttons[2]?.textContent).toContain('HADRA PODCAST #3')
  })

  it('numbers the entries by what they are', () => {
    at('/work/hadra-podcast')
    expect(within(playlist()).getAllByRole('button')[0]?.textContent).toContain('EP 01')
    at('/work/freesh-vertical')
    const reels = screen.getByRole('list', { name: /reels in this project/i })
    expect(within(reels).getAllByRole('button')[0]?.textContent).toContain('REEL 01')
  })

  it('marks the first piece current when no video is requested', () => {
    at('/work/hadra-podcast')
    const current = within(playlist())
      .getAllByRole('button')
      .filter((b) => b.getAttribute('aria-current') === 'true')
    expect(current).toHaveLength(1)
    expect(current[0]?.textContent).toContain('EP 01')
  })

  it('honours a valid ?video= value', () => {
    at('/work/hadra-podcast?video=03')
    const current = within(playlist())
      .getAllByRole('button')
      .filter((b) => b.getAttribute('aria-current') === 'true')
    expect(current[0]?.textContent).toContain('HADRA PODCAST #3')
  })

  it('falls back to the first piece for an invalid ?video= value', () => {
    at('/work/hadra-podcast?video=does-not-exist')
    const current = within(playlist())
      .getAllByRole('button')
      .filter((b) => b.getAttribute('aria-current') === 'true')
    expect(current).toHaveLength(1)
    expect(current[0]?.textContent).toContain('EP 01')
  })

  it('shows no playlist for a single-video project', () => {
    at('/work/ram-fighting')
    expect(screen.queryByRole('list', { name: /in this project/i })).toBeNull()
  })

  it('states a single film’s published title exactly once', () => {
    /*
     * These films are published under the title the heading now shows, so the
     * old low-contrast "Published as" line would only repeat it. The row still
     * exists for a film whose published title differs from its project title.
     */
    at('/work/ram-fighting')
    expect(screen.getAllByText('نطيح الأكباش - غرام و لا حرام ؟')).toHaveLength(1)
    expect(screen.queryByText('Published as')).toBeNull()
  })

  it('does not repeat every published title under a playlist', () => {
    // The redundant low-contrast "Published as" paragraph is only for the
    // single-video case; the playlist already carries the titles.
    at('/work/hadra-podcast')
    expect(screen.queryByText('Published as')).toBeNull()
  })
})

describe('official titles survive', () => {
  it('leads a project page with the Arabic title and translates underneath', () => {
    at('/work/tunisian-court-stories')
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading.textContent).toBe('حكايات محاكم تونسية')
    expect(heading.getAttribute('lang')).toBe('ar')
    expect(heading.getAttribute('dir')).toBe('rtl')
    expect(screen.getByText('Tunisian Court Stories')).toBeTruthy()
  })

  it('keeps the Arabic title primary on the French page too', () => {
    at('/fr/work/tunisian-court-stories')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('حكايات محاكم تونسية')
    expect(screen.getByText('Histoires de tribunaux tunisiens')).toBeTruthy()
  })

  it('carries the official title into the listing', () => {
    at('/work/16-9')
    expect(screen.getByText('حكايات محاكم تونسية')).toBeTruthy()
    expect(screen.getByText('نطيح الأكباش - غرام و لا حرام ؟')).toBeTruthy()
  })

  it('does not print a translation that only restates the official title', () => {
    at('/work/hadra-podcast')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('HADRA PODCAST')
    expect(screen.queryByText('HADRA Podcast')).toBeNull()
  })
})

describe('contribution is stated, not implied', () => {
  it('says who produced the work and what Omar did', () => {
    at('/work/tunisian-court-stories')
    expect(
      screen.getByText(
        'Two episodes produced and published by Freesh. Omar Bougamha contributed camera and lighting.',
      ),
    ).toBeTruthy()
  })

  it('writes the same fact in French', () => {
    at('/fr/work/tunisian-court-stories')
    expect(
      screen.getByText(
        'Deux épisodes produits et publiés par Freesh. Omar Bougamha a assuré le cadrage et la lumière.',
      ),
    ).toBeTruthy()
  })

  it('names Omar the creator only of his own work', () => {
    at('/work/drift')
    expect(screen.getByText('A personal project. Photography by Omar Bougamha.')).toBeTruthy()
  })
})

describe('third-party players stay unloaded until asked for', () => {
  it('renders a poster and a play control, not an iframe', () => {
    const { container } = at('/work/hadra-podcast')
    expect(container.querySelector('iframe')).toBeNull()
    expect(screen.getByRole('button', { name: /play video/i })).toBeTruthy()
  })

  it('offers a working external watch link', () => {
    at('/work/ram-fighting')
    const link = screen.getByRole('link', { name: /watch on youtube/i })
    expect(link.getAttribute('href')).toBe('https://www.youtube.com/watch?v=-Ok3x5VtmPo')
    expect(link.getAttribute('rel')).toContain('noopener')
  })
})

describe('the three formats are reachable without hovering', () => {
  /*
   * The format section used to be a full-height stage: an option had to be
   * hovered to preview it and then a separate ENTER control clicked to go in,
   * which is two steps a touch screen cannot make and a screen reader cannot
   * see the point of. Each format is now one link, and this fails if that ever
   * turns back into a button plus a stage.
   */
  it('renders one link per category, straight to its route', () => {
    at('/')
    for (const [name, href] of [
      [/16:9/, '/work/16-9'],
      [/9:16/, '/work/9-16'],
      [/photography/i, '/work/photography'],
    ] as const) {
      const link = screen
        .getAllByRole('link')
        .find((a) => a.className.includes('formats__card') && name.test(a.textContent ?? ''))
      expect(link, String(name)).toBeTruthy()
      expect(link?.getAttribute('href')).toBe(href)
    }
  })

  it('carries the same three links in French, to the French routes', () => {
    at('/fr')
    const cards = document.querySelectorAll('.formats__card')
    expect(cards.length).toBe(3)
    expect([...cards].map((a) => a.getAttribute('href'))).toEqual([
      '/fr/work/16-9',
      '/fr/work/9-16',
      '/fr/work/photography',
    ])
  })

  it('repeats them on a category page, so the next format is one click away', () => {
    at('/work/9-16')
    expect(document.querySelectorAll('.formats__card').length).toBe(3)
  })

  it('states a real count on each, not a decorative number', () => {
    at('/')
    const cards = [...document.querySelectorAll('.formats__card')]
    const counts = cards.map((c) => c.querySelector('.formats__count')?.textContent ?? '')
    for (const [i, category] of (['16-9', '9-16', 'photography'] as const).entries()) {
      expect(counts[i]).toContain(String(projectsInCategory(category).length))
    }
  })
})

describe('the hero', () => {
  it('shows the portrait, and does not claim a camera it cannot show', () => {
    const { container } = at('/')

    // The portrait is a real <img> with dimensions, so a slow or failed load
    // leaves a composed hero rather than a collapsed column.
    const portrait = container.querySelector('.hero__portrait img') as HTMLImageElement | null
    expect(portrait).toBeTruthy()
    expect(portrait?.getAttribute('alt')).toBeTruthy()

    // While heroVisual.image is null the centre of the hero is a drawing. It is
    // decorative, and it must never be described as, or mistaken for, a
    // photograph of Omar's equipment.
    const visual = container.querySelector('.hero__visual')
    expect(visual).toBeTruthy()
    if (heroVisual.image === null) {
      expect(visual?.getAttribute('aria-hidden')).toBe('true')
      expect(visual?.querySelector('svg')).toBeTruthy()
      expect(visual?.querySelector('img')).toBeNull()
      // No model name, no lens name, no exposure numbers anywhere in it.
      const text = visual?.textContent ?? ''
      expect(text.trim()).toBe('')
      const markup = visual?.innerHTML ?? ''
      expect(/fx3|sony|24-70|f\/?[0-9]|mm\b/i.test(markup)).toBe(false)
    }
  })

  it('keeps the way into the work in the hero itself', () => {
    const { container } = at('/')
    const cta = container.querySelector('.hero__cta a')
    expect(cta?.getAttribute('href')).toBe('/work')
  })
})

describe('contact', () => {
  it('renders real mailto and tel actions', () => {
    at('/')
    expect(screen.getByRole('link', { name: /omar\.bougamha@gmail\.com/ }).getAttribute('href')).toBe(
      'mailto:omar.bougamha@gmail.com',
    )
    expect(screen.getByRole('link', { name: /\+216 58 098 724/ }).getAttribute('href')).toBe(
      'tel:+21658098724',
    )
  })

  it('no longer offers a CV request, in either language', () => {
    for (const url of ['/', '/fr']) {
      const { container, unmount } = at(url)
      expect(screen.queryByRole('link', { name: /request my cv/i }), url).toBeNull()
      expect(screen.queryByRole('link', { name: /demander mon cv/i }), url).toBeNull()
      // And nothing left behind: no empty wrapper where the button stood.
      expect(container.querySelector('.contact__cv'), url).toBeNull()
      unmount()
    }
  })

  it('still offers the real contact channels', () => {
    at('/')
    expect(screen.getByRole('link', { name: /omar.bougamha@gmail.com/i })).toBeTruthy()
    expect(screen.getAllByRole('link', { name: /linkedin/i }).length).toBeGreaterThan(0)
  })
})
