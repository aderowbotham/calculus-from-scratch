import type { ReactNode } from 'react'

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[70ch] px-6 py-12 text-lg leading-relaxed text-ink">
      {children}
    </div>
  )
}
