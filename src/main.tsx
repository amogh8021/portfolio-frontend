import { motion, MotionConfig } from 'framer-motion'
import { DownloadLink, Explore } from './Feedback'
import SpotlightCard from './SpotlightCard'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Command, Github, Mail, Search, X } from 'lucide-react'
import { Architecture, Notes, Pulse } from './Interactions'
import { email, github, layers, linkedin, projects, resumes } from './data'
import { usePortfolioMotion } from './Motion'
import './style.css'
import './motion.css'

const recruiter = /^\/recruiter\/?$/.test(location.pathname)
const home = recruiter ? '/classic.html' : ''
const anchor = (id: string) => home + '#' + id
const categories = ['All', ...new Set(projects.flatMap(project => project.categories))]

function Palette({ dialog }: { dialog: React.RefObject<HTMLDialogElement | null> }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const links = [
    { name: 'Selected work', url: anchor('work') }, { name: 'Engineering architecture', url: anchor('architecture') },
    { name: 'Recruiter view', url: '/recruiter' }, { name: 'Contact Amogh', url: anchor('contact') },
    { name: email, url: 'mailto:' + email },
    ...projects.map(p => ({ name: p.name + ' · ' + p.label, url: anchor(p.id) })),
    ...resumes.flatMap(r => r.url ? [{ name: 'Download ' + r.name + ' résumé', url: r.url, download: true }] : []),
  ] satisfies { name: string; url: string; download?: boolean }[]
  const results = links.filter(link => link.name.toLowerCase().includes(query.trim().toLowerCase()))
  useEffect(() => {
    const handle = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (dialog.current?.open) dialog.current.close()
        else { dialog.current?.showModal(); input.current?.focus() }
      }
    }
    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  }, [dialog])
  return <dialog ref={dialog} aria-label="Command palette" onClose={() => { setQuery(''); setActive(0) }} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }}>
    <div className="search"><Search size={19}/><input ref={input} aria-label="Search portfolio" placeholder="Search projects, sections, and résumés…" value={query} onChange={e => { setQuery(e.target.value); setActive(0) }} onKeyDown={e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        setActive(i => Math.max(0, Math.min(results.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1))))
      }
      if (e.key === 'Enter') document.getElementById('command-' + active)?.click()
    }}/><button className="quiet" aria-label="Close search" onClick={() => dialog.current?.close()}><X size={19}/></button></div>
    <div className="search-results">{results.length ? results.map((link, i) => <a key={link.name} id={'command-' + i} className={i === active ? 'highlight' : ''} href={link.url} download={'download' in link ? true : undefined} onClick={() => {
      dialog.current?.close()
      if (link.url.startsWith('#')) window.dispatchEvent(new CustomEvent('portfolio:navigate', { detail: link.url }))
    }}>{link.name}<ArrowRight size={16}/></a>) : <p>No matching results.</p>}</div>
  </dialog>
}

function ResumeList() {
  return <div className="resume-list">{resumes.map(r => <div key={r.name}><strong>{r.name}</strong>{r.url ? <div className="actions"><a href={r.url} target="_blank" rel="noreferrer">View PDF <ArrowUpRight size={15}/></a><DownloadLink url={r.url} plain={recruiter}/></div> : <small>Available on request</small>}</div>)}</div>
}

function Contact() {
  const endpoint = import.meta.env.VITE_CONTACT_API_URL ?? 'https://portfolio-backend1-u4ay.onrender.com/api/contact'
  const [copied, setCopied] = useState(false)
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setCopied(true) }
    catch { setCopied(false) }
  }
  const [status, setStatus] = useState('')
  const [pending, setPending] = useState(false)
  const submitting = useRef(false)
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!endpoint || submitting.current) return
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (Object.values(data).some(value => !String(value).trim())) { setStatus('Fill in each field before sending.'); return }
    submitting.current = true
    setPending(true)
    setStatus('Sending…')
    try {
      const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), signal: AbortSignal.timeout(12000) })
      if (!response.ok) throw new Error('Contact request failed')
      form.reset()
      setStatus('Message accepted by the contact service.')
    } catch { setStatus('Sending failed. Please retry or contact me by email.') }
    finally { submitting.current = false; setPending(false) }
  }
  return <section id="contact" className="section contact"><p className="eyebrow">CONTACT</p><h2>Let’s build something.</h2><p>Open to internships and entry-level software engineering roles.</p><div className="actions"><a className="primary" href={'mailto:' + email}><Mail size={17}/>{email}</a><button className="secondary" onClick={copyEmail}>{copied ? 'Email copied' : 'Copy email'}</button><span className="visually-hidden" role="status">{copied ? 'Email address copied to clipboard.' : ''}</span><motion.a whileHover={{ y: -3 }} href={github}>GitHub <ArrowUpRight size={16}/></motion.a><motion.a whileHover={{ y: -3 }} href={linkedin}>LinkedIn <ArrowUpRight size={16}/></motion.a></div>
    {endpoint && <form onSubmit={submit}><label>Name<input name="name" autoComplete="name" required maxLength={100}/></label><label>Email<input name="email" type="email" autoComplete="email" required maxLength={254}/></label><label>Message<textarea name="message" required maxLength={3000}/></label><button className="primary" disabled={pending}>Send message</button><motion.p role="status" animate={{ color: pending ? "#afb1a6" : "#e4fa82" }}>{status}</motion.p></form>}
  </section>
}

