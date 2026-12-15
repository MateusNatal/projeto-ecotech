import { useCallback, useEffect, useState } from 'react'
import { applyResult, defaultProgress, loadProgress } from '../logic/progress.js'

const KEY = 'ecotech-progress-v1'

function read() {
  try {
    return loadProgress(localStorage.getItem(KEY))
  } catch {
    return defaultProgress()
  }
}

export function useProgress() {
  const [progress, setProgress] = useState(read)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(progress))
    } catch {
      /* armazenamento indisponível: segue só em memória */
    }
  }, [progress])

  const setProfile = useCallback((name, avatar) => {
    setProgress((p) => ({ ...p, name, avatar }))
  }, [])

  /** Registra o resultado e devolve os ids das medalhas novas. */
  const recordResult = useCallback(
    (gameId, result) => {
      const { progress: next, newMedals } = applyResult(progress, gameId, result)
      setProgress(next)
      return newMedals
    },
    [progress],
  )

  const reset = useCallback(() => setProgress(defaultProgress()), [])

  return { progress, setProfile, recordResult, reset }
}
