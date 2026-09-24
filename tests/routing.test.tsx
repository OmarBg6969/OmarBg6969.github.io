import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'

import { App } from '../app/src/App.tsx'
import { publishedProjects } from '../content/projects/index.ts'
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

  it('never lists a draft project', () => {
    expect(routes.some((r) => r.url.includes('/movenpick'))).toBe(false)
    expect(routes.some((r) => r.url.includes('/nociceptol'))).toBe(false)
  })
})

describe('pages render at their routes', () => {
  it('renders the English homepage with one h1', () => {
    at('/')
    const headings = screen.getAllByRole('heading', { level: 1 })
    expect(headings).toHaveLength(1)
    expect(headings[0]?.textContent).toContain('Bougamha')
    expect(screen.getByRole('link', { name: /view selected work/i })).toBeTruthy()
  })

  it('renders the French homepage in French', () => {
    at('/fr')
    expect(screen.getByRole('link', { name: /voir les travaux/i })).toBeTruthy()
  })

  it('renders a category page with one h1 and its projects', () => {
    at('/work/16-9')
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByText('HADRA Podcast')).toBeTruthy()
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
    // Omar only cut this film. No camera, lens or lighting was ever recorded
    // for it, so none of those rows may appear — empty or otherwise.
    at('/work/sos-childrens-villages')
    expect(screen.getByText('Editing')).toBeTruthy()
    expect(screen.queryByText('Lens')).toBeNull()
    expect(screen.queryByText('Camera')).toBeNull()
    expect(screen.queryByText('Lighting')).toBeNull()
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
    at('/work/movenpick')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/not found/i)
  })

  it('renders a 404 in French under /fr', () => {
    at('/fr/work/this-does-not-exist')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/introuvable/i)
  })
})

describe('multi-video selection', () => {
  it('shows a numbered selector with one entry per piece', () => {
    at('/work/hadra-podcast')
    const list = screen.getByRole('list', { name: /select a piece/i })
    expect(within(list).getAllByRole('button')).toHaveLength(5)
  })

  it('marks the first piece current when no video is requested', () => {
    at('/work/hadra-podcast')
    const list = screen.getByRole('list', { name: /select a piece/i })
    const current = within(list)
      .getAllByRole('button')
      .filter((b) => b.getAttribute('aria-current') === 'true')
    expect(current).toHaveLength(1)
    expect(current[0]?.textContent).toContain('Episode 1')
  })

  it('honours a valid ?video= value', () => {
    at('/work/hadra-podcast?video=03')
    const list = screen.getByRole('list', { name: /select a piece/i })
    const current = within(list)
      .getAllByRole('button')
      .filter((b) => b.getAttribute('aria-current') === 'true')
    expect(current[0]?.textContent).toContain('Episode 3')
  })

  it('falls back to the first piece for an invalid ?video= value', () => {
    at('/work/hadra-podcast?video=does-not-exist')
    const list = screen.getByRole('list', { name: /select a piece/i })
    const current = within(list)
      .getAllByRole('button')
      .filter((b) => b.getAttribute('aria-current') === 'true')
    expect(current).toHaveLength(1)
    expect(current[0]?.textContent).toContain('Episode 1')
  })

  it('shows no selector for a single-video project', () => {
    at('/work/ram-fighting')
    expect(screen.queryByRole('list', { name: /select a piece/i })).toBeNull()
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

  it('prefills the CV request rather than exposing a file', () => {
    at('/')
    const href = screen.getByRole('link', { name: /request my cv/i }).getAttribute('href') ?? ''
    expect(href.startsWith('mailto:omar.bougamha@gmail.com?subject=')).toBe(true)
    expect(decodeURIComponent(href)).toContain('CV Request — Omar Bougamha')
    expect(href).not.toMatch(/\.pdf/i)
  })
})
