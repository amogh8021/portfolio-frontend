import { motion, useReducedMotion, useSpring } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import { useState } from 'react'

export function Explore() {
  const reduce = useReducedMotion()
  const x = useSpring(0, { stiffness: 270, damping: 24 })
  const y = useSpring(0, { stiffness: 270, damping: 24 })
  return <motion.a className="primary" href="#work" style={{ x, y }}
    onPointerMove={event => {
      if (reduce || event.pointerType !== 'mouse') return
      const box = event.currentTarget.getBoundingClientRect()
      x.set((event.clientX - box.left - box.width / 2) * .065)
      y.set((event.clientY - box.top - box.height / 2) * .12)
    }}
    onPointerLeave={() => { x.set(0); y.set(0) }}>
    Explore projects <ArrowDown size={17}/>
  </motion.a>
}

export function DownloadLink({ url, plain }: { url: string; plain: boolean }) {
  const [count, setCount] = useState(0)
  const reduce = useReducedMotion()
  return <a href={url} download onClick={() => setCount(value => value + 1)}>
    Download PDF
    <motion.span key={count} style={{ display: 'inline-flex' }}
      animate={count && !reduce && !plain ? { y: [0, 5, 0] } : {}}
      transition={{ duration: .32 }}><Download size={15}/></motion.span>
  </a>
}
