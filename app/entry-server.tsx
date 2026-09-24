import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'

import { App } from '@/App.tsx'
import { HeadProvider, createHeadCollector, renderHeadTags } from '@/lib/head.tsx'

export interface RenderResult {
  html: string
  head: string
  lang: string
}

/** Called once per route by scripts/prerender.mjs. */
export function render(url: string): RenderResult {
  const collector = createHeadCollector()

  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <HeadProvider collector={collector}>
          <App />
        </HeadProvider>
      </StaticRouter>
    </StrictMode>,
  )

  const meta = collector.meta
  return {
    html,
    head: meta ? renderHeadTags(meta) : '',
    lang: meta?.locale ?? 'en',
  }
}

export { routesToPrerender } from '@/lib/prerender-routes.ts'
export { SITE_URL } from '@content/site.config.ts'
