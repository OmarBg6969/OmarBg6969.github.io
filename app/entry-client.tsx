import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import { App } from '@/App.tsx'

/**
 * Every public route is prerendered to real HTML, so the browser hydrates
 * markup that is already complete and readable rather than booting an empty
 * shell. The `#root` guard keeps this from throwing if the element is missing.
 */
const root = document.getElementById('root')
if (root) {
  hydrateRoot(
    root,
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>,
  )
}
