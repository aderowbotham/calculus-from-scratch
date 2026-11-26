import { useEffect, useState } from 'react'
import { listModels, type ModelOption } from '../ai/models'
import { loadModelCache, saveModelCache } from './storage'

export interface AvailableModelsState {
  status: 'empty' | 'loading' | 'error' | 'done'
  models: ModelOption[]
  error?: string
}

/**
 * Fetches the live model list from the Anthropic Models API, using the last
 * cached list (if any) to render immediately while a fresh copy loads in the
 * background. On failure, falls back to showing the cached list rather than
 * an error, so a transient API hiccup doesn't empty the picker.
 */
export function useAvailableModels(apiKey: string): AvailableModelsState {
  const [state, setState] = useState<AvailableModelsState>(() => {
    const cached = loadModelCache()
    return { status: cached.length > 0 ? 'done' : 'empty', models: cached }
  })

  useEffect(() => {
    if (!apiKey) return
    let cancelled = false
    setState((prev) => ({ ...prev, status: 'loading' }))
    listModels(apiKey)
      .then((models) => {
        if (cancelled) return
        saveModelCache(models)
        setState({ status: 'done', models })
      })
      .catch((err) => {
        if (cancelled) return
        setState((prev) => ({
          status: 'error',
          models: prev.models,
          error: err instanceof Error ? err.message : 'Could not load the list of models.',
        }))
      })
    return () => {
      cancelled = true
    }
  }, [apiKey])

  return state
}