function ProjectFlow({ id }: { id: string }) {
  const paths: Record<string, [string, string, string]> = {
    bookstore: ['Catalog & cart', 'Spring Boot API', 'Orders & payment'],
    poshansetu: ['Parent · Worker · Admin', 'Role-based API', 'ML services'],
  }
  const path = paths[id]
  if (!path) return null
  return <ol className={'project-flow flow-' + id} aria-label="Project architecture">{path.map(node => <li key={node}>{node}</li>)}</ol>
}

function CaseStudy({ project }: { project: typeof projects[number] }) {
  return <motion.details layout="position" transition={{ type: "spring", stiffness: 310, damping: 32 }} id={project.id} className="case-study"><summary><motion.div whileHover={{ x: 6 }}><h3>{project.name}</h3><p>{project.label}</p></motion.div><ArrowDownRight size={23}/></summary>
    <div className="study-body"><p className="eyebrow">{project.stack}</p><ProjectFlow id={project.id}/><dl><dt>Problem</dt><dd>{project.problem}</dd><dt>Architecture & implementation</dt><dd>{project.design}</dd><dt>Security</dt><dd>{project.security}</dd><dt>Engineering takeaway</dt><dd>{project.lesson}</dd></dl>
      {project.source && <a href={project.source}>Source repository <ArrowUpRight size={16}/></a>}
      {project.id === 'notes' && <Notes/>}
    </div>
  </motion.details>
}

function Work() {
  const [filter, setFilter] = useState('All')
  useEffect(() => {
    function reveal(hash: string) {
      const id = hash.slice(1)
      if (!projects.some(project => project.id === id)) return
      setFilter('All')
      requestAnimationFrame(() => {
        const target = document.getElementById(id)
        if (target instanceof HTMLDetailsElement) { target.open = true; target.scrollIntoView() }
      })
    }
    const onHash = () => reveal(location.hash)
    const onNavigate = (event: Event) => reveal((event as CustomEvent<string>).detail)
    onHash()
    window.addEventListener('hashchange', onHash)
    window.addEventListener('portfolio:navigate', onNavigate)
    return () => { window.removeEventListener('hashchange', onHash); window.removeEventListener('portfolio:navigate', onNavigate) }
  }, [])
  return <section id="work" className="section">
    <div className="section-title"><p className="eyebrow">SELECTED WORK</p><h2>Software in practice.</h2></div>
    <SpotlightCard className="feature" spotlightColor="#d8f080" intensity={.18} spotlightSize={385} borderGlow={.3} grain={0}><div className="feature-copy"><p className="eyebrow">FLAGSHIP PROJECT</p><h3>Pulse<span>.</span></h3><p className="feature-sub">API monitoring &amp; rate limiting</p><p>Explore what happens when a health check fails, an incident opens, and an endpoint recovers.</p><a href="#pulse">Read the case study <ArrowRight size={17}/></a></div><Pulse/></SpotlightCard>
    <div className="filter" aria-label="Filter projects">{categories.map(category => <button key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}</div>
    {projects.filter(p => filter === 'All' || p.categories.includes(filter)).map(p => <CaseStudy key={p.id} project={p}/>)}
  </section>
}

function Recruiter() {
  return <main id="main" className="recruiter"><p className="eyebrow">RECRUITER VIEW</p><h1>Amogh Shrivastav</h1><p className="intro">Full-stack developer and computer science student building React interfaces, Spring Boot services, and Node.js APIs. Open to internships, entry-level roles, and relocation.</p>
    <div className="actions"><a className="primary" href={'mailto:' + email}>Email Amogh <ArrowUpRight size={16}/></a><a href={github}>GitHub <ArrowUpRight size={16}/></a><a href={linkedin}>LinkedIn <ArrowUpRight size={16}/></a><button className="secondary print" onClick={() => print()}>Print profile</button></div>
    <section id="resumes"><h2>Résumés</h2><ResumeList/></section>
    <section><h2>Technical skills</h2><dl>{layers.map(l => <div key={l.name}><dt>{l.name}</dt><dd>{l.stack}</dd></div>)}</dl></section>
    <section><h2>Selected projects</h2>{projects.map(p => <div className="recruiter-project" key={p.id}><h3><a href={'/classic.html#' + p.id}>{p.name} <ArrowUpRight size={16}/></a></h3><p>{p.label} · {p.stack}</p>{p.source && <a href={p.source}>Source repository <ArrowUpRight size={14}/></a>}</div>)}</section>
    <section><h2>Education</h2><p>B.Tech, Computer Science Engineering · 2023–2027 · CGPA 7.5/10</p><p>Malout Institute of Management and Information Technology, affiliated with I.K. Gujral Punjab Technical University.</p><p>Currently learning advanced MERN and Generative AI through AccioJob.</p></section>
  </main>
}

function PortfolioMotion() {
  usePortfolioMotion()
  return null
}

function SectionNavigation() {
  const [active, setActive] = useState('')
  useEffect(() => {
    if (recruiter) return
    const ids = ['work', 'architecture', 'about']
    const visible = new Set<string>()
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target.id)
        else visible.delete(entry.target.id)
      }
      setActive(ids.find(id => visible.has(id)) ?? '')
    }, { rootMargin: '-17% 0px -60% 0px' })
    for (const id of ids) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])
  return <nav aria-label="Main navigation">{['Work', 'Architecture', 'About'].map(label => {
    const id = label.toLowerCase()
    return <a key={id} href={anchor(id)} aria-current={active === id ? 'location' : undefined}>{label}</a>
  })}</nav>
}

