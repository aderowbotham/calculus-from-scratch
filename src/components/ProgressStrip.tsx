/** Fixed-size per-item progress bars shared by the lesson steps and the
 * exercises, per DESIGN.md: done = filled ink, current = action outline,
 * upcoming = light outline. */
export function ProgressStrip({ total, currentIndex }: { total: number; currentIndex: number }) {
  return (
    <div className="flex flex-wrap gap-1.5" role="presentation">
      {Array.from({ length: total }, (_, i) => {
        if (i < currentIndex) {
          return <span key={i} className="h-2 w-7 rounded-[2px] bg-ink" />
        }
        if (i === currentIndex) {
          return <span key={i} className="h-2 w-7 rounded-[2px] border-2 border-action" />
        }
        return <span key={i} className="h-2 w-7 rounded-[2px] border border-[#A8A8A2]" />
      })}
    </div>
  )
}
