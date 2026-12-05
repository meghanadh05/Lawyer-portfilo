'use client'

import { useEffect, useRef } from 'react'

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const lerp = (a, b, t) => a + (b - a) * t
const segment = (t, [a, b]) => clamp((t - a) / (b - a))
const easeOut = (t) => 1 - (1 - t) ** 3
const easeInOut = (t) => t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2
const easeHeavy = (t) => t < 0.5 ? 16 * t ** 5 : 1 - (-2 * t + 2) ** 5 / 2

function roundedRect(x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2)
  return `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}z`
}

export default function Preloader() {
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const site = document.querySelector('main')
    const previousOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    if (site) {
      site.inert = true
      site.setAttribute('aria-hidden', 'true')
    }

    const cam = root.querySelector('.lp-cam')
    const rig = root.querySelector('.lp-rig')
    const lid = root.querySelector('.lp-lid')
    const deck = root.querySelector('.lp-deck-art')
    const skip = root.querySelector('.lp-skip')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0, guard = 0, active = true, t = 0, last = 0, waited = 0, rate = 1, boost = 1
    let mx = 0, my = 0, ox = 0, oy = 0
    let W = 0, H = 0, D = 0, SW = 0, SH = 0, scale = 0, target = 0
    const BZ = 14, BASE = 12, YT = 5, P = 1800
    const timeline = { in: [0, 700], open: [500, 2450], lit: [1500, 2500], dolly: [2300, 3400], fade: [3400, 4000] }

    const finish = () => {
      if (!active) return
      active = false
      cancelAnimationFrame(raf)
      clearTimeout(guard)
      root.classList.add('lp-finished')
      document.documentElement.style.overflow = previousOverflow
      if (site) {
        site.inert = false
        site.removeAttribute('aria-hidden')
      }
      window.__lawPortfolioPreloaderDone = true
      root.dispatchEvent(new CustomEvent('law-portfolio:preloader-complete', { bubbles: true }))
    }

    if (reduced) {
      finish()
      return () => { document.documentElement.style.overflow = previousOverflow }
    }

    const hinge = (p) => {
      const a = 0.76, over = 1.035
      if (p < a) return over * easeInOut(p / a)
      const q = (p - a) / (1 - a)
      return over + (1 - over) * (1 - Math.cos(q * Math.PI)) / 2
    }

    const buildDeck = () => {
      const f = (n) => +n.toFixed(1), gap = 3.2
      const kx = W * 0.075, kw = W * 0.85, ky = D * 0.11, kh = D * 0.46
      const rows = [
        [1.35, ...Array(12).fill(1), 1.35], [...Array(13).fill(1), 1.7],
        [1.5, ...Array(12).fill(1), 1.5], [1.8, ...Array(11).fill(1), 2.2],
        [2.3, ...Array(10).fill(1), 2.7], [1.3, 1.1, 1.3, 5.8, 1.3, 1.1, 1.1, 2.0]
      ]
      const rh = [0.62, 1, 1, 1, 1, 1], unit = (kh - gap * 5) / rh.reduce((a, b) => a + b)
      let keys = '', y = ky
      rows.forEach((row, i) => {
        const sum = row.reduce((a, b) => a + b), available = kw - gap * (row.length - 1), height = rh[i] * unit
        let x = kx
        row.forEach((keyWidth) => {
          const width = keyWidth / sum * available
          keys += roundedRect(f(x), f(y), f(width), f(height), 2.5)
          x += width + gap
        })
        y += height + gap
      })
      const padW = W * 0.34, padH = D * 0.19, padX = (W - padW) / 2, padY = y + D * 0.05
      let speakers = ''
      for (let i = 0; i < 9; i++) {
        const yy = ky + 10 + i * 8
        speakers += `M${f(W * 0.018)} ${f(yy)}h${f(W * 0.03)}M${f(W * 0.952)} ${f(yy)}h${f(W * 0.03)}`
      }
      deck.setAttribute('viewBox', `0 0 ${f(W)} ${f(D)}`)
      deck.innerHTML = `<path d="${roundedRect(9, 20, W - 18, D - 29, 12)}" stroke="#FFFFFF30" stroke-width="1.5"/><path d="${roundedRect(W * 0.16, 6, W * 0.68, 8, 4)}" stroke="#FFFFFF90" stroke-width="1.5"/><path d="${speakers}" stroke="#FFFFFF70" stroke-width="1.4"/><path d="${keys}" stroke="#FFFFFFB0" stroke-width="1.2"/><path d="${roundedRect(padX, padY, padW, padH, 8)}" stroke="#FFFFFFD0" stroke-width="1.6"/>`
    }

    const layout = () => {
      const vw = window.innerWidth, vh = window.innerHeight, aspect = clamp(vw / vh, 1.3, 2)
      SW = 608
      SH = SW / aspect
      W = SW + 2 * BZ
      H = SH + 2 * BZ
      D = H + 6
      scale = Math.min(1.3, vw * 0.66 / (W * 1.16), vh * 0.64 / (H * 1.4))
      target = Math.max(vw / SW, vh / SH) * 1.004
      root.style.setProperty('--W', `${W}px`)
      root.style.setProperty('--H', `${H}px`)
      root.style.setProperty('--D', `${D}px`)
      root.style.setProperty('--bz', `${BZ}px`)
      root.style.setProperty('--b', `${BASE}px`)
      root.style.setProperty('--yt', `${YT}px`)
      cam.style.perspective = `${P}px`
      buildDeck()
    }

    const render = (time) => {
      ox += (mx - ox) * 0.06
      oy += (my - oy) * 0.06
      const appear = easeOut(segment(time, timeline.in))
      const opened = hinge(segment(time, timeline.open))
      const light = easeOut(segment(time, timeline.lit))
      const dolly = easeHeavy(segment(time, timeline.dolly))
      const fade = easeOut(segment(time, timeline.fade))
      const angle = lerp(-90, 10, opened), radians = angle * Math.PI / 180
      const cosine = Math.cos(radians), sine = Math.sin(radians)
      const freeY = (-H * Math.max(0, cosine) + BASE) / 2
      const freeZ = (D - H * Math.max(0, sine)) / 2
      const screenY = -H / 2 * cosine, screenZ = -H / 2 * sine
      const pivotY = lerp(freeY, screenY, dolly), pivotZ = lerp(freeZ, screenZ, dolly)
      const parallax = 1 - dolly
      const yaw = lerp(-30, 0, easeOut(segment(time, [0, 2200]))) + ox * 5 * parallax
      const freePitch = lerp(-36, -17, easeOut(segment(time, [0, 2400]))) - oy * 3 * parallax
      const pitch = lerp(freePitch, -angle, dolly)
      const effectiveScale = scale * Math.pow(target / scale, dolly) * Math.pow(1.3, fade)
      const z = lerp(-520, 0, appear) + P * (1 - scale / effectiveScale)
      rig.style.transform = `translate3d(0,0,${z}px) rotateX(${pitch}deg) rotateY(${yaw}deg) scale3d(${scale},${scale},${scale}) translate3d(0,${-pivotY}px,${-pivotZ}px)`
      lid.style.transform = `rotateX(${angle}deg)`
      cam.style.opacity = appear
      root.style.setProperty('--g', light)
      root.style.opacity = 1 - fade
    }

    const frame = (now) => {
      if (!active) return
      const dt = Math.min(now - last, 64)
      last = now
      rate += (boost - rate) * 0.2
      t += dt * rate
      if (t >= timeline.fade[0] && document.readyState !== 'complete' && waited < 4000) {
        t = timeline.fade[0]
        waited += dt
      }
      if (t >= 4000) return finish()
      render(t)
      raf = requestAnimationFrame(frame)
    }

    const fastForward = () => { boost = 4 }
    const pointerMove = (event) => {
      mx = (event.clientX / window.innerWidth - 0.5) * 2
      my = (event.clientY / window.innerHeight - 0.5) * 2
    }
    const resize = () => { if (active) { layout(); render(t) } }
    const keydown = (event) => { if (event.key === 'Escape') fastForward() }
    layout()
    render(0)
    last = performance.now()
    raf = requestAnimationFrame(frame)
    guard = window.setTimeout(finish, 12000)
    skip.addEventListener('click', fastForward)
    window.addEventListener('pointermove', pointerMove, { passive: true })
    window.addEventListener('resize', resize)
    window.addEventListener('keydown', keydown)

    return () => {
      active = false
      cancelAnimationFrame(raf)
      clearTimeout(guard)
      skip.removeEventListener('click', fastForward)
      window.removeEventListener('pointermove', pointerMove)
      window.removeEventListener('resize', resize)
      window.removeEventListener('keydown', keydown)
      document.documentElement.style.overflow = previousOverflow
      if (site) { site.inert = false; site.removeAttribute('aria-hidden') }
    }
  }, [])

  return <div className="preloader" ref={rootRef} role="status" aria-live="polite" aria-label="Loading the law firm portfolio">
    <button type="button" className="lp-skip">Skip</button>
    <div className="lp-cam">
      <div className="lp-rig">
        <div className="lp-laptop">
          <div className="lp-floor" />
          <div className="lp-deck-wrap"><div className="lp-deck"><svg className="lp-deck-art" fill="none" stroke="#FFFFFF" strokeLinejoin="round" strokeLinecap="round" preserveAspectRatio="none" /></div></div>
          <div className="lp-slab" />
          <div className="lp-side lp-side-left" /><div className="lp-side lp-side-right" />
          <div className="lp-lid">
            <div className="lp-face lp-front"><span className="lp-notch" /><div className="lp-screen"><span className="lp-law-emblem"><b aria-hidden="true">⚖</b><span>Your <i>&amp;</i> Firm</span><small>ADVOCATES &amp; LEGAL COUNSEL</small></span></div></div>
            <div className="lp-face lp-back"><span className="lp-law-mark" aria-hidden="true"><b>⚖</b><small>YLF</small></span></div>
            <div className="lp-edge lp-edge-left" /><div className="lp-edge lp-edge-right" /><div className="lp-edge lp-edge-top" />
          </div>
        </div>
      </div>
    </div>
  </div>
}
