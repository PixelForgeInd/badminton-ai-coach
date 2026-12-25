import { useState } from 'react'
import { Activity, Film, Dumbbell, TrendingUp, Plus, Clock3 } from 'lucide-react'

type Match = { id: string; title: string; url: string; date: string }
export default function App() {
  const [matches, setMatches] = useState<Match[]>(() => JSON.parse(localStorage.getItem('rally-matches') || '[]'))
  const [tab, setTab] = useState('Overview')
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')
  function addMatch(e: React.FormEvent) {
    e.preventDefault()
    try {
      const parsed = new URL(url)
      if (!['youtube.com','www.youtube.com','youtu.be','m.youtube.com'].includes(parsed.hostname)) throw new Error()
    } catch { setMessage('Enter a valid YouTube URL.'); return }
    const next = [{ id: crypto.randomUUID(), title: title || 'New match', url, date: new Date().toLocaleString() }, ...matches]
    setMatches(next); localStorage.setItem('rally-matches', JSON.stringify(next)); setUrl(''); setTitle(''); setMessage('Match saved in this browser.')
  }
  const nav = [{name:'Overview',icon:Activity},{name:'My matches',icon:Film},{name:'Training plan',icon:Dumbbell},{name:'Progress',icon:TrendingUp},{name:'Rally review',icon:Clock3}]
  return <div className="shell"><aside><div className="brand"><Activity/> <span>RALLY <small>BADMINTON AI COACH</small></span></div><p className="muted">WORKSPACE</p>{nav.map(n=><button className={tab===n.name?'active':''} onClick={()=>setTab(n.name)} key={n.name}><n.icon size={18}/>{n.name}</button>)}<p className="muted side-note">V2 TEST WORKSPACE</p></aside><main><header><span>Workspace / {tab}</span><b>RALLY · PLAYER SPACE</b></header><section><div className="eyebrow">YOUR PERSONAL PERFORMANCE SPACE · V2</div><h1>{tab==='Overview'?'Your game, in focus.':tab}</h1><p className="lead">Review rallies, record evidence and build better habits.</p>{message&&<p className="notice">{message}</p>}{tab==='Overview'&&<><div className="stats"><article><small>MATCHES COLLECTED</small><strong>{matches.length}</strong></article><article><small>REVIEW METHOD</small><strong>Manual</strong></article><article><small>WEB PORT</small><strong>5180</strong></article></div><article><h2>Add a match video</h2><form onSubmit={addMatch}><label>Match title</label><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Practice match"/><label>YouTube URL</label><input required type="url" value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://youtube.com/watch?v=..."/><button className="primary"><Plus size={16}/> Add match</button></form></article></>}{tab==='My matches'&&<article><h2>Match library</h2>{matches.map(m=><div className="match" key={m.id}><b>{m.title}</b><small>{m.date}</small><a href={m.url} target="_blank" rel="noreferrer">Open video</a></div>)}{!matches.length&&<p>No matches added yet.</p>}</article>}{tab==='Rally review'&&<article><h2>Manual rally review</h2><p>Open a match video and record timestamps and coaching observations. Automatic AI video analysis is not enabled in this test build.</p>{matches.map(m=><p key={m.id}><a href={m.url} target="_blank" rel="noreferrer">{m.title}</a></p>)}</article>}{tab==='Training plan'&&<article><h2>Starter training plan</h2>{['Split-step and first movement — 3 sets × 8 reps','Rear-court recovery — 4 sets × 10 shuttles','Net control and lift quality — 10 minutes'].map(x=><p key={x}><label><input type="checkbox"/> {x}</label></p>)}</article>}{tab==='Progress'&&<article><h2>Progress</h2><p>Track your training consistency and match-review improvements here.</p></article>}<footer>RALLY · Train with intention. Improve with evidence.</footer></section></main></div>
}
