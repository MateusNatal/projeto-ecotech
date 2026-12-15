import { useState } from 'react'
import { streakPoints } from '../logic/progress.js'

/** Placar de uma partida: pontos, acertos, sequência. */
export function useScore() {
  const [s, setS] = useState({ points: 0, correct: 0, wrong: 0, eCorrect: 0, streak: 0, bestStreak: 0 })

  /** Registra acerto e devolve os pontos ganhos. */
  function hit(isE = false, base) {
    const streak = s.streak + 1
    const gained = base ?? streakPoints(streak)
    setS({
      ...s,
      points: s.points + gained,
      correct: s.correct + 1,
      eCorrect: s.eCorrect + (isE ? 1 : 0),
      streak,
      bestStreak: Math.max(s.bestStreak, streak),
    })
    return gained
  }

  function miss() {
    setS({ ...s, wrong: s.wrong + 1, streak: 0 })
  }

  return { ...s, hit, miss }
}
