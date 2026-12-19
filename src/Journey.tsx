import { useLayoutEffect, useRef } from 'react'

const chapters = ['Selected work', 'Architecture', 'About', 'Résumés', 'Contact']
const clamp = (v: number) => Math.max(0, Math.min(1, v))
function smooth(v: number) {
  const t = clamp(v)
  return t * t * (3 - 2 * t)
}

export function Journey({ selected }: { selected: number }) {
  const anchor = useRef<HTMLDivElement>(null)
  const rig = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const home = anchor.current!
    const node = rig.current!
    const panels = Array.from(node.querySelectorAll<HTMLElement>('.plane'))
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section'))
    const motion = matchMedia('(prefers-reduced-motion: no-preference)')
    let frame = 0
    // Keep layout measurements independent of the projected content. Each
    // section gets one camera pass, indexed by its untransformed document top.
    function draw() {
      frame = 0
      const rect = home.getBoundingClientRect()
      const h = innerHeight, w = innerWidth
      const tops = sections.slice(1).map(section => section.offsetTop - scrollY)
      const progress = tops.map((top, i) => {
        if (!motion.matches) return 0
        const start = Math.min(h * 1.55, i ? Infinity : top + scrollY - 32)
        return clamp((start - top) / (start - h * .14))
      })
      const first = progress[0]
      const align = smooth(first / .42)
      const originX = rect.left + rect.width / 2
      const originY = rect.top + rect.height / 2
      const x = originX + (w / 2 - originX) * align
      const y = originY + (h / 2 - originY) * align
      const size = Math.min(rect.width, rect.height) * .385 * (1 - align) + Math.min(w, h) * .46 * align
      node.style.transform = `translate3d(${x}px,${y}px,0)`
      node.style.setProperty('--board', size + 'px')
      node.dataset.stage = String(progress.filter(p => p >= .5).length)
      sections[0].style.setProperty('--depart', String(align))
      panels.forEach((panel, i) => {
        const p = progress[i]
        const n = i - 2
        const approach = smooth((p - .15) / .85)
        const open = smooth((p - .41) / .42)
        const appear = i ? smooth(p / .26) : 1
        const depth = 950 - 950 / (1 + approach * approach * (Math.max(w, h) / size * 1.85 - 1))
        const z = -n * size * .16 * (1 - align) + align * (depth - (1 - appear) * i * 290)
        const tilt = 58 * (1 - align) + (i ? 38 * (1 - appear) : 0) * align
        const roll = -37 * (1 - align) + align * (i % 2 ? -1 : 1) * (1 - approach) * 13
        const opacity = (1 - smooth((p - .88) / .12)) * (i ? Math.max(1 - smooth(first / .46), appear) : 1)
        panel.style.opacity = String(opacity)
        panel.style.visibility = opacity < .001 ? 'hidden' : 'visible'
        panel.style.transform = `translate3d(0,${n * .38 * size * (1 - align)}px,${z}px) rotateX(${tilt}deg) rotateZ(${roll}deg)`
        panel.style.setProperty('--hole', (open * 43) + '%')
        panel.style.setProperty('--face', String(align * (1 - smooth((p - .39) / .11))))
        panel.style.setProperty('--lit', String(align))
        const section = sections[i + 1]
        const reveal = motion.matches ? smooth((p - .48) / .48) : 1
        const scale = p < .42 ? 1 : .16 + .84 * reveal
        // Frame the first viewport of the chapter in the aperture, then
        // release it to natural document scrolling at the end of the pass.
        const focus = h * (.5 - .41 * scale)
        const shift = p < .42 ? 0 : (focus - tops[i]) * (1 - smooth((p - .78) / .22))
        // Keep long project lists behind the board until its rim clears the viewport.
        const crop = motion.matches && p > .42 && p < .86
          ? `inset(0 0 max(0px, calc(100% - ${h * (.94 + smooth((p - .65) / .21) * 2)}px)) 0)`
          : 'none'
        section.style.clipPath = crop
        section.style.setProperty('--zoom', String(scale))
        section.style.setProperty('--shift', shift + 'px')
        section.style.setProperty('--reveal', String(motion.matches ? smooth((p - .46) / .2) : 1))
      })
    }
    const intro = motion.matches && !location.hash && scrollY < 5 ? panels.map((panel, i) =>
      panel.animate([
        { translate: `${(i - 2) * 60}px ${-320 - i * 35}px`, rotate: 'y 78deg', opacity: 0 },
        { translate: '0 0', rotate: 'y 0deg', opacity: 1 },
      ], { duration: 1000, delay: (4 - i) * 95, easing: 'cubic-bezier(.16,.9,.24,1.08)', fill: 'backwards' })
    ) : []
    const interrupt = () => intro.forEach(animation => animation.cancel())
    window.addEventListener('scroll', interrupt, { once: true })
    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw) }
    const observer = new ResizeObserver(schedule)
    sections.forEach(section => observer.observe(section))
    motion.addEventListener('change', schedule)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    draw()
    return () => {
      cancelAnimationFrame(frame)
      interrupt()
      window.removeEventListener('scroll', interrupt)
      observer.disconnect()
      motion.removeEventListener('change', schedule)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])
  return <div className="scene" ref={anchor} aria-hidden="true">
    <div className="traveller" ref={rig}>
      <div className="assembly">{chapters.map((chapter, i) =>
        <div key={i} className={'plane ' + (selected === i ? 'active' : '')}>
          <span/><span/><span/><span/><i/><b>0{i + 1}</b>
          <strong><small>LAYER 0{i + 1}</small>{chapter}</strong>
          <svg className="traces" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth=".29">
            {[0,90,180,270].map(angle => <g key={angle} transform={`rotate(${angle} 50 50)`}>
              {[0,1,2,3].map(pin => <path key={pin} transform={`translate(${pin * 2} 0)`} d="M12 0V8L26 22V33L33 40"/>)}
              <path d="M42 0V9L48 15H66L76 5H85"/>
              <circle cx="85" cy="5" r="1.2"/><circle cx="33" cy="40" r="1"/>
            </g>)}
          </svg>
          <div className="aperture"/>
        </div>)}</div>
    </div>
  </div>
}
