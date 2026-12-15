import { describe, it, expect } from 'vitest'
import { buildGrid, normalize } from './wordsearch.js'
import { shuffleTiles, isSolved, swap } from './puzzle.js'

function seeded(seed) {
  let s = seed
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
}

const WORDS = ['RECICLAGEM', 'SUSTENTABILIDADE', 'ELETRÔNICO', 'NATUREZA', 'PLÁSTICO', 'BATERIA', 'COLETA', 'REUTILIZAR']

describe('wordsearch', () => {
  it('normalizes accents', () => {
    expect(normalize('eletrônico')).toBe('ELETRONICO')
    expect(normalize('Plástico')).toBe('PLASTICO')
  })

  it('places every word readable in the grid', () => {
    for (let seed = 1; seed < 20; seed++) {
      const { grid, placed } = buildGrid(WORDS, 16, seeded(seed))
      expect(grid).toHaveLength(16)
      expect(placed.map((p) => p.word).sort()).toEqual(WORDS.map(normalize).sort())
      for (const p of placed) {
        expect(p.cells.map(([r, c]) => grid[r][c]).join('')).toBe(p.word)
      }
      expect(grid.flat().every((ch) => /^[A-Z]$/.test(ch))).toBe(true)
    }
  })
})

describe('puzzle', () => {
  it('shuffle is never solved', () => {
    for (let i = 0; i < 100; i++) {
      const t = shuffleTiles(9)
      expect(t.slice().sort((a, b) => a - b)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8])
      expect(isSolved(t)).toBe(false)
    }
  })
  it('isSolved and swap', () => {
    expect(isSolved([0, 1, 2])).toBe(true)
    const t = [1, 0, 2]
    expect(swap(t, 0, 1)).toEqual([0, 1, 2])
    expect(t).toEqual([1, 0, 2])
  })
})
