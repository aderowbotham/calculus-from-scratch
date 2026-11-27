import type { LearnerState } from '../types'

export type RowState = LearnerState | 'locked'

export const STATE_TEXT: Record<RowState, string> = {
  'not-started': 'Not started',
  learning: 'Learning',
  comfortable: 'Comfortable',
  locked: 'Locked',
}

/**
 * The four state shapes from DESIGN.md: empty circle, half-filled circle,
 * filled circle with a tick, and a padlock outline. Shape carries the
 * meaning so state is never conveyed by colour alone.
 */
export function StateIcon({ state, size = 18 }: { state: RowState; size?: number }) {
  const common = { width: size, height: size, viewBox: '0 0 20 20', 'aria-hidden': true } as const

  if (state === 'not-started') {
    return (
      <svg {...common}>
        <circle cx="10" cy="10" r="7.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    )
  }

  if (state === 'learning') {
    return (
      <svg {...common}>
        <circle cx="10" cy="10" r="7.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 2.75 A7.25 7.25 0 0 1 10 17.25 Z" fill="currentColor" />
      </svg>
    )
  }

  if (state === 'comfortable') {
    return (
      <svg {...common}>
        <circle cx="10" cy="10" r="7.25" fill="currentColor" />
        <path
          d="M6.5 10.3L8.8 12.6L13.5 7.6"
          fill="none"
          stroke="white"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  return (
    <svg {...common}>
      <rect x="5" y="9" width="10" height="8" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 9V6.5a3 3 0 0 1 6 0V9" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}
