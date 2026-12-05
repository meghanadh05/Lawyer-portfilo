import { readdir, readFile, writeFile } from 'node:fs/promises'
import { extname, join } from 'node:path'

const palette = ['#111111', '#FFFFFF', '#E7E4DF', '#1F6F6B', '#55524D']
const paletteRgb = palette.map((hex) => [
  Number.parseInt(hex.slice(1, 3), 16),
  Number.parseInt(hex.slice(3, 5), 16),
  Number.parseInt(hex.slice(5, 7), 16),
])
const roots = ['app', 'components']
const extensions = new Set(['.css', '.js', '.jsx'])
const checkOnly = process.argv.includes('--check')

function nearest([r, g, b]) {
  const chroma = Math.max(r, g, b) - Math.min(r, g, b)
  if (chroma > 35) return paletteRgb[3]
  return paletteRgb.reduce((best, candidate) => {
    const distance = candidate.reduce((sum, value, index) => sum + (value - [r, g, b][index]) ** 2, 0)
    return distance < best.distance ? { color: candidate, distance } : best
  }, { color: paletteRgb[0], distance: Number.POSITIVE_INFINITY }).color
}

function hex([r, g, b]) {
  return `#${[r, g, b].map((value) => value.toString(16).padStart(2, '0')).join('')}`.toUpperCase()
}

function normalizeHex(token) {
  const raw = token.slice(1)
  const expanded = raw.length <= 4 ? [...raw].map((digit) => digit.repeat(2)).join('') : raw
  const base = expanded.slice(0, 6)
  const alpha = expanded.slice(6)
  const rgb = [0, 2, 4].map((index) => Number.parseInt(base.slice(index, index + 2), 16))
  return `${hex(nearest(rgb))}${alpha.toUpperCase()}`
}

function normalize(source) {
  return source
    .replace(/rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})(\s*,\s*([\d.]+))?\s*\)/gi, (_, r, g, b, alphaPart, alpha) => {
      const [nr, ng, nb] = nearest([Number(r), Number(g), Number(b)])
      return alphaPart ? `rgba(${nr},${ng},${nb},${alpha})` : hex([nr, ng, nb])
    })
    .replace(/#[0-9a-f]{3,8}\b/gi, normalizeHex)
    .replace(/(?<![-\w])black(?![-\w])/gi, '#111111')
    .replace(/(?<![-\w])white(?![-\w])/gi, '#FFFFFF')
}

async function files(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const nested = await Promise.all(entries.map((entry) => {
    const path = join(directory, entry.name)
    return entry.isDirectory() ? files(path) : [path]
  }))
  return nested.flat()
}

let changed = 0
for (const root of roots) {
  for (const path of await files(root)) {
    if (!extensions.has(extname(path))) continue
    const source = await readFile(path, 'utf8')
    const normalized = normalize(source)
    if (source === normalized) continue
    changed += 1
    if (!checkOnly) await writeFile(path, normalized)
    else process.stderr.write(`${path}\n`)
  }
}

if (checkOnly && changed) {
  process.stderr.write(`Palette violations found in ${changed} file(s).\n`)
  process.exitCode = 1
} else {
  process.stdout.write(checkOnly ? 'Palette check passed.\n' : `Normalized ${changed} file(s).\n`)
}
