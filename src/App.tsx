import { useState } from 'react'
import { BlockList } from './components/BlockList'
import { Layout } from './components/Layout'
import { StepViewer } from './components/StepViewer'
import { blocksById } from './content/blocks'
import { useProgress } from './progress/useProgress'

function App() {
  const { stateOf } = useProgress()
  const [openBlockId, setOpenBlockId] = useState<string | null>(null)
  const openBlock = openBlockId ? blocksById[openBlockId] : undefined

  return (
    <Layout>
      <h1 className="font-serif text-3xl font-semibold text-ink">Calculus From Scratch</h1>
      {openBlock ? (
        <div className="mt-8">
          <button
            type="button"
            onClick={() => setOpenBlockId(null)}
            className="text-sm text-primary underline"
          >
            &larr; Back to blocks
          </button>
          <h2 className="mt-4 font-serif text-2xl font-semibold text-ink">{openBlock.title}</h2>
          <div className="mt-6">
            <StepViewer block={openBlock} stateOf={stateOf} />
          </div>
        </div>
      ) : (
        <div className="mt-8">
          <BlockList stateOf={stateOf} onOpen={setOpenBlockId} />
        </div>
      )}
    </Layout>
  )
}

export default App
