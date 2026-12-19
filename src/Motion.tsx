import { useEffect } from 'react'

export function usePortfolioMotion() {
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: no-preference)')
    let cleanup: (() => void) | undefined
    let canceled = false
    let generation = 0
    async function setup() {
      const run = ++generation
      cleanup?.()
      if (!query.matches) return
      const modules = await Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')]).catch(() => null)
      if (!modules || canceled || generation !== run) return
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = modules
      gsap.registerPlugin(ScrollTrigger)
      const desktop = matchMedia('(min-width: 900px) and (pointer: fine)').matches
      const scroll = desktop ? new Lenis({
        lerp: .16,
        anchors: { duration: .65 },
        prevent: node => Boolean(node.closest('dialog')),
      }) : null
      const advance = (seconds: number) => scroll?.raf(seconds * 1000)
      if (scroll) {
        scroll.on('scroll', () => ScrollTrigger.update())
        gsap.ticker.add(advance)
      }
      const refresh = () => ScrollTrigger.refresh()
      const observer = new ResizeObserver(refresh)
      const main = document.querySelector('main')
      if (main) observer.observe(main)
      const context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('.filter, .architecture-buttons, .resume-list, .contact .actions').forEach(group => {
          gsap.from(group.children, {
            transformPerspective: 550, rotationX: -18, scale: .96, y: 10,
            stagger: .075, duration: .72, clearProps: 'transform', ease: 'back.out(1.6)',
            scrollTrigger: { trigger: group, start: 'top 96%', toggleActions: 'play none none reverse' },
          })
        })
        gsap.fromTo('.feature', { '--trace-progress': 0 }, {
          '--trace-progress': 1, ease: 'none', scrollTrigger: { trigger: '.feature', start: 'top 94%', end: 'top 25%', scrub: .45 },
        })
        if (desktop) {
          gsap.from('.monitor-content > svg', {
            immediateRender: false,
            clipPath: 'inset(0 75% 0 0)', duration: .8, ease: 'power3.out',
            clearProps: 'clipPath', scrollTrigger: { trigger: '.feature', start: 'top 90%', once: true },
          })
          gsap.fromTo('.feature-copy', { y: 12 }, { y: -12, ease: 'none',
            scrollTrigger: { trigger: '.feature', start: 'top bottom', end: 'bottom top', scrub: .35 },
          })
        }
        gsap.from('.timeline p', {
          x: -12, stagger: .14, duration: .65, ease: 'power3.out', clearProps: 'transform',
          scrollTrigger: { trigger: '.timeline', start: 'top 90%', once: true },
        })
      })
      cleanup = () => {
        observer.disconnect()
        gsap.ticker.remove(advance)
        scroll?.destroy()
        context.revert()
      }
    }
    void setup()
    query.addEventListener('change', setup)
    return () => { canceled = true; query.removeEventListener('change', setup); cleanup?.() }
  }, [])
}
