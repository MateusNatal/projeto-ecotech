import { useState } from 'react'
import { GameShell, Feedback, GameResult } from '../components/GameShell.jsx'
import { SEQUENCES } from '../data/steps.js'
import { pick, shuffle } from '../logic/random.js'
import { useScore } from '../state/useScore.js'
import { useFinish } from '../state/useFinish.js'

const ROUNDS = 3

function makeRounds() {
  // sempre pelo menos um caminho de eletrônico
  const e = SEQUENCES.filter((s) => s.isE)
  const rest = SEQUENCES.filter((s) => !s.isE)
  return shuffle([...pick(e, 1), ...pick(rest, ROUNDS - 1)]).map((s) => ({ ...s, pool: shuffle(s.steps) }))
}

export default function StepsGame({ points, onFinish, onReplay, onExit }) {
  const [rounds] = useState(makeRounds)
  const [idx, setIdx] = useState(0)
  const [placed, setPlaced] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [shake, setShake] = useState(null)
  const [done, setDone] = useState(null) // { gained }
  const score = useScore()
  const { result, finish } = useFinish(onFinish)

  if (result) {
    return <GameResult points={result.points} correct={result.correct} total={ROUNDS} newMedals={result.newMedals} onReplay={onReplay} onExit={onExit} message={`${result.correct} de ${ROUNDS} caminhos sem nenhum erro.`} />
  }

  const round = rounds[idx]
  const total = round.steps.length

  function tap(step) {
    if (done) return
    if (step === round.steps[placed]) {
      const n = placed + 1
      setPlaced(n)
      if (n === total) {
        // ordem perfeita pontua (com bônus de sequência); com erros não pontua, mas mostra a ordem certa
        if (mistakes === 0) setDone({ gained: score.hit(round.isE) })
        else {
          score.miss()
          setDone({ gained: 0 })
        }
      }
    } else {
      setMistakes(mistakes + 1)
      setShake(step)
      setTimeout(() => setShake(null), 400)
    }
  }

  function next() {
    if (idx + 1 >= ROUNDS) {
      finish({ points: score.points, correct: score.correct, wrong: score.wrong, eCorrect: score.eCorrect, bestStreak: score.bestStreak })
    } else {
      setIdx(idx + 1)
      setPlaced(0)
      setMistakes(0)
      setDone(null)
    }
  }

  return (
    <GameShell title="Caminho da Reciclagem" step={idx + 1} total={ROUNDS} points={points + score.points} onExit={onExit}>
      <div className="steps-head pop-in" key={round.id}>
        <span className="item-emoji small">{round.emoji}</span>
        <div>
          <strong>{round.title}</strong>
          <small>Toque nos passos na ordem certa.</small>
        </div>
      </div>
      <ol className="steps-slots">
        {round.steps.map((s, i) => (
          <li key={s} className={i < placed ? 'filled' : i === placed ? 'next' : ''}>
            <span className="slot-n">{i + 1}</span>
            <span>{i < placed ? s : '…'}</span>
          </li>
        ))}
      </ol>
      <div className="steps-pool">
        {round.pool.map((s) => {
          const used = round.steps.indexOf(s) < placed
          return (
            <button key={s} className={`step-btn ${used ? 'used' : ''} ${shake === s ? 'shake' : ''}`} onClick={() => tap(s)} disabled={used || !!done}>
              {s}
            </button>
          )
        })}
      </div>
      {done && (
        <Feedback
          ok={mistakes === 0}
          gained={done.gained}
          text={mistakes === 0 ? 'Caminho perfeito, sem nenhum erro!' : `Você completou com ${mistakes} erro${mistakes > 1 ? 's' : ''}. Confira a ordem certa acima.`}
          onNext={next}
          nextLabel={idx + 1 >= ROUNDS ? 'Ver resultado' : 'Próximo caminho'}
        />
      )}
    </GameShell>
  )
}
