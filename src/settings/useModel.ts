import { useCallback, useState } from 'react'
import { loadModel, saveModel } from './storage'

export function useModel() {
  const [model, setModelState] = useState<string | null>(() => loadModel())

  const setModel = useCallback((next: string) => {
    saveModel(next)
    setModelState(next)
  }, [])

  return { model, setModel }
}
