export function Header({
  onHome,
  onSettings,
}: {
  onHome: () => void
  onSettings: () => void
}) {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-[70ch] items-center justify-between px-6 py-4 text-lg">
        <span className="font-serif text-lg font-semibold text-ink">Calculus From Scratch</span>
        <nav className="flex gap-4 text-sm">
          <button type="button" onClick={onHome} className="text-primary underline">
            Building blocks
          </button>
          <button type="button" onClick={onSettings} className="text-primary underline">
            Settings
          </button>
        </nav>
      </div>
    </header>
  )
}
