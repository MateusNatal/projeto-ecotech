export function isSolved(tiles) {
  return tiles.every((t, i) => t === i)
}

export function swap(tiles, i, j) {
  const next = tiles.slice()
  ;[next[i], next[j]] = [next[j], next[i]]
  return next
}

export function shuffleTiles(n, rand = Math.random) {
  let t
  do {
    t = Array.from({ length: n }, (_, i) => i)
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1))
      ;[t[i], t[j]] = [t[j], t[i]]
    }
  } while (isSolved(t))
  return t
}
