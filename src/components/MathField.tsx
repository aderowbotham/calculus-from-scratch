import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import 'mathlive'
import type { MathfieldElement } from 'mathlive'

export interface MathFieldHandle {
  insert: (latex: string) => void
  focus: () => void
  setValue: (latex: string) => void
}

export const MathField = forwardRef<MathFieldHandle, { initialValue?: string; onChange: (latex: string) => void }>(
  function MathField({ initialValue = '', onChange }, ref) {
    const containerRef = useRef<HTMLDivElement>(null)
    const mfRef = useRef<MathfieldElement | null>(null)

    useEffect(() => {
      const container = containerRef.current
      if (!container) return

      const mf = document.createElement('math-field') as MathfieldElement
      mf.value = initialValue
      mf.className = 'w-full'

      const handleInput = () => onChange(mf.value)
      mf.addEventListener('input', handleInput)
      container.appendChild(mf)
      mfRef.current = mf

      return () => {
        mf.removeEventListener('input', handleInput)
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
  },
)
