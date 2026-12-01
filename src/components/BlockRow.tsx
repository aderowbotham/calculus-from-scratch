import type { LearnerState } from '../types'
import { InlineMath } from './MathText'
import { StateIcon } from './StateIcon'

const ACTION_LABEL: Record<LearnerState, string> = {
  comfortable: 'Review',
  learning: 'Continue',
  'not-started': 'Start',
}

export function BlockRow({
  number,
  title,
  state,
  unlocked,
  missing,
  isCurrent,
  onOpen,
  onOpenPrereq,
}: {
  number: number
  title: string
  state: LearnerState
  unlocked: boolean
  missing: { id: string; title: string }[]
  isCurrent: boolean
  onOpen: () => void
  onOpenPrereq: (id: string) => void
}) {
  const left = (
    <>
      <span className="w-6 shrink-0 text-right text-[13px] tabular-nums text-faint">{number}</span>
      <span className={unlocked ? 'shrink-0 text-ink' : 'shrink-0 text-faint'}>
        <StateIcon state={unlocked ? state : 'locked'} />
      </span>
    </>
  )

  if (!unlocked) {
    return (
      <div className="flex min-h-[52px] items-center gap-3 border-t border-border-soft px-5 py-2.5">
        {left}
        <div className="min-w-0 flex-1">
          <p className="truncate text-[16px] font-medium text-muted-2">
            <InlineMath text={title} />
          </p>
          <p className="truncate text-[13px] text-muted-2">
            Do first:{' '}
            {missing.map((m, i) => (
              <span key={m.id}>
                {i > 0 && ', '}
                <button
                  type="button"
                  onClick={() => onOpenPrereq(m.id)}
                  className="cursor-pointer text-action hover:underline focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
                >
                  <InlineMath text={m.title} />
                </button>
              </span>
            ))}
          </p>
        </div>
        <span className="shrink-0 text-[14px] font-semibold text-faint">Locked</span>
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={onOpen}
      className="flex min-h-[52px] w-full cursor-pointer items-center gap-3 border-t border-border-soft px-5 py-2.5 text-left hover:bg-surface-sunken focus-visible:relative focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-action"
    >
      {left}
      <div className="min-w-0 flex-1">
        <p className={`truncate text-[16px] text-ink ${isCurrent ? 'font-semibold' : 'font-medium'}`}>
          <InlineMath text={title} />
        </p>
      </div>
      <span className="shrink-0 text-[14px] font-semibold text-action">{ACTION_LABEL[state]}</span>
    </button>
  )
}
