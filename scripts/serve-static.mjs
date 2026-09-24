/**
 * Static server that behaves like GitHub Pages, for checking the real build.
 *
 * Matches the two behaviours that matter: directory URLs resolve to
 * index.html, and anything unmatched is served 404.html with a 404 status.
 * Also serves media/ from the repository root, exactly as Pages does.
 *
 * Usage: node scripts/serve-static.mjs [dir] [port]      (default: dist 4180)
 */
import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)))
const DIR = resolve(ROOT, process.argv[2] ?? 'dist')
const PORT = Number(process.argv[3] ?? 4180)

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
}

function send(res, file, status = 200) {
  res.writeHead(status, {
    'Content-Type': MIME[extname(file).toLowerCase()] ?? 'application/octet-stream',
    'Content-Length': statSync(file).size,
  })
  createReadStream(file).pipe(res)
}

function resolveFile(pathname) {
  // normalize() yields backslashes on Windows; compare against a POSIX-shaped
  // path so the /media prefix check behaves the same on every platform.
  const clean = normalize(decodeURIComponent(pathname))
    .replace(/^(\.\.[/\\])+/, '')
    .split('\\')
    .join('/')

  // media/ lives at the repository root in production too.
  if (clean.startsWith('/media/')) {
    const file = join(ROOT, clean)
    return existsSync(file) && statSync(file).isFile() ? file : null
  }

  const direct = join(DIR, clean)
  if (existsSync(direct) && statSync(direct).isFile()) return direct

  const indexed = join(DIR, clean, 'index.html')
  if (existsSync(indexed)) return indexed

  return null
}

createServer((req, res) => {
  const pathname = (req.url ?? '/').split('?')[0]
  const file = resolveFile(pathname)

  if (file) {
    send(res, file)
    return
  }

  // GitHub Pages answers an unknown path with 404.html and a 404 status.
  const notFound = join(DIR, '404.html')
  if (existsSync(notFound)) {
    send(res, notFound, 404)
    return
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' })
  res.end('404')
}).listen(PORT, () => {
  console.log(`serving ${DIR} at http://localhost:${PORT}`)
})
