import Mascot from './Mascot.jsx'
import { MEDALS } from '../data/medals.js'

/** Moldura comum dos jogos: título, botão sair, barra de progresso e pontos. */
export function GameShell({ title, step, total, points, onExit, children }) {
  const pct = total ? Math.min(100, (step / total) * 100) : 0
  return (
    <div className="game">
      <div className="game-head">
        <button className="icon-btn" onClick={onExit} aria-label="Sair do jogo">✕</button>
        <h2>{title}</h2>
        <div className="points-pill small">⭐ {points}</div>
      </div>
      {total > 0 && (
        <div className="progress">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
          <span>{step}/{total}</span>
        </div>
      )}
      <div className="game-body">{children}</div>
    </div>
  )
}

/** Painel de feedback após cada resposta. */
export function Feedback({ ok, gained, text, onNext, nextLabel = 'Continuar' }) {
  return (
    <div className={`feedback ${ok ? 'ok' : 'bad'}`} role="status">
      <div className="feedback-row">
        <Mascot mood={ok ? 'cheer' : 'think'} size={56} />
        <div>
          <strong>{ok ? `Muito bem! +${gained}` : 'Quase! Vamos aprender:'}</strong>
          <p>{text}</p>
        </div>
      </div>
      <button className="btn btn-primary" onClick={onNext}>{nextLabel}</button>
    </div>
  )
}

/** Tela final de um jogo. */
export function GameResult({ points, correct, total, newMedals = [], onReplay, onExit, message }) {
  const medals = MEDALS.filter((m) => newMedals.includes(m.id))
  const great = total ? correct / total >= 0.7 : true
  return (
    <div className="result pop-in">
      <Mascot mood={great ? 'cheer' : 'happy'} size={110} />
      <h2>{great ? 'Mandou bem!' : 'Bom trabalho!'}</h2>
      <p className="muted">{message || (total ? `Você acertou ${correct} de ${total}.` : '')}</p>
      <div className="result-points">+{points} <small>pontos</small></div>
      {medals.length > 0 && (
        <div className="new-medals">
          <p>{medals.length > 1 ? 'Novas medalhas!' : 'Nova medalha!'}</p>
          {medals.map((m) => (
            <div key={m.id} className="medal-chip">
              <span>{m.icon}</span> {m.name}
            </div>
          ))}
        </div>
      )}
      <button className="btn btn-primary btn-big" onClick={onReplay}>Jogar de novo</button>
      <button className="btn btn-light" onClick={onExit}>Voltar aos jogos</button>
    </div>
  )
}
