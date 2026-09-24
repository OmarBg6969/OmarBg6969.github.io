import { Route, Routes } from 'react-router-dom'

import { Layout } from '@/components/Layout.tsx'
import { LocaleProvider } from '@/lib/locale.tsx'
import { CategoryPage } from '@/pages/CategoryPage.tsx'
import { HomePage } from '@/pages/HomePage.tsx'
import { NotFoundPage } from '@/pages/NotFoundPage.tsx'
import { ProjectPage } from '@/pages/ProjectPage.tsx'
import { WorkPage } from '@/pages/WorkPage.tsx'

import '@/styles/index.css'

/**
 * The same tree of pages, mounted twice: once at the root for English and once
 * under /fr for French. Locale is derived from the path, so there is one set of
 * components and no duplicated page code.
 *
 * The three category segments share the /work/ namespace with project slugs, so
 * they are declared before `:slug` and reserved in content validation.
 */
function localeRoutes(prefix: string) {
  return (
    <Route key={prefix || 'en'} path={prefix || undefined}>
      <Route index element={<HomePage />} />
      <Route path="work">
        <Route index element={<WorkPage />} />
        <Route path="16-9" element={<CategoryPage category="16-9" />} />
        <Route path="9-16" element={<CategoryPage category="9-16" />} />
        <Route path="photography" element={<CategoryPage category="photography" />} />
        <Route path=":slug" element={<ProjectPage />} />
      </Route>
    </Route>
  )
}

export function App() {
  return (
    <LocaleProvider>
      <Routes>
        <Route element={<Layout />}>
          {localeRoutes('')}
          {localeRoutes('fr')}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </LocaleProvider>
  )
}
