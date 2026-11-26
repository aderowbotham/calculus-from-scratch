import { useCallback, useState } from 'react'
import type { LearnerState } from '../types'
import {
  type ProgressData,
  exportProgress,
  getBlockState,
  importProgress,
  loadProgress,
  saveProgress,
  withBlockState,
} from './storage'

export function useProgress() {
  const [progress, setProgress] = useState<ProgressData>(() => loadProgress())

  const setBlockState = useCallback((blockId: string, state: LearnerState) => {
    setProgress((prev) => {
      const next = withBlockState(prev, blockId, state)
      saveProgress(next)
      return next
    })
  }, [])

  const stateOf = useCallback((blockId: string) => getBlockState(progress, blockId), [progress])

  const doExport = useCallback(() => exportProgress(progress), [progress])

  const doImport = useCallback(async (file: File) => {
    const next = await importProgress(file)
    saveProgress(next)
    setProgress(next)
  }, [])

  return { progress, stateOf, setBlockState, exportProgress: doExport, importProgress: doImport }
}
