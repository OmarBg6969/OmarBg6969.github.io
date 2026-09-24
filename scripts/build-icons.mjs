/**
 * Renders public/apple-touch-icon.png from the same aperture mark as
 * public/favicon.svg. Written as raw pixels so the build has no image-library
 * dependency; iOS needs a real PNG and will not take the SVG.
 *
 * Run with: node scripts/build-icons.mjs
 */
import { deflateSync } from 'node:zlib'
import { writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)))
const SIZE = 180
const SCALE = 4 // supersample, then average down for clean edges
const N = SIZE * SCALE

const GROUND = [0x0a, 0x0a, 0x0c]
const MARK = [0xf1, 0xee, 0xe8]

const hi = new Float32Array(N * N) // coverage of the mark, 0..1

const cx = N / 2
const cy = N / 2

/** Signed distance to a circle's stroke. */
function ring(x, y, r, width) {
  const d = Math.abs(Math.hypot(x - cx, y - cy) - r)
  return d <= width / 2 ? 1 : 0
}

/** Signed distance to a line segment's stroke. */
function segment(x, y, ax, ay, bx, by, width) {
  const vx = bx - ax
  const vy = by - ay
  const wx = x - ax
  const wy = y - ay
  const t = Math.max(0, Math.min(1, (wx * vx + wy * vy) / (vx * vx + vy * vy)))
  const d = Math.hypot(x - (ax + t * vx), y - (ay + t * vy))
  return d <= width / 2 ? 1 : 0
}

// Hexagon vertices, matching the favicon's blade lines.
const R_HEX = 0.2625 * N
const hex = Array.from({ length: 6 }, (_, i) => {
  const angle = (Math.PI / 3) * i - Math.PI / 2
  return [cx + R_HEX * Math.cos(angle), cy + R_HEX * Math.sin(angle)]
})

for (let y = 0; y < N; y++) {
  for (let x = 0; x < N; x++) {
    let v = ring(x, y, 0.2625 * N, 0.05 * N * 0.5)
    if (!v) v = ring(x, y, 0.08125 * N, 0.0375 * N * 0.5)
    if (!v) {
      for (let i = 0; i < 6 && !v; i++) {
        const a = hex[i]
        const b = hex[(i + 1) % 6]
        v = segment(x, y, a[0], a[1], b[0], b[1], 0.028 * N * 0.5) * 0.65
      }
    }
    hi[y * N + x] = v
  }
}

// Average down to the final size and composite over the ground colour.
const raw = Buffer.alloc(SIZE * (SIZE * 3 + 1))
for (let y = 0; y < SIZE; y++) {
  raw[y * (SIZE * 3 + 1)] = 0 // PNG filter type: none
  for (let x = 0; x < SIZE; x++) {
    let sum = 0
    for (let sy = 0; sy < SCALE; sy++) {
      for (let sx = 0; sx < SCALE; sx++) {
        sum += hi[(y * SCALE + sy) * N + (x * SCALE + sx)]
      }
    }
    const a = sum / (SCALE * SCALE)
    const o = y * (SIZE * 3 + 1) + 1 + x * 3
    for (let c = 0; c < 3; c++) {
      raw[o + c] = Math.round(GROUND[c] * (1 - a) + MARK[c] * a)
    }
  }
}

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})
const crc32 = (buf) => {
  let c = 0xffffffff
  for (const byte of buf) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const length = Buffer.alloc(4)
  length.writeUInt32BE(data.length)
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body))
  return Buffer.concat([length, body, crc])
}

const ihdr = Buffer.alloc(13)
ihdr.writeUInt32BE(SIZE, 0)
ihdr.writeUInt32BE(SIZE, 4)
ihdr[8] = 8 // bit depth
ihdr[9] = 2 // colour type: truecolour
ihdr[10] = 0
ihdr[11] = 0
ihdr[12] = 0

const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk('IHDR', ihdr),
  chunk('IDAT', deflateSync(raw, { level: 9 })),
  chunk('IEND', Buffer.alloc(0)),
])

const out = join(ROOT, 'public', 'apple-touch-icon.png')
writeFileSync(out, png)
console.log(`wrote public/apple-touch-icon.png (${(png.length / 1024).toFixed(1)}KB)`)
