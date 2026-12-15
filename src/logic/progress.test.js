import { describe, it, expect } from 'vitest'
import { defaultProgress, streakPoints, applyResult, loadProgress } from './progress.js'
import { GAME_IDS } from '../data/medals.js'

const res = (o = {}) => ({ points: 30, correct: 3, wrong: 1, eCorrect: 1, bestStreak: 3, ...o })

describe('streakPoints', () => {
  it('gives 10 per hit and +5 every 3rd in a row', () => {
    expect(streakPoints(1)).toBe(10)
    expect(streakPoints(2)).toBe(10)
    expect(streakPoints(3)).toBe(15)
    expect(streakPoints(6)).toBe(15)
  })
})

describe('applyResult', () => {
  it('sums points across replays and counts distinct games once', () => {
    let p = defaultProgress()
    p = applyResult(p, 'quiz', res()).progress
    p = applyResult(p, 'quiz', res({ points: 50 })).progress
    expect(p.points).toBe(80)
    expect(p.plays).toBe(2)
    expect(Object.keys(p.completed)).toHaveLength(1)
    expect(p.completed.quiz).toBe(50)
    expect(p.stats.correct).toBe(6)
  })

  it('unlocks primeiro-passo once', () => {
    const a = applyResult(defaultProgress(), 'quiz', res())
    expect(a.newMedals).toContain('primeiro-passo')
    const b = applyResult(a.progress, 'quiz', res())
    expect(b.newMedals).not.toContain('primeiro-passo')
    expect(b.progress.medals.filter((m) => m === 'primeiro-passo')).toHaveLength(1)
  })

  it('unlocks mestre only after every game', () => {
    let p = defaultProgress()
    let last
    for (const g of GAME_IDS) {
      expect(p.medals).not.toContain('mestre')
      last = applyResult(p, g, res({ points: 10 }))
      p = last.progress
    }
    expect(p.medals).toContain('mestre')
  })
})

describe('loadProgress', () => {
  it('falls back to defaults on bad JSON or null', () => {
    expect(loadProgress('{bad')).toEqual(defaultProgress())
    expect(loadProgress(null)).toEqual(defaultProgress())
  })
  it('merges partial data over defaults', () => {
    const p = loadProgress('{"points":5}')
    expect(p.points).toBe(5)
    expect(p.stats).toEqual(defaultProgress().stats)
  })
})
