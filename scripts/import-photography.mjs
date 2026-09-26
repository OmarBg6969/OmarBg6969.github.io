/**
 * Imports Omar's photography masters into the site.
 *
 * The masters live OUTSIDE this repository and are treated as read-only: this
 * script never writes, moves, renames or recompresses anything under the source
 * directory. It reads each file, writes optimised derivatives into public/m/,
 * and records a manifest that maps every published derivative back to the
 * filename it came from.
 *
 * Camera originals are never committed: they are 1.5–11 MB each and up to
 * 7952px wide, and GitHub Pages would be serving them to phones.
 *
 * Usage:
 *   node scripts/import-photography.mjs
 *   node scripts/import-photography.mjs --source="D:/somewhere/PHOTOGRAPHY"
 *   node scripts/import-photography.mjs --force        (rebuild derivatives)
 *
 * Requires ffmpeg/ffprobe on PATH, like scripts/build-media.mjs.
 */
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(ROOT, 'public', 'm', 'shoot')
const REVIEW = join(ROOT, 'docs', 'review')

const args = process.argv.slice(2)
const force = args.includes('--force')
const sourceArg = args.find((a) => a.startsWith('--source='))
const SOURCE = sourceArg ? sourceArg.slice('--source='.length) : 'F:/Portfolio media/PHOTOGRAPHY'

/**
 * The two collections Omar curates by hand. The folder name is a source label
 * only — "OTHER PICS" is a working name and never reaches the website.
 */
const COLLECTIONS = [
  { folder: 'PADEL', id: 'padel' },
  { folder: 'OTHER PICS', id: 'events' },
]

/** Widths that cover a thumbnail, a gallery frame and a full-screen lightbox. */
const WIDTHS = [480, 960, 1600, 2400]

const ff = (a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a], { stdio: 'inherit' })
const ensure = (p) => mkdirSync(dirname(p), { recursive: true })

function probe(file) {
  const out = execFileSync('ffprobe', [
    '-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'stream=width,height', '-of', 'csv=p=0', file,
  ]).toString().trim().split(',')
  const width = Number(out[0])
  const height = Number(out[1])
  if (!width || !height) throw new Error('no decodable image stream')
  return { width, height }
}

const fresh = (dest, src) =>
  !force && existsSync(dest) && statSync(dest).mtimeMs >= statSync(src).mtimeMs

/**
 * One derivative. `-map_metadata -1` is what strips EXIF, and with it any GPS
 * coordinates: a published photograph should not carry the location it was
 * taken at.
 */
function derive(src, dest, width, { quality }) {
  if (fresh(dest, src)) return
  ensure(dest)
  const codec = dest.endsWith('.webp')
    ? ['-c:v', 'libwebp', '-quality', String(quality), '-preset', 'photo']
    : ['-q:v', String(Math.round(31 - (quality / 100) * 24))]
  ff([
    '-i', src,
    '-map_metadata', '-1',
    '-vf', `scale=${width}:-2:flags=lanczos`,
    ...codec, '-frames:v', '1', dest,
  ])
}

if (!existsSync(SOURCE)) {
  console.error(`\nSource not found: ${SOURCE}`)
  console.error('Pass --source="<path to PHOTOGRAPHY>" if the drive is mounted elsewhere.')
  console.error('Nothing was changed.\n')
  process.exit(1)
}

const manifest = {}
const inventory = []
const seen = new Map()

