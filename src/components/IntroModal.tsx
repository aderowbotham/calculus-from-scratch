import { useEffect, useRef } from 'react'

/** One-time introduction. Must be dismissed with its button: Escape and backdrop clicks do nothing. */
export function IntroModal({ onDismiss }: { onDismiss: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="intro-title"
      onCancel={(event) => event.preventDefault()}
      className="m-auto w-[calc(100%-48px)] max-w-[560px] rounded-2xl border border-border bg-surface p-8 text-ink shadow-step-card backdrop:bg-ink/50"
    >
      <h2 id="intro-title" className="font-serif text-[28px] leading-[1.25] font-semibold">
        Calculus From Scratch
      </h2>
      <div className="mt-4 space-y-3 text-base leading-normal text-ink">
        <p>
          A step-by-step calculus course that starts from basic algebra and builds up to integration, one small block
          at a time.
        </p>
        <p>
          It works with Claude. When you ask “Why?” or get an answer wrong, Claude explains using only what you’ve
          already learned.
        </p>
        <p>
          To turn this on, go to <strong className="font-semibold">Settings</strong> and paste in a Claude API key. To
          get one, sign in at platform.claude.com, open <strong className="font-semibold">API keys</strong> and create
          a key. Your key stays in this browser.
        </p>
      </div>
      <div className="mt-6 flex justify-end border-t border-border-soft pt-6">
        <button
          type="button"
          autoFocus
          onClick={onDismiss}
          className="h-12 cursor-pointer rounded-[10px] bg-action px-5 font-semibold text-white hover:bg-action-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
        >
          Got it
        </button>
      </div>
    </dialog>
  )
}
