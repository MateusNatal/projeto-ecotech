import { useState } from 'react'

/** Controla o fim da partida: registra o resultado uma única vez. */
export function useFinish(onFinish) {
  const [result, setResult] = useState(null)
  function finish(r) {
    if (result) return
    const newMedals = onFinish(r) || []
    setResult({ ...r, newMedals })
  }
  return { result, finish }
}