for (const collection of COLLECTIONS) {
  const dir = join(SOURCE, collection.folder)
  if (!existsSync(dir)) {
    console.error(`missing collection folder: ${dir}`)
    process.exit(1)
  }
  console.log(`\n${collection.folder}`)

  const files = readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isFile())
    .map((e) => e.name)
    .sort((a, b) => a.localeCompare(b, 'en'))

  let n = 0
  for (const name of files) {
    const src = join(dir, name)
    const row = { collection: collection.id, source: name, bytes: statSync(src).size }

    const hash = createHash('sha256').update(readFileSync(src)).digest('hex').slice(0, 16)
    const duplicate = seen.get(hash)
    if (duplicate) {
      inventory.push({ ...row, decision: 'skipped', reason: `exact duplicate of ${duplicate}` })
      console.log(`  skip  ${name} — duplicate of ${duplicate}`)
      continue
    }
    seen.set(hash, `${collection.folder}/${name}`)

    let size
    try {
      size = probe(src)
    } catch (error) {
      inventory.push({ ...row, decision: 'held', reason: `unreadable: ${error.message}` })
      console.log(`  HOLD  ${name} — ${error.message}`)
      continue
    }

    if (Math.min(size.width, size.height) < 800) {
      inventory.push({
        ...row, ...size,
        decision: 'held',
        reason: `below the publishable size (${size.width}x${size.height})`,
      })
      console.log(`  HOLD  ${name} — too small (${size.width}x${size.height})`)
      continue
    }

    n += 1
    const id = `${collection.id}-${String(n).padStart(2, '0')}`
    // Never upscale: a 1870px master gets 480/960/1600, not a fake 2400.
    const widths = WIDTHS.filter((w) => w <= size.width * 1.02)
    for (const w of widths) {
      // The lightbox tier is the one a visitor downloads in full, so it trades
      // a little quality for weight; the grid tiers stay crisp.
      derive(src, join(OUT, `${id}-${w}.webp`), w, { quality: w >= 2400 ? 70 : 80 })
    }
    const fallbackWidth = Math.min(1600, size.width)
    derive(src, join(OUT, `${id}-fallback.jpg`), fallbackWidth, { quality: 76 })

    const largest = probe(join(OUT, `${id}-${widths[widths.length - 1]}.webp`))
    manifest[`shoot/${id}`] = {
      widths,
      fallback: `/m/shoot/${id}-fallback.jpg`,
      ...largest,
      sourceFile: `${collection.folder}/${name}`,
    }
    inventory.push({ ...row, ...size, id, decision: 'published', widths })
    console.log(`  ok    ${name} -> ${id} (${size.width}x${size.height}, ${widths.join('/')})`)
  }
}

// ---- the manifest the content layer reads ------------------------------

const generated = [
  '/**',
  ' * GENERATED by scripts/import-photography.mjs -- do not edit by hand.',
  ' *',
  ' * Every entry maps a published derivative set back to the master it came',
  ' * from, so a photograph on the site can always be traced to Omar\'s original',
  ' * file. The masters themselves live outside this repository and are never',
  ' * modified by the import.',
  ' */',
  'export interface ShootEntry {',
  '  widths: readonly number[]',
  '  fallback: string',
  '  width: number',
  '  height: number',
  '  /** Path inside the photography master folder, for provenance. */',
  '  sourceFile: string',
  '}',
  '',
  'export const photoManifest = ' + JSON.stringify(manifest, null, 2) +
    ' as const satisfies Record<string, ShootEntry>',
  '',
  'export type ShootKey = keyof typeof photoManifest',
  '',
].join('\n')
writeFileSync(join(ROOT, 'content', 'photo-manifest.ts'), generated)

// ---- review artefacts, for Omar to reorder from ------------------------

mkdirSync(REVIEW, { recursive: true })
writeFileSync(
  join(REVIEW, 'photography-inventory.json'),
  JSON.stringify({ source: SOURCE, checked: new Date().toISOString().slice(0, 10), inventory }, null, 2) + '\n',
)

/** A contact sheet per collection. Review material: never served publicly. */
for (const collection of COLLECTIONS) {
  const ids = Object.keys(manifest).filter((k) => k.startsWith(`shoot/${collection.id}-`))
  if (ids.length === 0) continue
  const cols = 5
  const rows = Math.ceil(ids.length / cols)
  const cell = 300
  const inputs = []
  for (const key of ids) inputs.push('-i', join(OUT, `${key.slice('shoot/'.length)}-480.webp`))
  for (let i = ids.length; i < cols * rows; i++) {
    inputs.push('-f', 'lavfi', '-i', `color=c=white:s=${cell}x${cell}:d=1`)
  }
  const total = cols * rows
  const scaled = Array.from({ length: total }, (_, i) =>
    `[${i}:v]scale=${cell}:${cell}:force_original_aspect_ratio=decrease,` +
    `pad=${cell}:${cell}:(ow-iw)/2:(oh-ih)/2:color=0x1a1a1a[s${i}]`).join(';')
  const layout = Array.from({ length: total }, (_, i) => {
    const c = i % cols
    const r = Math.floor(i / cols)
    return `${c * cell}_${r * cell}`
  }).join('|')
  const refs = Array.from({ length: total }, (_, i) => `[s${i}]`).join('')
  ff([
    ...inputs,
    '-filter_complex', `${scaled};${refs}xstack=inputs=${total}:layout=${layout}`,
    '-frames:v', '1', '-update', '1',
    join(REVIEW, `contact-sheet-${collection.id}.jpg`),
  ])
  console.log(`\ncontact sheet: docs/review/contact-sheet-${collection.id}.jpg (${ids.length} frames)`)
}

const count = (d) => inventory.filter((r) => r.decision === d).length
console.log(
  `\n${inventory.length} files: ${count('published')} published, ` +
  `${count('held')} held, ${count('skipped')} skipped`,
)
console.log('wrote content/photo-manifest.ts and docs/review/photography-inventory.json')
