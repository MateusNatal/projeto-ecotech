import { useState } from 'react'
import { DEMO_CLASSES, DEMO_PLAYERS, DEMO_SCHOOLS } from '../data/ranking.js'

const TABS = [
  { id: 'players', label: 'Jogadores' },
  { id: 'classes', label: 'Turmas' },
  { id: 'schools', label: 'Escolas' },
]

export default function Ranking({ progress }) {
  const [tab, setTab] = useState('players')
  const me = { name: progress.name, avatar: progress.avatar, points: progress.points, medals: progress.medals.length, me: true }
  const rows = {
    players: [...DEMO_PLAYERS, me],
    classes: DEMO_CLASSES,
    schools: DEMO_SCHOOLS,
  }[tab].slice().sort((a, b) => b.points - a.points)

  return (
    <div>
      <h1 className="screen-title">Ranking</h1>
      <p className="muted">Dados de demonstração.</p>
      <div className="tabs" role="tablist">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'active' : ''} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>
      <ol className="rank-list">
        {rows.map((r, i) => (
          <li key={r.name + i} className={`rank-row ${r.me ? 'me' : ''} ${i < 3 ? 'top' : ''}`}>
            <span className="rank-pos">{i < 3 ? ['🥇', '🥈', '🥉'][i] : i + 1}</span>
            <span className="rank-avatar">{r.avatar}</span>
            <span className="rank-name">{r.name}{r.me && <small> (você)</small>}</span>
            <span className="rank-score">
              <strong>{r.points}</strong>
              <small>🏅 {r.medals}</small>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
