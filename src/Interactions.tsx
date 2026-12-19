import { useState } from 'react'
import { Activity, ArrowDownRight, Blocks, Database, Globe, Layers3, Server } from 'lucide-react'
import { layers } from './data'
import { Journey } from './Journey'

export function Architecture({ hero = false }: { hero?: boolean }) {
  const [selected, setSelected] = useState(hero ? 2 : 0)
  const icons = [Globe, Activity, Blocks, Database, Server]
  const layer = layers[selected]
  const related = [
    [['Bookstore', 'bookstore'], ['PoshanSetu', 'poshansetu']],
    [['Pulse', 'pulse'], ['Notes API', 'notes']],
    [['Pulse', 'pulse'], ['Notes API', 'notes']],
    [['Bookstore', 'bookstore'], ['Notes API', 'notes']],
    [['Pulse', 'pulse'], ['Bookstore', 'bookstore']],
  ][selected]
  if (hero) return <div className="blueprint">
    <div className="blueprint-top"><span><Layers3 size={15}/> SYSTEM VIEW</span><span>EXPLODED STACK</span></div>
    <Journey selected={selected}/>
    <div className="blueprint-bottom">
      <div className="layer-buttons" aria-label="System layers">{layers.map((item, i) => { const Icon = icons[i]; return <button type="button" key={item.name} title={item.name} aria-label={item.name} aria-pressed={i === selected} onClick={() => setSelected(i)}><Icon size={17}/></button> })}</div>
      <div aria-live="polite"><strong>{layer.name}</strong><small>{layer.stack}</small></div>
    </div>
  </div>
  return <div className="architecture">
    <div className="architecture-buttons">{layers.map((item, i) => { const Icon = icons[i]; return <button key={item.name} aria-pressed={i === selected} onClick={() => setSelected(i)}><Icon size={20}/>{item.name}<ArrowDownRight size={15}/></button> })}</div>
    <div className="architecture-trace" aria-hidden="true"><span style={{ width: `${selected * 20 + 10}%` }}/></div>
    <div className="architecture-detail" key={layer.name} aria-live="polite"><p className="eyebrow">{layer.stack}</p><h3>{layer.name}</h3><p>{layer.detail}</p><div className="related-projects">{related.map(([label, id]) => <a key={id} href={'#' + id}>{label} <ArrowDownRight size={14}/></a>)}</div></div>
    <p className="learning-note"><strong>Currently learning</strong> · LLM applications, embeddings, vector databases, and retrieval-augmented generation.</p>
  </div>
}

const points = [
  '0,94 39,88 78,98 117,73 156,83 195,52 234,77 273,65 312,75 351,42 390,63 430,53',
  '0,94 39,88 78,98 117,73 156,83 195,52 234,77 273,65 312,75 351,42 390,121 430,145',
  '0,94 39,88 78,98 117,73 156,83 195,52 234,77 273,65 312,120 351,145 390,81 430,53',
]
const scenarios = [
  { status: 'Operational', code: '200 OK', event: 'Health check passed. No open incidents.' },
  { status: 'Incident open', code: '503 Unavailable', event: 'Two failed checks reached the threshold. An incident opened and an example alert was recorded.' },
  { status: 'Recovered', code: '200 OK', event: 'The next health check passed. The incident closed and a recovery event was recorded.' },
]
export function Pulse() {
  const [stage, setStage] = useState(0)
  const current = scenarios[stage]
  return <div className={'monitor stage-' + stage}>
    <div className="monitor-head"><span><Activity size={17}/> Pulse monitor</span><span className="eyebrow">LOCAL SIMULATION</span></div>
    <div className="monitor-content">
      <div className="monitor-state"><strong><i className="dot"/> {current.status}</strong><code>{current.code}</code></div>
      <svg viewBox="0 0 430 160" role="img" aria-label={'Illustrative health-check trace. ' + current.status}>
        <defs><pattern id="grid" width="39" height="32" patternUnits="userSpaceOnUse"><path d="M 39 0 H 0 V 32" fill="none" stroke="#34382e"/></pattern><linearGradient id="chart-fill" x2="0" y2="1"><stop stopColor="currentColor" stopOpacity=".24"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/></linearGradient></defs>
        <rect width="430" height="160" fill="url(#grid)"/><polygon points={'0,160 ' + points[stage] + ' 430,160'} fill="url(#chart-fill)"/><polyline key={stage} className="chart-trace" pathLength="1" points={points[stage]} fill="none" stroke="currentColor" strokeWidth="2"/>
      </svg>
      <div key={stage} className="request-path" aria-label="Monitoring flow"><span>Scheduler</span><i aria-hidden="true"/><span>Health check</span><i aria-hidden="true"/><span>{stage === 1 ? 'Alert' : stage === 2 ? 'Resolved' : 'History'}</span></div>
      <p aria-live="polite" className="event">{current.event}</p>
      <div className="actions"><button className="primary" disabled={stage === 1} onClick={() => setStage(1)}>Simulate failure</button><button className="secondary" disabled={stage !== 1} onClick={() => setStage(2)}>Recover API</button><button className="quiet" onClick={() => setStage(0)}>Reset</button></div>
    </div>
  </div>
}
export function Notes() {
  const [method, setMethod] = useState('GET')
  const [response, setResponse] = useState('')
  return <div className="playground"><h3>Notes API playground</h3><p>Sample responses generated locally.</p>
    <div className="actions"><label>Method <select value={method} onChange={e => { setMethod(e.target.value); setResponse('') }}><option>GET</option><option>POST</option></select></label><code>/notes</code><button className="primary" onClick={() => setResponse(method === 'GET' ? '200 OK\n[{"id":"demo-1","title":"Read the API docs"}]' : '201 Created\n{"id":"demo-2","title":"Draft architecture notes"}')}>Run example</button></div>
    {method === 'POST' && <pre>{'{"title":"Draft architecture notes"}'}</pre>}
    <div aria-live="polite">{response && <pre key={response} className="request-response">{response}</pre>}</div>
  </div>
}
