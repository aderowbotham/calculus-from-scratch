import type { ModelOption } from '../ai/models'

const API_KEY_STORAGE_KEY = 'calculus-from-scratch:anthropic-api-key'
const MODEL_STORAGE_KEY = 'calculus-from-scratch:anthropic-model'
const MODEL_CACHE_STORAGE_KEY = 'calculus-from-scratch:model-cache'

/** Only used before any model has ever been chosen and before any live fetch has succeeded. */
export const DEFAULT_MODEL = 'claude-sonnet-5-5'

export function loadApiKey(): string {
  return localStorage.getItem(API_KEY_STORAGE_KEY) ?? ''
}

export function saveApiKey(key: string): void {
  if (key) {
    localStorage.setItem(API_KEY_STORAGE_KEY, key)
  } else {
    localStorage.removeItem(API_KEY_STORAGE_KEY)
  }
}

/** Null means no model has ever been explicitly chosen or auto-picked yet. */
export function loadModel(): string | null {
  return localStorage.getItem(MODEL_STORAGE_KEY)
}

export function saveModel(model: string): void {
  localStorage.setItem(MODEL_STORAGE_KEY, model)
}

/** The last successfully fetched model list, so the Settings picker has something to show without a round trip. */
export function loadModelCache(): ModelOption[] {
  const raw = localStorage.getItem(MODEL_CACHE_STORAGE_KEY)
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveModelCache(models: ModelOption[]): void {
  localStorage.setItem(MODEL_CACHE_STORAGE_KEY, JSON.stringify(models))
}
