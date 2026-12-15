import { describe, it, expect } from 'vitest'
import { makeDeck } from './memory.js'
import { MEMORY_CARDS } from '../data/memory.js'
import { MYTHS } from '../data/myths.js'
import { SEQUENCES } from '../data/steps.js'
import { QUIZ } from '../data/quiz.js'
import { GAMES } from '../data/avatars.js'
import { GAME_IDS } from '../data/medals.js'

describe('memória', () => {
  it('deck tem cada carta exatamente duas vezes, embaralhado', () => {
    const deck = makeDeck(MEMORY_CARDS.slice(0, 6))
    expect(deck).toHaveLength(12)
    const count = {}
    deck.forEach((c) => (count[c.id] = (count[c.id] || 0) + 1))
    expect(Object.values(count).every((n) => n === 2)).toBe(true)
    expect(new Set(deck.map((c) => c.key)).size).toBe(12)
  })
  it('cartas têm dica e emoji', () => {
    expect(MEMORY_CARDS.length).toBeGreaterThanOrEqual(6)
    MEMORY_CARDS.forEach((c) => expect(c.emoji && c.name && c.tip).toBeTruthy())
  })
})

describe('conteúdo', () => {
  it('mitos têm resposta booleana e explicação', () => {
    expect(MYTHS.length).toBeGreaterThanOrEqual(8)
    MYTHS.forEach((m) => {
      expect(typeof m.answer).toBe('boolean')
      expect(m.explain.length).toBeGreaterThan(10)
    })
    expect(MYTHS.some((m) => m.answer) && MYTHS.some((m) => !m.answer)).toBe(true)
  })
  it('caminhos têm 4 passos únicos', () => {
    expect(SEQUENCES.length).toBeGreaterThanOrEqual(3)
    SEQUENCES.forEach((s) => {
      expect(s.steps).toHaveLength(4)
      expect(new Set(s.steps).size).toBe(4)
    })
  })
  it('quiz: resposta dentro das opções', () => {
    QUIZ.forEach((q) => expect(q.answer).toBeLessThan(q.options.length))
  })
  it('lista de jogos e medalhas usam os mesmos ids', () => {
    expect(GAMES.map((g) => g.id).sort()).toEqual([...GAME_IDS].sort())
    expect(GAME_IDS).toHaveLength(8)
  })
})
