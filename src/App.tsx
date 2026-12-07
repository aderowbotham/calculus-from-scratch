import { useEffect, useMemo, useState } from 'react'
import { newestSonnet } from './ai/models'
import { BlockList } from './components/BlockList'
import { Diagnostic } from './components/Diagnostic'
import { Header } from './components/Header'
import { IntroModal } from './components/IntroModal'
import { Layout } from './components/Layout'
import { InlineMath } from './components/MathText'
import { Settings } from './components/Settings'
import { StateIcon, STATE_TEXT } from './components/StateIcon'
import { StepViewer } from './components/StepViewer'
import { blocksById } from './content/blocks'
import { BLOCK_MAP } from './content/blockMap'
import { loadDiagnosticDone, saveDiagnosticDone } from './diagnostic/storage'
import { loadIntroSeen, saveIntroSeen } from './intro/storage'
import { isUnlocked } from './lib/blockLock'
import { resolveCurrentBlockId } from './lib/currentBlock'
import { resolveBlockTitle } from './lib/text'
import { loadLastPosition, saveLastPosition, type LastPosition } from './progress/lastPosition'
import { useProgress } from './progress/useProgress'
import { useApiKey } from './settings/useApiKey'
import { useAvailableModels } from './settings/useAvailableModels'
import { useModel } from './settings/useModel'
import { DEFAULT_MODEL } from './settings/storage'

type View =
  | { type: 'home' }
  | { type: 'settings' }
  | { type: 'diagnostic' }
  | { type: 'block'; blockId: string; initialIndex: number }

interface Bookmark {
  blockId: string
  stepIndex: number
}

