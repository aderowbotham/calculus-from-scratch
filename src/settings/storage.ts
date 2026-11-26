const API_KEY_STORAGE_KEY = 'calculus-from-scratch:anthropic-api-key'
const MODEL_STORAGE_KEY = 'calculus-from-scratch:anthropic-model'

export const DEFAULT_MODEL = 'claude-sonnet-5'

export const MODEL_OPTIONS = [
  { id: 'claude-haiku-4-5', label: 'Claude Haiku 4.5 (fastest, cheapest)' },
  { id: 'claude-sonnet-5', label: 'Claude Sonnet 5 (balanced)' },
  { id: 'claude-opus-4-8', label: 'Claude Opus 4.8 (most capable, most expensive)' },
]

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
