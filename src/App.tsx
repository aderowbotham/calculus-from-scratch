import { useMemo, useState } from 'react'
import { BlockList } from './components/BlockList'
import { Header } from './components/Header'
import { Layout } from './components/Layout'
import { Settings } from './components/Settings'
import { StepViewer } from './components/StepViewer'
import { blocksById } from './content/blocks'
import { resolveBlockTitle } from './lib/text'
import { useProgress } from './progress/useProgress'
import { useApiKey } from './settings/useApiKey'
import { useModel } from './settings/useModel'

type View = { type: 'home' } | { type: 'settings' } | { type: 'block'; blockId: string; initialIndex: number }

interface Bookmark {
  blockId: string
  stepIndex: number
}

function App() {
  const { progress, stateOf, setBlockState } = useProgress()
  const { apiKey, setApiKey } = useApiKey()
  const { model, setModel } = useModel()
  const [view, setView] = useState<View>({ type: 'home' })
  const [bookmark, setBookmark] = useState<Bookmark | null>(null)
  const [liveStepIndex, setLiveStepIndex] = useState(0)

  const comfortableBlockTitles = useMemo(
    () =>
      Object.entries(progress.blockStates)
        .filter(([, state]) => state === 'comfortable')
        .map(([id]) => resolveBlockTitle(id)),
    [progress],
  )

  function openBlock(blockId: string) {
    setView({ type: 'block', blockId, initialIndex: 0 })
  }

  function handleTakeMeBack(targetBlockId: string) {
    if (view.type !== 'block') return
    setBookmark({ blockId: view.blockId, stepIndex: liveStepIndex })
    setBlockState(targetBlockId, 'learning')
    setView({ type: 'block', blockId: targetBlockId, initialIndex: 0 })
  }

  function handleReturn() {
    if (!bookmark) return
    setView({ type: 'block', blockId: bookmark.blockId, initialIndex: bookmark.stepIndex })
    setBookmark(null)
  }

  const currentBlock = view.type === 'block' ? blocksById[view.blockId] : undefined

  return (
    <div>
      <Header onHome={() => setView({ type: 'home' })} onSettings={() => setView({ type: 'settings' })} />

      {bookmark && (
        <div className="border-b border-border px-6 py-2 text-center text-sm">
          <button type="button" onClick={handleReturn} className="text-primary underline">
            Return to where you were in {resolveBlockTitle(bookmark.blockId)}
          </button>
        </div>
      )}

      <Layout>
        {view.type === 'home' && <BlockList stateOf={stateOf} onOpen={openBlock} />}

        {view.type === 'settings' && (
          <Settings apiKey={apiKey} onSaveApiKey={setApiKey} model={model} onSaveModel={setModel} />
        )}

        {view.type === 'block' && currentBlock && (
          <div>
            <h2 className="font-serif text-2xl font-semibold text-ink">{currentBlock.title}</h2>
            <div className="mt-6">
              <StepViewer
                key={view.blockId}
                block={currentBlock}
                initialIndex={view.initialIndex}
                stateOf={stateOf}
                onTakeMeBack={handleTakeMeBack}
                onIndexChange={setLiveStepIndex}
                apiKey={apiKey}
                model={model}
                comfortableBlockTitles={comfortableBlockTitles}
              />
            </div>
          </div>
        )}
      </Layout>
    </div>
  )
}

export default App
