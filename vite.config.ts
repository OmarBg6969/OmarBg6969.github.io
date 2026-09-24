import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { createReadStream, existsSync, statSync } from 'node:fs'
import { extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { THEME_BOOT_SCRIPT } from './app/src/lib/theme.ts'

const root = fileURLToPath(new URL('.', import.meta.url))
const r = (p: string) => resolve(root, p)

const MIME: Record<string, string> = {
  '.mp4': 'video/mp4',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
}

/**
 * media/ holds the original source files and is committed at the repository
 * root, which is exactly where GitHub Pages serves it from. The dev server has
 * no equivalent, so serve it here — dev only, read-only, no directory listing.
 */
function serveMedia(): Plugin {
  return {
    name: 'serve-repo-media',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/media', (req, res, next) => {
        const rel = decodeURIComponent((req.url ?? '').split('?')[0] ?? '')
        if (rel.includes('..')) return next()
        const file = join(r('media'), rel)
        if (!existsSync(file) || !statSync(file).isFile()) return next()
        res.setHeader('Content-Type', MIME[extname(file).toLowerCase()] ?? 'application/octet-stream')
        res.setHeader('Content-Length', String(statSync(file).size))
        createReadStream(file).pipe(res)
      })
    },
  }
}

/**
 * Puts the theme resolver into the document head as real inline JavaScript,
 * from the same source of truth the rest of the app uses. Keeps the storage key
 * from drifting between the boot script and the toggle.
 */
function themeBoot(): Plugin {
  return {
    name: 'inline-theme-boot',
    transformIndexHtml(html) {
      return html.replace('<!--theme-boot-->', THEME_BOOT_SCRIPT)
    },
  }
}

export default defineConfig({
  root: r('app'),
  publicDir: r('public'),
  plugins: [react(), serveMedia(), themeBoot()],
  resolve: {
    alias: {
      '@': r('app/src'),
      '@content': r('content'),
    },
  },
  server: {
    fs: { allow: [root] },
  },
  build: {
    outDir: r('dist'),
    emptyOutDir: true,
    target: 'es2022',
    cssCodeSplit: false,
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        manualChunks(id) {
          return id.includes('node_modules') ? 'vendor' : undefined
        },
      },
    },
  },
})
