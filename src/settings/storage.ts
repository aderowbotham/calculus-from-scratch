import type { ModelOption } from '../ai/models'

const API_KEY_STORAGE_KEY = 'calculus-from-scratch:anthropic-api-key'
const MODEL_STORAGE_KEY = 'calculus-from-scratch:anthropic-model'
const MODEL_CACHE_STORAGE_KEY = 'calculus-from-scratch:model-cache'

export const DEFAULT_MODEL = 'claude-sonnet-5'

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

export function loadModel(): string {
  return localStorage.getItem(MODEL_STORAGE_KEY) ?? DEFAULT_MODEL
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
