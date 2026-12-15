import { useState } from 'react'
import { GAME_IDS, MEDALS } from '../data/medals.js'
import { GAMES } from '../data/avatars.js'

export default function Profile({ progress, setProfile, reset }) {
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(progress.name)
  const done = GAME_IDS.filter((g) => g in progress.completed).length
  // progresso geral: metade pelos jogos concluídos, metade pelas medalhas
  const overall = Math.round(((done / GAME_IDS.length) * 0.5 + (progress.medals.length / MEDALS.length) * 0.5) * 100)

  const save = () => {
    const clean = name.trim().slice(0, 16)
    if (clean) setProfile(clean, progress.avatar)
    setEditing(false)
  }

  return (
    <div className="profile">
      <div className="profile-card">
        <div className="big-avatar">{progress.avatar}</div>
        {editing ? (
          <div className="edit-row">
            <input value={name} maxLength={16} onChange={(e) => setName(e.target.value)} aria-label="Apelido" />
            <button className="btn btn-primary" onClick={save}>OK</button>
          </div>
        ) : (
          <h1>{progress.name} <button className="link-btn" onClick={() => setEditing(true)}>✏️</button></h1>
        )}
        <div className="stats-row">
          <div className="stat"><strong>{progress.points}</strong><span>pontos</span></div>
          <div className="stat"><strong>{progress.plays}</strong><span>partidas</span></div>
          <div className="stat"><strong>{progress.stats.correct}</strong><span>acertos</span></div>
        </div>
        <div className="overall">
          <span>Progresso geral</span>
          <div className="progress"><div className="progress-fill" style={{ width: `${overall}%` }} /><span>{overall}%</span></div>
        </div>
      </div>

      <h2 className="section-title">Medalhas</h2>
      <div className="medal-grid">
        {MEDALS.map((m) => {
          const has = progress.medals.includes(m.id)
          return (
            <div key={m.id} className={`medal ${has ? 'has' : 'locked'}`}>
              <span className="medal-icon">{has ? m.icon : '🔒'}</span>
              <strong>{m.name}</strong>
              <small>{m.desc}</small>
            </div>
          )
        })}
      </div>

      <h2 className="section-title">Atividades ({done}/{GAME_IDS.length})</h2>
      <ul className="activity-list">
        {GAMES.map((g) => (
          <li key={g.id}>
            <span>{g.icon} {g.title}</span>
            <span>{g.id in progress.completed ? `✅ recorde ${progress.completed[g.id]}` : '—'}</span>
          </li>
        ))}
      </ul>

      <button
        className="btn btn-ghost"
        onClick={() => {
          if (window.confirm('Apagar todo o progresso deste aparelho?')) reset()
        }}
      >
        Recomeçar do zero
      </button>
    </div>
  )
}
