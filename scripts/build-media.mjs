/**
 * Derivative generator for the portfolio's own media.
 *
 * Source files under media/ are never modified. Everything this writes lands in
 * public/m/ plus content/media-manifest.ts, and is regenerated from scratch, so
 * both outputs are safe to delete.
 *
 * Requires ffmpeg/ffprobe on PATH. Run with: npm run media   (add --force to
 * rebuild derivatives that are already up to date).
 */
import { execFileSync } from 'node:child_process'
import { mkdirSync, existsSync, writeFileSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(ROOT, 'public', 'm')

const force = process.argv.includes('--force')
const ff = (args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' })
const probe = (file) => {
  const out = execFileSync('ffprobe', [
    '-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'stream=width,height', '-of', 'csv=p=0', file,
  ]).toString().trim().split(',')
  return { width: Number(out[0]), height: Number(out[1]) }
}
const ensure = (p) => mkdirSync(dirname(p), { recursive: true })
const fresh = (dest, src) =>
  !force && existsSync(dest) && statSync(dest).mtimeMs >= statSync(src).mtimeMs

/** Scale to a target width, never upscaling past the source. */
function image(src, dest, width, { crop = null, quality = 80 } = {}) {
  if (fresh(dest, src)) return
  ensure(dest)
  const filters = []
  if (crop) filters.push(crop)
  filters.push('scale=' + width + ':-2:flags=lanczos')
  const codec = dest.endsWith('.webp')
    ? ['-c:v', 'libwebp', '-quality', String(quality), '-preset', 'photo']
    : ['-q:v', String(Math.round(31 - (quality / 100) * 24))]
  ff(['-i', src, '-vf', filters.join(','), ...codec, '-frames:v', '1', dest])
  console.log('  ->', dest.slice(ROOT.length + 1))
}

/**
 * Short muted loop used for deliberate hover/focus previews. Deliberately
 * small: these load on intent, never on page load.
 */
function preview(src, dest, { width = 480, start = 2, duration = 4 } = {}) {
  if (fresh(dest, src)) return
  ensure(dest)
  ff([
    '-ss', String(start), '-t', String(duration), '-i', src,
    '-an', '-vf', 'scale=' + width + ':-2:flags=lanczos,fps=24',
    '-c:v', 'libx264', '-profile:v', 'main', '-crf', '30', '-preset', 'slow',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', dest,
  ])
  console.log('  ->', dest.slice(ROOT.length + 1), (statSync(dest).size / 1024).toFixed(0) + 'KB')
}

/**
 * Records every derivative set so the content layer never hardcodes widths or
 * intrinsic dimensions.
 */
const manifest = {}
const record = (key, entry) => { manifest[key] = entry }
const last = (arr) => arr[arr.length - 1]

console.log('photography')
const PHOTOS = [
  'drift-01', 'drift-02', 'drift-03', 'drift-04', 'drift-05', 'drift-06',
  'stills-alley-graffiti', 'stills-courtyard-facade', 'stills-stairwell-lamps',
  'stills-wall-downlight', 'stills-camera-collection', 'stills-sunset-birds',
  'stills-vintage-car-night',
]
for (const name of PHOTOS) {
  const src = join(ROOT, 'media', 'photography', name + '.jpeg')
  const { width } = probe(src)
  const widths = [480, 960, 1600].filter((w) => w <= width * 1.02)
  for (const w of widths) image(src, join(OUT, 'photo', name + '-' + w + '.webp'), w, { quality: 78 })
  image(src, join(OUT, 'photo', name + '-fallback.jpg'), Math.min(1280, width), { quality: 74 })
  record('photo/' + name, {
    widths,
    fallback: '/m/photo/' + name + '-fallback.jpg',
    ...probe(join(OUT, 'photo', name + '-' + last(widths) + '.webp')),
  })
}

console.log('video posters (16:9)')
for (let i = 1; i <= 10; i++) {
  const n = String(i).padStart(2, '0')
  const src = join(ROOT, 'media', 'video', 'posters', 'yt-' + n + '.jpg')
  const { width, height } = probe(src)
  // yt-01 ships letterboxed 4:3; crop back to the real 16:9 frame.
  const crop = Math.abs(width / height - 16 / 9) > 0.05
    ? 'crop=iw:iw*9/16:0:(ih-iw*9/16)/2'
    : null
  const widths = [640, 1280]
  for (const w of widths) {
    image(src, join(OUT, 'poster', 'yt-' + n + '-' + w + '.webp'), w, { crop, quality: 76 })
  }
  image(src, join(OUT, 'poster', 'yt-' + n + '-fallback.jpg'), 1280, { crop, quality: 72 })
  record('poster/yt-' + n, {
    widths,
    fallback: '/m/poster/yt-' + n + '-fallback.jpg',
    ...probe(join(OUT, 'poster', 'yt-' + n + '-1280.webp')),
  })
}

console.log('reel posters + previews (9:16)')
const REEL_POSTER = {
  '01': 'reel-01.jpg', '02': 'reel-02.jpg', '03': 'reel-03.jpg',
  // The original Gallery.html paired reel 04 with Reel5.png and reel 05 with
  // Reel4.jpg. First-frame comparison confirmed that pairing is the correct
  // one, so the filenames -- not the pairing -- were what was wrong.
  '04': 'reel-04.png', '05': 'reel-05.jpg',
  '06': 'reel-06.jpg', '07': 'reel-07.jpg', '08': 'reel-08.jpg',
}
for (const [n, posterFile] of Object.entries(REEL_POSTER)) {
  const poster = join(ROOT, 'media', 'video', 'reels', posterFile)
  const { width } = probe(poster)
  const widths = [360, 720].filter((w) => w <= width * 1.02)
  for (const w of widths) {
    image(poster, join(OUT, 'reel', 'reel-' + n + '-' + w + '.webp'), w, { quality: 78 })
  }
  image(poster, join(OUT, 'reel', 'reel-' + n + '-fallback.jpg'), Math.min(720, width), { quality: 74 })

  const video = join(ROOT, 'media', 'video', 'reels', 'reel-' + n + '.mp4')
  preview(video, join(OUT, 'reel', 'reel-' + n + '-preview.mp4'))
  record('reel/reel-' + n, {
    widths,
    fallback: '/m/reel/reel-' + n + '-fallback.jpg',
    ...probe(join(OUT, 'reel', 'reel-' + n + '-' + last(widths) + '.webp')),
  })
}

/*
 * Please.tn posters.
 *
 * One real frame per playable video, pulled from that video's own YouTube
 * thumbnail: the true-aspect `oar*.jpg` for vertical work, `maxresdefault`
 * for horizontal. Nothing is cropped or padded here — a 9:16 advertisement
 * keeps its 9:16 poster, which is what lets the player, the playlist thumbnail
 * and the listing all reserve the right box before the file arrives.
 *
 * Add a name here after dropping <name>.jpg into media/video/please/.
 */
console.log('please.tn posters')
const PLEASE = [
  'padel-01', 'padel-02', 'padel-03', 'padel-04',
  'frigotechnique-01',
  'movenpick-01',
  'safari-01', 'safari-02', 'safari-03', 'safari-04',
  // Castrol's poster is the Vimeo frame, because the Vimeo upload is what
  // plays: its YouTube original is blocked worldwide.
  'castrol-01',
  'nociceptol-01', 'nociceptol-02', 'nociceptol-03', 'nociceptol-04',
  'nociceptol-05', 'nociceptol-06', 'nociceptol-07',
  'avene-event-01',
  'derma-padella-01', 'derma-padella-02',
  'bouchee-fine-01',
  'avene-reels-01', 'avene-reels-02',
]
for (const name of PLEASE) {
  const src = join(ROOT, 'media', 'video', 'please', name + '.jpg')
  const { width, height } = probe(src)
  const portrait = height > width
  const widths = (portrait ? [360, 720, 1080] : [640, 1280]).filter((w) => w <= width * 1.02)
  for (const w of widths) {
    image(src, join(OUT, 'please', name + '-' + w + '.webp'), w, { quality: 76 })
  }
  image(src, join(OUT, 'please', name + '-fallback.jpg'), Math.min(portrait ? 720 : 1280, width), {
    quality: 72,
  })
  record('please/' + name, {
    widths,
    fallback: '/m/please/' + name + '-fallback.jpg',
    ...probe(join(OUT, 'please', name + '-' + last(widths) + '.webp')),
  })
}

console.log('portrait')
{
  const src = join(ROOT, 'media', 'portrait', 'omar-bougamha.jpeg')
  // Portrait crop out of the landscape source, framed on the subject.
  const crop = 'crop=ih*0.62:ih:(iw-ih*0.62)/2:0'
  const widths = [480, 800, 1200]
  for (const w of widths) {
    image(src, join(OUT, 'portrait', 'omar-' + w + '.webp'), w, { crop, quality: 82 })
  }
  image(src, join(OUT, 'portrait', 'omar-fallback.jpg'), 800, { crop, quality: 78 })
  record('portrait/omar', {
    widths,
    fallback: '/m/portrait/omar-fallback.jpg',
    ...probe(join(OUT, 'portrait', 'omar-800.webp')),
  })
}

writeFileSync(join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n')

const generated = [
  '/**',
  ' * GENERATED by scripts/build-media.mjs -- do not edit by hand.',
  ' * Run `npm run media` after adding or replacing files in media/.',
  ' *',
  ' * Holds the real intrinsic dimensions and available widths of every',
  ' * derivative, so project files only supply what a human knows: which image,',
  ' * and what it shows.',
  ' */',
  'export interface MediaEntry {',
  '  widths: readonly number[]',
  '  fallback: string',
  '  width: number',
  '  height: number',
  '}',
  '',
  'export const mediaManifest = ' + JSON.stringify(manifest, null, 2) +
    ' as const satisfies Record<string, MediaEntry>',
  '',
  'export type MediaKey = keyof typeof mediaManifest',
  '',
].join('\n')
writeFileSync(join(ROOT, 'content', 'media-manifest.ts'), generated)
console.log('\nwrote public/m/manifest.json and content/media-manifest.ts')
