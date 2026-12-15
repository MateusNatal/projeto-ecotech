import { GAMES } from '../data/avatars.js'

export default function Play({ progress, onOpen }) {
  return (
    <div>
      <h1 className="screen-title">Escolha um jogo</h1>
      <p className="muted">Cada acerto vale pontos. Acerte 3 seguidas para ganhar bônus!</p>
      <div className="game-list">
        {GAMES.map((g) => {
          const best = progress.completed[g.id]
          return (
            <button key={g.id} className={`game-card c-${g.color}`} onClick={() => onOpen(g.id)}>
              <span className="game-icon">{g.icon}</span>
              <span className="game-info">
                <strong>{g.title}</strong>
                <small>{g.desc}</small>
              </span>
              <span className="game-best">{best !== undefined ? <>✅<small>{best} pts</small></> : '▶'}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
