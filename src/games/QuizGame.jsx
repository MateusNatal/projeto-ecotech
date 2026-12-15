import { useState } from 'react'
import { GameShell, Feedback, GameResult } from '../components/GameShell.jsx'
import { QUIZ } from '../data/quiz.js'
import { pick } from '../logic/random.js'
import { useScore } from '../state/useScore.js'
import { useFinish } from '../state/useFinish.js'

const TOTAL = 8

export default function QuizGame({ points, onFinish, onReplay, onExit }) {
  const [questions] = useState(() => pick(QUIZ, TOTAL))
  const [idx, setIdx] = useState(0)
  const [answer, setAnswer] = useState(null)
  const score = useScore()
  const { result, finish } = useFinish(onFinish)

  if (result) {
    return <GameResult points={result.points} correct={result.correct} total={TOTAL} newMedals={result.newMedals} onReplay={onReplay} onExit={onExit} />
  }

  const q = questions[idx]

  function choose(i) {
    if (answer) return
    const ok = i === q.answer
    const gained = ok ? score.hit(q.isE) : (score.miss(), 0)
    setAnswer({ choice: i, ok, gained })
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
    <GameShell title="Quiz Ambiental" step={idx + 1} total={TOTAL} points={points + score.points} onExit={onExit}>
      <div className="question-card pop-in" key={idx}>
        <span className="q-num">Pergunta {idx + 1}</span>
        <p>{q.q}</p>
      </div>
      <div className="option-list">
        {q.options.map((opt, i) => {
          let cls = ''
          if (answer) {
            if (i === q.answer) cls = 'right'
            else if (i === answer.choice) cls = 'wrong'
            else cls = 'dim'
          }
          return (
            <button key={i} className={`option ${cls}`} onClick={() => choose(i)} disabled={!!answer}>
              <span className="opt-letter">{'ABCD'[i]}</span>
              {opt}
            </button>
          )
        })}
      </div>
      {answer && (
        <Feedback ok={answer.ok} gained={answer.gained} text={q.explain} onNext={next} nextLabel={idx + 1 >= TOTAL ? 'Ver resultado' : 'Próxima'} />
      )}
    </GameShell>
  )
}
