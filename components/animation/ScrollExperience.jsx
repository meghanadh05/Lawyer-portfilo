'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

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

      if (reduced) {
        return
      }

      const playHeroIntro = () => gsap.timeline()
        .to(sceneState, { heroIntro: 1, duration: 0.82, ease: 'power2.inOut' }, 0)
        .fromTo('.hero-topline', { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: 0.55 }, 0)
        .fromTo('.hero-title .reveal', { opacity: 0, y: 38, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.78, stagger: 0.17, ease: 'power3.out' }, 0.12)
        .fromTo('.hero-kicker, .hero-copy, .hero-actions', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power2.out' }, 0.24)
        .fromTo('.system-caption, .scroll-prompt', { opacity: 0 }, { opacity: 1, duration: 0.45, stagger: 0.1 }, 0.42)
      onPreloaderComplete = () => playHeroIntro()
      if (window.__lawPortfolioPreloaderDone || !document.querySelector('.preloader')) playHeroIntro()
      else window.addEventListener('law-portfolio:preloader-complete', onPreloaderComplete, { once: true })

      gsap.utils.toArray('.section-intro, .evolution-step, .contact-layout, [data-reveal]').forEach((element) => {
        gsap.fromTo(element, { opacity: 0, y: 32 }, {
          opacity: 1, y: 0, duration: 0.75, ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 84%', once: true },
        })
      })

      ScrollTrigger.refresh()
    })
    return () => {
      context.revert()
      window.removeEventListener('law-portfolio:preloader-complete', onPreloaderComplete)
    }
  }, [])
  return null
}
