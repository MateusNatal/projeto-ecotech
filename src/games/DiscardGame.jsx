import { useState } from 'react'
import { GameShell, Feedback, GameResult } from '../components/GameShell.jsx'
import { DESTINOS, DISCARD_ITEMS } from '../data/discard.js'
import { pick, shuffle } from '../logic/random.js'
import { useScore } from '../state/useScore.js'
import { useFinish } from '../state/useFinish.js'

const TOTAL = 8

function makeRound() {
  const e = DISCARD_ITEMS.filter((i) => i.isE)
  const other = DISCARD_ITEMS.filter((i) => !i.isE)
  return shuffle([...pick(e, 3), ...pick(other, TOTAL - 3)])
}

export default function DiscardGame({ points, onFinish, onReplay, onExit }) {
  const [items] = useState(makeRound)
  const [idx, setIdx] = useState(0)
  const [answer, setAnswer] = useState(null) // { choice, ok, gained }
  const score = useScore()
  const { result, finish } = useFinish(onFinish)

  if (result) {
    return <GameResult points={result.points} correct={result.correct} total={TOTAL} newMedals={result.newMedals} onReplay={onReplay} onExit={onExit} />
  }

  const item = items[idx]

  function choose(id) {
    if (answer) return
    const ok = id === item.answer
    const gained = ok ? score.hit(item.isE) : (score.miss(), 0)
    setAnswer({ choice: id, ok, gained })
  }

  function next() {
    if (idx + 1 >= TOTAL) {
      finish({ points: score.points, correct: score.correct, wrong: score.wrong, eCorrect: score.eCorrect, bestStreak: score.bestStreak })
    } else {
      setIdx(idx + 1)
      setAnswer(null)
    }
  }

  return (
    <GameShell title="Descarte Correto" step={idx + 1} total={TOTAL} points={points + score.points} onExit={onExit}>
      <div className="item-card pop-in" key={item.id}>
        <span className="item-emoji">{item.emoji}</span>
        <strong>{item.name}</strong>
      </div>
      <p className="question">Para onde vai este item?</p>
      <div className="choice-grid">
        {DESTINOS.map((d) => {
          let cls = ''
          if (answer) {
            if (d.id === item.answer) cls = 'right'
            else if (d.id === answer.choice) cls = 'wrong'
            else cls = 'dim'
          }
          return (
            <button key={d.id} className={`choice ${cls}`} onClick={() => choose(d.id)} disabled={!!answer}>
              <span className="choice-icon">{d.icon}</span>
              {d.label}
            </button>
          )
        })}
      </div>
      {answer && (
        <Feedback ok={answer.ok} gained={answer.gained} text={item.explain} onNext={next} nextLabel={idx + 1 >= TOTAL ? 'Ver resultado' : 'Próximo'} />
      )}
    </GameShell>
  )
}
