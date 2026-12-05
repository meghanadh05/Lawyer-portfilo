'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { sceneState } from '../lib/sceneState'

export default function ScrollExperience() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let onPreloaderComplete
    const context = gsap.context(() => {
      const header = document.querySelector('#site-header')
      ScrollTrigger.create({
        trigger: '#hero', start: 'top top', end: 'bottom top',
        onUpdate: (self) => header?.classList.toggle('header-glass', self.progress > 0.08),
      })

      // One continuous "stage" number tells the network which section it is in (0 hero … 7 contact).
      const scenes = gsap.utils.toArray('[data-scene]')
      let tops = []
      const measure = () => { tops = scenes.map((el) => el.getBoundingClientRect().top + window.scrollY) }
      const compute = () => {
        if (!tops.length) return
        const y = window.scrollY + window.innerHeight * 0.6
        let i = 0
        while (i < tops.length - 1 && tops[i + 1] <= y) i++
        if (i >= tops.length - 1) sceneState.stage = tops.length - 1
        else {
          const frac = (y - tops[i]) / (tops[i + 1] - tops[i])
          sceneState.stage = i + Math.min(1, Math.max(0, (frac - 0.55) / 0.45))
        }
      }
      ScrollTrigger.create({
        trigger: document.body, start: 'top top', end: 'bottom bottom',
        onRefresh: () => { measure(); compute() },
        onUpdate: (self) => { sceneState.progress = self.progress; compute() },
      })

      sceneState.reduced = reduced
      if (reduced) {
        sceneState.heroIntro = 1
        return
      }
      document.documentElement.classList.add('journey-motion-ready')

      const playHeroIntro = () => gsap.timeline()
        .to(sceneState, { heroIntro: 1, duration: 0.82, ease: 'power2.inOut' }, 0)
        .fromTo('.hero-topline', { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: 0.55 }, 0)
        .fromTo('.hero-title .reveal', { opacity: 0, y: 38, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.78, stagger: 0.17, ease: 'power3.out' }, 0.12)
        .fromTo('.hero-kicker, .hero-copy, .hero-actions', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power2.out' }, 0.24)
        .fromTo('.system-caption, .scroll-prompt', { opacity: 0 }, { opacity: 1, duration: 0.45, stagger: 0.1 }, 0.42)
      onPreloaderComplete = () => playHeroIntro()
      if (window.__iqlPreloaderDone || !document.querySelector('.preloader')) playHeroIntro()
      else window.addEventListener('iql:preloader-complete', onPreloaderComplete, { once: true })

      gsap.utils.toArray('.section-intro, .evolution-step, .contact-layout, [data-reveal]').forEach((element) => {
        gsap.fromTo(element, { opacity: 0, y: 32 }, {
          opacity: 1, y: 0, duration: 0.75, ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 84%', once: true },
        })
      })

      const journey = document.querySelector('.journey-stage')
      const journeyNodes = gsap.utils.toArray('.journey-node')
      const journeyPath = document.querySelector('.snake-progress')
      if (journey && journeyPath && window.matchMedia('(min-width: 681px)').matches) {
        const sequence = gsap.timeline({
          scrollTrigger: { trigger: journey, start: 'top top+=80', end: '+=2600', scrub: 1, pin: true, anticipatePin: 1 },
        })
        sequence.to(journeyPath, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0)
        journeyNodes.forEach((node, index) => {
          sequence.to(node, { opacity: 1, duration: 0.07, ease: 'none' }, index / journeyNodes.length * 0.91)
        })
      } else {
        gsap.fromTo(journeyPath, { strokeDashoffset: 1 }, {
          strokeDashoffset: 0, ease: 'none',
          scrollTrigger: { trigger: journey, start: 'top 72%', end: 'bottom 55%', scrub: 0.8 },
        })
        journeyNodes.forEach((node) => gsap.fromTo(node, { opacity: 0.24, x: -12 }, {
          opacity: 1, x: 0, duration: 0.55,
          scrollTrigger: { trigger: node, start: 'top 82%', once: true },
        }))
      }

      ScrollTrigger.refresh()
    })
    return () => {
      context.revert()
      window.removeEventListener('iql:preloader-complete', onPreloaderComplete)
      document.documentElement.classList.remove('journey-motion-ready')
    }
  }, [])

  useEffect(() => {
    const onPointer = (event) => {
      sceneState.pointerX = event.clientX / window.innerWidth * 2 - 1
      sceneState.pointerY = event.clientY / window.innerHeight * 2 - 1
    }
    window.addEventListener('pointermove', onPointer, { passive: true })
    return () => window.removeEventListener('pointermove', onPointer)
  }, [])

  return null
}
