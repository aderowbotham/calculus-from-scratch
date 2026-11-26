import type { LearnerState } from '../types'

export const STATE_LABELS: Record<LearnerState, { icon: string; text: string }> = {
  'not-started': { icon: '○', text: 'Not started' },
  learning: { icon: '◐', text: 'Learning' },
  comfortable: { icon: '✓', text: 'Comfortable' },
}

export function StateBadge({ state }: { state: LearnerState }) {
  const { icon, text } = STATE_LABELS[state]
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-ink-soft">
      <span aria-hidden="true">{icon}</span>
      {text}
    </span>
  )
}
