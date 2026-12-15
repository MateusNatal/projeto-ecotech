import { shuffle } from './random.js'

/** Duplica cada carta (chave única por cópia) e embaralha. */
export function makeDeck(cards, rand = Math.random) {
  const deck = cards.flatMap((c) => [
    { ...c, key: `${c.id}-a` },
    { ...c, key: `${c.id}-b` },
  ])
  return shuffle(deck, rand)
}
