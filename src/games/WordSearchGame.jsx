import { useState } from 'react'
import { GameShell, GameResult } from '../components/GameShell.jsx'
import { WORDS } from '../data/words.js'
import { buildGrid, normalize } from '../logic/wordsearch.js'
import { pick } from '../logic/random.js'
import { useScore } from '../state/useScore.js'
import { useFinish } from '../state/useFinish.js'

const SIZE = 12
const COUNT = 6
const E_WORDS = ['ELETRONICO', 'BATERIA', 'PILHA']
const COLORS = ['#ffd166', '#8fd3ff', '#ffb38a', '#b8f2a6', '#e5b8ff', '#ffe08a']

function makeRound() {
  // palavras de até 12 letras cabem bem na tela do celular
  const pool = WORDS.filter((w) => normalize(w).length <= SIZE)
  const words = pick(pool, COUNT)
  return { words, ...buildGrid(words, SIZE) }
}

const same = (a, b) => a && b && a[0] === b[0] && a[1] === b[1]

export default function WordSearchGame({ points, onFinish, onReplay, onExit }) {
  const [round] = useState(makeRound)
  const [found, setFound] = useState([]) // palavras encontradas
  const [start, setStart] = useState(null)
  const [shake, setShake] = useState(false)
  const score = useScore()
  const { result, finish } = useFinish(onFinish)

  if (result) {
    return <GameResult points={result.points} correct={COUNT} total={COUNT} newMedals={result.newMedals} onReplay={onReplay} onExit={onExit} message="Você achou todas as palavras!" />
  }

  const cellColor = {}
  round.placed.forEach((p, i) => {
    if (found.includes(p.word)) p.cells.forEach(([r, c]) => (cellColor[`${r}-${c}`] = COLORS[i % COLORS.length]))
  })

  function tap(r, c) {
    const here = [r, c]
    if (!start) return setStart(here)
    if (same(start, here)) return setStart(null)
    const hit = round.placed.find((p) => {
      if (found.includes(p.word)) return false
      const a = p.cells[0]
      const b = p.cells[p.cells.length - 1]
      return (same(a, start) && same(b, here)) || (same(b, start) && same(a, here))
    })
    setStart(null)
    if (hit) {
      score.hit(E_WORDS.includes(hit.word))
      setFound([...found, hit.word])
    } else {
      setShake(true)
      setTimeout(() => setShake(false), 400)
    }
  }

  const allFound = found.length === COUNT

  return (
    <GameShell title="Caça-Palavras" step={found.length} total={COUNT} points={points + score.points} onExit={onExit}>
      <p className="hint">Toque na <b>primeira</b> e na <b>última</b> letra da palavra.</p>
      <div className={`ws-grid ${shake ? 'shake' : ''}`} style={{ gridTemplateColumns: `repeat(${SIZE}, 1fr)` }}>
        {round.grid.map((row, r) =>
          row.map((ch, c) => {
            const key = `${r}-${c}`
            const isStart = same(start, [r, c])
            return (
              <button
                key={key}
                className={`ws-cell ${isStart ? 'start' : ''}`}
                style={cellColor[key] ? { background: cellColor[key] } : undefined}
                onClick={() => tap(r, c)}
              >
                {ch}
              </button>
            )
          }),
        )}
      </div>
      <div className="word-chips">
        {round.placed.map((p) => (
          <span key={p.word} className={`word-chip ${found.includes(p.word) ? 'found' : ''}`}>{p.word}</span>
        ))}
      </div>
      {allFound && (
        <button
          className="btn btn-primary btn-big pop-in"
          onClick={() => finish({ points: score.points, correct: score.correct, wrong: 0, eCorrect: score.eCorrect, bestStreak: score.bestStreak })}
        >
          Ver resultado
        </button>
      )}
    </GameShell>
  )
}