function App() {
  const { progress, stateOf, setBlockState } = useProgress()
  const { apiKey, setApiKey } = useApiKey()
  const { model, setModel } = useModel()
  const availableModels = useAvailableModels(apiKey)
  const [modelNotice, setModelNotice] = useState<string | null>(null)
  const [view, setView] = useState<View>(() => (loadDiagnosticDone() ? { type: 'home' } : { type: 'diagnostic' }))
  const [introSeen, setIntroSeen] = useState(() => loadIntroSeen())
  const [bookmark, setBookmark] = useState<Bookmark | null>(null)
  const [liveStepIndex, setLiveStepIndex] = useState(0)
  const [lastPosition, setLastPosition] = useState<LastPosition | null>(() => loadLastPosition())

  const comfortableBlockTitles = useMemo(
    () =>
      Object.entries(progress.blockStates)
        .filter(([, state]) => state === 'comfortable')
        .map(([id]) => resolveBlockTitle(id)),
    [progress],
  )

  useEffect(() => {
    if (availableModels.models.length === 0) return

    const activeModels = availableModels.models.filter((m) => m.lifecycle === 'active')
    const pickFallback = () =>
      newestSonnet(activeModels) ??
      activeModels[0] ??
      newestSonnet(availableModels.models) ??
      availableModels.models[0]

    if (model === null) {
      // First time a live list has loaded and nothing has been explicitly chosen yet.
      const pick = pickFallback()
      if (pick) setModel(pick.id)
      return
    }

    if (availableModels.models.some((m) => m.id === model)) return

    const fallback = pickFallback()
    if (!fallback) return
    setModel(fallback.id)
    setModelNotice(`Your selected model is no longer available. Switched to ${fallback.displayName}.`)
  }, [availableModels.models, model, setModel])

  const effectiveModel = model ?? DEFAULT_MODEL

  function handleModelChange(nextModel: string) {
    setModel(nextModel)
    setModelNotice(null)
  }

  function handleDiagnosticFinish(comfortableBlockIds: string[]) {
    comfortableBlockIds.forEach((id) => setBlockState(id, 'comfortable'))
    saveDiagnosticDone()
    setView({ type: 'home' })
  }

  function handleDiagnosticSkip() {
    saveDiagnosticDone()
    setView({ type: 'home' })
  }

  function handleIntroDismiss() {
    saveIntroSeen()
    setIntroSeen(true)
  }

  function startIfNotStarted(blockId: string) {
    if (stateOf(blockId) === 'not-started') setBlockState(blockId, 'learning')
  }

  function openBlock(blockId: string) {
    const block = blocksById[blockId]
    if (!block || !isUnlocked(block, stateOf)) return
    startIfNotStarted(blockId)
    setView({ type: 'block', blockId, initialIndex: 0 })
  }

  function handleTakeMeBack(targetBlockId: string) {
    if (view.type !== 'block') return
    const targetBlock = blocksById[targetBlockId]
    if (!targetBlock || !isUnlocked(targetBlock, stateOf)) return
    setBookmark({ blockId: view.blockId, stepIndex: liveStepIndex })
    setBlockState(targetBlockId, 'learning')
    setView({ type: 'block', blockId: targetBlockId, initialIndex: 0 })
  }

  function handleReturn() {
    if (!bookmark) return
    setView({ type: 'block', blockId: bookmark.blockId, initialIndex: bookmark.stepIndex })
    setBookmark(null)
  }

  function handleContinue(position: LastPosition) {
    const block = blocksById[position.blockId]
    if (!block || !isUnlocked(block, stateOf)) return
    startIfNotStarted(position.blockId)
    setView({ type: 'block', blockId: position.blockId, initialIndex: position.stepIndex })
  }

  function handleMarkComfortable(blockId: string) {
    setBlockState(blockId, 'comfortable')
  }

  function resolveNextBlockId(blockId: string): string | null {
    const hypotheticalStateOf = (id: string) => (id === blockId ? 'comfortable' : stateOf(id))
    return resolveCurrentBlockId(null, hypotheticalStateOf)
  }

  useEffect(() => {
    if (view.type !== 'block') return
    const position = { blockId: view.blockId, stepIndex: liveStepIndex }
    setLastPosition(position)
    saveLastPosition(position)
  }, [view, liveStepIndex])

  const currentBlock = view.type === 'block' ? blocksById[view.blockId] : undefined
  const currentBlockIndex = currentBlock ? BLOCK_MAP.findIndex((b) => b.id === currentBlock.id) : -1
  const currentBlockState = currentBlock ? stateOf(currentBlock.id) : 'not-started'
  const nextBlockId = currentBlock ? resolveNextBlockId(currentBlock.id) : null
  const nextBlockTitle = nextBlockId ? resolveBlockTitle(nextBlockId) : null

  const headerSection = view.type === 'settings' ? 'settings' : view.type === 'diagnostic' ? 'diagnostic' : 'course'

  return (
    <div>
      {!introSeen && <IntroModal onDismiss={handleIntroDismiss} />}

      <Header
        current={headerSection}
        onCourse={() => setView({ type: 'home' })}
        onDiagnostic={() => setView({ type: 'diagnostic' })}
        onSettings={() => setView({ type: 'settings' })}
      />

      {bookmark && (
        <div className="border-b border-border bg-surface px-6 py-2 text-center text-sm">
          <button type="button" onClick={handleReturn} className="cursor-pointer text-action hover:underline">
            Return to where you were in <InlineMath text={resolveBlockTitle(bookmark.blockId)} />
          </button>
        </div>
      )}

      <Layout>
        {view.type === 'home' && (
          <BlockList stateOf={stateOf} onOpen={openBlock} lastPosition={lastPosition} onContinue={handleContinue} />
        )}

        {view.type === 'diagnostic' && (
          <Diagnostic onFinish={handleDiagnosticFinish} onSkip={handleDiagnosticSkip} />
        )}

        {view.type === 'settings' && (
          <Settings
            apiKey={apiKey}
            onSaveApiKey={setApiKey}
            model={effectiveModel}
            onSaveModel={handleModelChange}
            availableModels={availableModels}
            modelNotice={modelNotice}
          />
        )}

        {view.type === 'block' && currentBlock && (
          <div>
            <p className="flex items-center gap-1.5 text-[13px] font-semibold tracking-[0.06em] text-muted uppercase">
              <StateIcon state={currentBlockState} size={14} />
              {currentBlockIndex >= 0 ? (
                `Block ${currentBlockIndex + 1} of ${BLOCK_MAP.length}`
              ) : (
                <InlineMath text={currentBlock.title} />
              )}
              {' · '}
              {STATE_TEXT[currentBlockState]}
            </p>
            <h2 className="mt-2 font-serif text-[36px] leading-[1.2] font-semibold text-ink">
              <InlineMath text={currentBlock.title} />
            </h2>
            <div className="mt-6">
              <StepViewer
                key={view.blockId}
                block={currentBlock}
                initialIndex={view.initialIndex}
                stateOf={stateOf}
                onTakeMeBack={handleTakeMeBack}
                onIndexChange={setLiveStepIndex}
                apiKey={apiKey}
                model={effectiveModel}
                comfortableBlockTitles={comfortableBlockTitles}
                onMarkComfortable={() => handleMarkComfortable(currentBlock.id)}
                nextBlockTitle={nextBlockTitle}
                onOpenNext={() => nextBlockId && openBlock(nextBlockId)}
              />
            </div>
          </div>
        )}
      </Layout>
    </div>
  )
}

export default App
