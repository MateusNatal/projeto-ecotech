import { useState } from 'react'
import { GameShell, Feedback, GameResult } from '../components/GameShell.jsx'
import { MYTHS } from '../data/myths.js'
import { pick } from '../logic/random.js'
import { useScore } from '../state/useScore.js'
import { useFinish } from '../state/useFinish.js'

const TOTAL = 8

export default function MythGame({ points, onFinish, onReplay, onExit }) {
  const [items] = useState(() => pick(MYTHS, TOTAL))
  const [idx, setIdx] = useState(0)
  const [answer, setAnswer] = useState(null)
  const score = useScore()
  const { result, finish } = useFinish(onFinish)

  if (result) {
    return <GameResult points={result.points} correct={result.correct} total={TOTAL} newMedals={result.newMedals} onReplay={onReplay} onExit={onExit} />
  }

  const item = items[idx]

  function choose(value) {
    if (answer) return
    const ok = value === item.answer
    const gained = ok ? score.hit(item.isE) : (score.miss(), 0)
    setAnswer({ value, ok, gained })
  }

  function next() {
    if (idx + 1 >= TOTAL) {
      finish({ points: score.points, correct: score.correct, wrong: score.wrong, eCorrect: score.eCorrect, bestStreak: score.bestStreak })
    } else {
      setIdx(idx + 1)
      setAnswer(null)
    }
  }

  const cls = (value) => {
    if (!answer) return ''
    if (value === item.answer) return 'right'
    return value === answer.value ? 'wrong' : 'dim'
  }

  return (
    <GameShell title="Mito ou Verdade" step={idx + 1} total={TOTAL} points={points + score.points} onExit={onExit}>
      <div className="myth-card pop-in" key={idx}>
        <span className="q-num">Mito ou verdade?</span>
        <p>“{item.text}”</p>
      </div>
      <div className="myth-buttons">
        <button className={`myth-btn mito ${cls(false)}`} onClick={() => choose(false)} disabled={!!answer}>
          <span>🙅</span> MITO
        </button>
        <button className={`myth-btn verdade ${cls(true)}`} onClick={() => choose(true)} disabled={!!answer}>
          <span>👍</span> VERDADE
        </button>
      </div>
      {answer && (
        <Feedback ok={answer.ok} gained={answer.gained} text={item.explain} onNext={next} nextLabel={idx + 1 >= TOTAL ? 'Ver resultado' : 'Próxima'} />
      )}
    </GameShell>
  )
}
