import { useRef, useState } from 'react'
import { GameShell, GameResult } from '../components/GameShell.jsx'
import { MEMORY_CARDS } from '../data/memory.js'
import { makeDeck } from '../logic/memory.js'
import { pick, shuffle } from '../logic/random.js'
import { useScore } from '../state/useScore.js'
import { useFinish } from '../state/useFinish.js'

const PAIRS = 6

function makeRound() {
  const e = MEMORY_CARDS.filter((c) => c.isE)
  const other = MEMORY_CARDS.filter((c) => !c.isE)
  return makeDeck(shuffle([...pick(e, 3), ...pick(other, PAIRS - 3)]))
}

export default function MemoryGame({ points, onFinish, onReplay, onExit }) {
  const [deck] = useState(makeRound)
  const [open, setOpen] = useState([]) // índices virados (máx. 2)
  const [matched, setMatched] = useState([]) // ids encontrados
  const [tip, setTip] = useState(null)
  const [moves, setMoves] = useState(0)
  const lock = useRef(false)
  const score = useScore()
  const { result, finish } = useFinish(onFinish)

  if (result) {
    return <GameResult points={result.points} correct={PAIRS} total={PAIRS} newMedals={result.newMedals} onReplay={onReplay} onExit={onExit} message={`Você achou todos os pares em ${moves} jogadas!`} />
  }

  function flip(i) {
    if (lock.current || open.includes(i) || matched.includes(deck[i].id)) return
    const next = [...open, i]
    setOpen(next)
    if (next.length < 2) return
    setMoves((m) => m + 1)
    const [a, b] = next.map((k) => deck[k])
    if (a.id === b.id) {
      const gained = score.hit(a.isE)
      setMatched([...matched, a.id])
      setTip({ ...a, gained })
      setOpen([])
    } else {
      score.miss()
      lock.current = true
      setTimeout(() => {
        setOpen([])
        lock.current = false
      }, 900)
    }
  }

  const done = matched.length === PAIRS

  return (
    <GameShell title="Jogo da Memória" step={matched.length} total={PAIRS} points={points + score.points} onExit={onExit}>
      <p className="hint">Vire duas cartas iguais para formar um par.</p>
      <div className="memory-grid">
        {deck.map((c, i) => {
          const up = open.includes(i) || matched.includes(c.id)
          return (
            <button
              key={c.key}
              className={`mem-card ${up ? 'up' : ''} ${matched.includes(c.id) ? 'matched' : ''}`}
              onClick={() => flip(i)}
              aria-label={up ? c.name : 'Carta virada'}
            >
              <span className="mem-inner">
                <span className="mem-back" aria-hidden="true">♻️</span>
                <span className="mem-front">
                  <span className="mem-emoji">{c.emoji}</span>
                  <small>{c.name}</small>
                </span>
              </span>
            </button>
          )
        })}
      </div>
      {tip && !done && (
        <div className="tip-toast pop-in" key={tip.id}>
          <strong>Par! +{tip.gained}</strong> {tip.tip}
        </div>
      )}
      {done && (
        <button
          className="btn btn-primary btn-big pop-in"
          onClick={() => finish({ points: score.points, correct: score.correct, wrong: score.wrong, eCorrect: score.eCorrect, bestStreak: score.bestStreak })}
        >
          Ver resultado
        </button>
      )}
    </GameShell>
  )
}
