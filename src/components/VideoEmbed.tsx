import type { StepVideo } from '../types'

function extractYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url)
    if (parsed.hostname.includes('youtu.be')) {
      return parsed.pathname.slice(1) || null
    }
    if (parsed.hostname.includes('youtube.com')) {
      return parsed.searchParams.get('v')
    }
    return null
  } catch {
    return null
  }
}

export function VideoEmbed({ video }: { video: StepVideo }) {
  const id = extractYouTubeId(video.url)
  if (!id) return null

  const params = new URLSearchParams()
  if (video.startSeconds) params.set('start', String(video.startSeconds))
  if (video.endSeconds) params.set('end', String(video.endSeconds))
  const query = params.toString()
  const src = `https://www.youtube.com/embed/${id}${query ? `?${query}` : ''}`

  return (
    <div className="mt-4">
      <div className="aspect-video overflow-hidden rounded-[10px] border border-border">
        <iframe
          src={src}
          title={video.title}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <p className="mt-1 text-[13px] text-muted">{video.title}</p>
    </div>
  )
}
