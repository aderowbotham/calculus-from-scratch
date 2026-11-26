import { useCallback, useState } from 'react'
import { loadApiKey, saveApiKey } from './storage'

export function useApiKey() {
  const [apiKey, setApiKeyState] = useState<string>(() => loadApiKey())

  const setApiKey = useCallback((key: string) => {
    saveApiKey(key)
    setApiKeyState(key)
  }, [])

  return { apiKey, setApiKey }
}
