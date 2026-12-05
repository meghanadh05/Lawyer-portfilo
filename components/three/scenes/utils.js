import * as THREE from 'three'

export const NEON = '#2f80ff'
export const CYAN = '#3ddcff'
export const ORANGE = '#ff6a1f'
export const INK = '#05070d'

export const clamp01 = (x) => Math.min(1, Math.max(0, x))
export const sm = (x) => { x = clamp01(x); return x * x * (3 - 2 * x) }
export const lerp = THREE.MathUtils.lerp
export const damp = (cur, target, lambda, dt) => cur + (target - cur) * (1 - Math.exp(-lambda * dt))
export const R = (i, s = 0) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x) }

// Rounded rectangle geometry with 0..1 UVs (so it can carry a canvas texture).
export function roundedPlane(w, h, r, seg = 8) {
  const s = new THREE.Shape()
  const x = -w / 2, y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y)
  const g = new THREE.ShapeGeometry(s, seg)
  const p = g.attributes.position, uv = g.attributes.uv
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - x) / w, (p.getY(i) - y) / h)
  return g
}

// A canvas-backed texture you can redraw. `draw(ctx, w, h, arg)`.
export function makeCanvasTexture(w, h, draw) {
  const canvas = document.createElement('canvas')
  canvas.width = w; canvas.height = h
  const ctx = canvas.getContext('2d')
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  const redraw = (arg) => { ctx.clearRect(0, 0, w, h); draw(ctx, w, h, arg); tex.needsUpdate = true }
  redraw()
  return { tex, redraw }
}

export function rrect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath()
}

export const FONT = '"Manrope Variable","Manrope",system-ui,sans-serif'
export const MONO = '"DM Mono",ui-monospace,monospace'
