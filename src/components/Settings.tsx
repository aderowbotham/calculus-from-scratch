import { useState } from 'react'
import type { AvailableModelsState } from '../settings/useAvailableModels'

export function Settings({
  apiKey,
  onSaveApiKey,
  model,
  onSaveModel,
  availableModels,
  modelNotice,
}: {
  apiKey: string
  onSaveApiKey: (key: string) => void
  model: string
  onSaveModel: (model: string) => void
  availableModels: AvailableModelsState
  modelNotice: string | null
}) {
  const [value, setValue] = useState(apiKey)
  const [visible, setVisible] = useState(false)
  const [justSaved, setJustSaved] = useState(false)

  function handleSave() {
    onSaveApiKey(value.trim())
    setJustSaved(true)
  }

  function handleClear() {
    setValue('')
    onSaveApiKey('')
    setJustSaved(true)
  }

  return (
    <div>
      <h2 className="font-serif text-2xl font-semibold text-ink">Settings</h2>
      <p className="mt-2 text-ink-soft">
        Paste your Claude API key here to use the "Why?" tutor and exercise help. It is stored
        only in this browser, in localStorage.
      </p>

      <div className="mt-4 flex gap-2">
        <input
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            setJustSaved(false)
          }}
          placeholder="sk-ant-..."
          className="flex-1 rounded-md border border-border px-3 py-2"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="rounded-md border border-border px-3 py-2 text-sm text-ink"
        >
          {visible ? 'Hide' : 'Show'}
        </button>
      </div>

      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={handleSave}
          className="rounded-md bg-primary px-4 py-2 font-medium text-primary-ink"
        >
          Save
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="rounded-md border border-ink px-4 py-2 font-medium text-ink"
        >
          Clear
        </button>
      </div>

      {justSaved && <p className="mt-2 text-sm text-ink-soft">Saved.</p>}

      <p className="mt-4 text-sm text-ink-soft">
        {apiKey ? 'An API key is set.' : 'No API key is set yet.'}
      </p>

      <div className="mt-8">
        <h3 className="font-serif text-lg font-semibold text-ink">Model</h3>
        <p className="mt-2 text-ink-soft">Which Claude model the tutor and exercise help use.</p>

        {modelNotice && (
          <p className="mt-2 text-sm text-highlight underline decoration-2">{modelNotice}</p>
        )}

        {availableModels.models.length > 0 ? (
          <>
            <select
              value={model}
              onChange={(e) => onSaveModel(e.target.value)}
              className="mt-3 rounded-md border border-border px-3 py-2"
            >
              {availableModels.models.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.displayName}
                  {option.lifecycle === 'deprecated' ? ' (deprecated)' : ''}
                </option>
              ))}
            </select>
            {availableModels.status === 'loading' && (
              <p className="mt-2 text-sm text-ink-soft">Checking for updates to this list...</p>
            )}
            {availableModels.status === 'error' && (
              <p className="mt-2 text-sm text-ink-soft">
                Could not refresh the list of models. Showing the last known list.
              </p>
            )}
          </>
        ) : availableModels.status === 'loading' ? (
          <p className="mt-3 text-sm text-ink-soft">Loading available models...</p>
        ) : availableModels.status === 'error' ? (
          <p className="mt-3 text-sm text-ink-soft">
            Could not load the list of models. Using {model}.
          </p>
        ) : (
          <p className="mt-3 text-sm text-ink-soft">
            Add an API key above to choose a model. Using {model} by default.
          </p>
        )}
      </div>
    </div>
  )
}
