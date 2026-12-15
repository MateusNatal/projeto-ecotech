const DIRS = [
  [0, 1], // horizontal
  [1, 0], // vertical
  [1, 1], // diagonal
]
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

export function normalize(word) {
  return word.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase()
}

function tryBuild(words, size, rand) {
  const grid = Array.from({ length: size }, () => Array(size).fill(''))
  const placed = []
  // palavras maiores primeiro facilitam o encaixe
  const list = words.map(normalize).sort((a, b) => b.length - a.length)
  for (const word of list) {
    let ok = false
    for (let attempt = 0; attempt < 200 && !ok; attempt++) {
      const [dr, dc] = DIRS[Math.floor(rand() * DIRS.length)]
      const maxR = size - (dr ? word.length : 1)
      const maxC = size - (dc ? word.length : 1)
      if (maxR < 0 || maxC < 0) continue
      const r0 = Math.floor(rand() * (maxR + 1))
      const c0 = Math.floor(rand() * (maxC + 1))
      const cells = [...word].map((_, i) => [r0 + dr * i, c0 + dc * i])
      if (cells.every(([r, c], i) => grid[r][c] === '' || grid[r][c] === word[i])) {
        cells.forEach(([r, c], i) => (grid[r][c] = word[i]))
        placed.push({ word, cells })
        ok = true
      }
    }
    if (!ok) return null
  }
  for (const row of grid) for (let c = 0; c < size; c++) if (!row[c]) row[c] = LETTERS[Math.floor(rand() * 26)]
  return { grid, placed }
}

export function buildGrid(words, size, rand = Math.random) {
  for (let i = 0; i < 100; i++) {
    const res = tryBuild(words, size, rand)
    if (res) return res
  }
  throw new Error('Não foi possível montar o caça-palavras')
}
