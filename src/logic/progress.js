import { MEDALS } from '../data/medals.js'

export function defaultProgress() {
  return {
    name: '',
    avatar: '',
    points: 0,
    plays: 0,
    completed: {},
    medals: [],
    stats: { correct: 0, wrong: 0, eCorrect: 0, bestStreak: 0 },
  }
}

/** Pontos de um acerto, dado o tamanho da sequência atual (já contando este acerto). */
export function streakPoints(streak) {
  return streak > 0 && streak % 3 === 0 ? 15 : 10
}

export function applyResult(p, gameId, r) {
  const next = {
    ...p,
    points: p.points + (r.points || 0),
    plays: p.plays + 1,
    completed: { ...p.completed, [gameId]: Math.max(p.completed[gameId] || 0, r.points || 0) },
    stats: {
      correct: p.stats.correct + (r.correct || 0),
      wrong: p.stats.wrong + (r.wrong || 0),
      eCorrect: p.stats.eCorrect + (r.eCorrect || 0),
      bestStreak: Math.max(p.stats.bestStreak, r.bestStreak || 0),
    },
  }
  const newMedals = MEDALS.filter((m) => !p.medals.includes(m.id) && m.test(next)).map((m) => m.id)
  next.medals = [...p.medals, ...newMedals]
  return { progress: next, newMedals }
}

export function loadProgress(raw) {
  const base = defaultProgress()
  try {
    const data = JSON.parse(raw)
    if (!data || typeof data !== 'object') return base
    return {
      ...base,
      ...data,
      completed: { ...(data.completed || {}) },
      medals: Array.isArray(data.medals) ? data.medals : [],
      stats: { ...base.stats, ...(data.stats || {}) },
    }
  } catch {
    return base
  }
}