function App() {
  const dialog = useRef<HTMLDialogElement>(null)
  const menu = useRef<HTMLDetailsElement>(null)
  return <><a className="skip" href="#main">Skip to content</a>
    <header className="header"><div className="shell header-row"><a className="brand" href="/"><img src="/mark.svg" alt="" width="31" height="31"/>Amogh Shrivastav</a>
      <SectionNavigation/>
      <div className="header-actions"><button className="shortcut" aria-label="Open command palette" onClick={() => dialog.current?.showModal()}><Command size={15}/> K</button><a className="secondary recruiter-link" href={recruiter ? '/' : '/recruiter'}>{recruiter ? 'Portfolio' : 'Recruiter view'} <ArrowUpRight size={15}/></a>
      <details className="mobile-menu" ref={menu}><summary>Menu</summary><motion.div>{['work','architecture','about','resumes','contact'].map(id => <a key={id} href={anchor(id)} onClick={() => { if (menu.current) menu.current.open = false }}>{id}</a>)}</motion.div></details></div>
    </div></header>
    {recruiter ? <Recruiter/> : <main id="main" className="shell">
      <section className="hero"><div className="hero-copy"><p className="eyebrow availability"><i className="dot"/> OPEN TO OPPORTUNITIES</p><h1><span className="hero-line"><span>I build</span></span>{' '}<span className="hero-line"><span>across the <em>stack.</em></span></span></h1><p className="hero-intro">I’m Amogh, a full-stack developer working with React and Java backends, and learning MERN and Generative AI.</p><div className="actions"><Explore/><a className="secondary" href="#resumes">View résumés <ArrowUpRight size={17}/></a></div></div><Architecture hero/></section>
      <PortfolioMotion/><Work/>
      <section id="architecture" className="section"><p className="eyebrow">ENGINEERING ARCHITECTURE</p><h2>Follow the request.</h2><p>Explore what each layer does as a request moves from the browser to the database.</p><Architecture/></section>
      <section id="about" className="section about"><div><p className="eyebrow">ABOUT</p><h2>Amogh Shrivastav</h2><p>I’m a computer science student interested in backend architecture, full-stack development, and open source. I’m building on my Java experience while studying MERN and Generative AI through AccioJob.</p><a href={github}><Github size={17}/> Public repositories <ArrowUpRight size={16}/></a></div><div className="timeline"><h3>Education &amp; open source</h3><p><strong>2023–2027</strong> · B.Tech in Computer Science Engineering, Malout Institute of Management and Information Technology, affiliated with IKGPTU. CGPA 7.5/10.</p><p><strong>SmartCityApp</strong> · Contributed a Maven compiler configuration fix for Java 21 and verified the containerized build with Docker Compose.</p><p><strong>Current study</strong> · Advanced MERN, LLM applications, embeddings, vector databases, and retrieval-augmented generation.</p></div></section>
      <section id="resumes" className="section"><p className="eyebrow">RECRUITER RESOURCES</p><h2>Résumés.</h2><ResumeList/></section>
      <Contact/>
    </main>}
    <footer className="shell footer"><span>Amogh Shrivastav</span><a href={'mailto:' + email}>{email}</a></footer><Palette dialog={dialog}/></>
}
createRoot(document.getElementById('root')!).render(<MotionConfig reducedMotion="user"><App/></MotionConfig>)
