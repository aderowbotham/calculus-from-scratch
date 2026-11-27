export type Section = 'course' | 'diagnostic' | 'settings'

function NavLink({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`cursor-pointer border-b-2 pb-0.5 text-[15px] font-medium transition-colors focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action ${
        active ? 'border-ink text-ink' : 'border-transparent text-ink-2 hover:text-ink'
      }`}
    >
      {label}
    </button>
  )
}

export function Header({
  current,
  onCourse,
  onDiagnostic,
  onSettings,
}: {
  current: Section
  onCourse: () => void
  onDiagnostic: () => void
  onSettings: () => void
}) {
  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex max-w-[800px] items-center justify-between px-6 py-4">
        <span className="font-serif text-[26px] font-semibold tracking-[-0.01em] text-ink">
          Calculus From Scratch
        </span>
        <nav className="flex items-center gap-6">
          <NavLink label="Course" active={current === 'course'} onClick={onCourse} />
          <NavLink label="Quick check" active={current === 'diagnostic'} onClick={onDiagnostic} />
          <NavLink label="Settings" active={current === 'settings'} onClick={onSettings} />
        </nav>
      </div>
    </header>
  )
}
