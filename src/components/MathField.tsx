import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import 'mathlive'
import type { MathfieldElement } from 'mathlive'

export interface MathFieldHandle {
  insert: (latex: string) => void
  focus: () => void
  setValue: (latex: string) => void
}

export const MathField = forwardRef<
  MathFieldHandle,
  { initialValue?: string; onChange: (latex: string) => void; onEnter?: () => void }
>(function MathField({ initialValue = '', onChange, onEnter }, ref) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mfRef = useRef<MathfieldElement | null>(null)
  const onEnterRef = useRef(onEnter)
  onEnterRef.current = onEnter

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const mf = document.createElement('math-field') as MathfieldElement
    mf.value = initialValue
    mf.className = 'w-full'

    const handleInput = () => onChange(mf.value)
    const handleKeydown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && onEnterRef.current) {
        e.preventDefault()
        onEnterRef.current()
      }
    }
    mf.addEventListener('input', handleInput)
    mf.addEventListener('keydown', handleKeydown)
    container.appendChild(mf)
    mfRef.current = mf

    return () => {
      mf.removeEventListener('input', handleInput)
      mf.removeEventListener('keydown', handleKeydown)
      mf.remove()
      mfRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useImperativeHandle(ref, () => ({
    insert: (latex: string) => {
      mfRef.current?.insert(latex)
      mfRef.current?.focus()
    },
    focus: () => mfRef.current?.focus(),
    setValue: (latex: string) => {
      if (mfRef.current) mfRef.current.value = latex
      onChange(latex)
    },
  }))

  return <div ref={containerRef} className="rounded-md border border-border px-3 py-2" />
})
