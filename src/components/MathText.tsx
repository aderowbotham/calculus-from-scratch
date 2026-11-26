import katex from 'katex'

const BLOCK_PATTERN = /(\$\$[^$]+\$\$)/g
const INLINE_PATTERN = /(\$[^$]+\$)/g

function renderMath(expr: string, displayMode: boolean): string {
  try {
    return katex.renderToString(expr, { throwOnError: false, displayMode })
  } catch {
    return expr
  }
}

function renderInlineSegments(text: string, keyPrefix: string) {
  return text.split(INLINE_PATTERN).map((part, i) => {
    if (part.startsWith('$') && part.endsWith('$') && part.length > 1) {
      return (
        <span
          key={`${keyPrefix}-${i}`}
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: renderMath(part.slice(1, -1), false) }}
        />
      )
    }
    return <span key={`${keyPrefix}-${i}`}>{part}</span>
  })
}

/**
 * Renders step/exercise body text as paragraphs of prose with inline
 * ($...$) maths, except key equations ($$...$$), which are rendered on
 * their own centred display line. Do not wrap this in a <p> yourself -
 * it produces its own paragraph and display-equation block elements.
 */
export function MathText({ text }: { text: string }) {
  const segments = text.split(BLOCK_PATTERN).filter((segment) => segment.trim().length > 0)
  return (
    <>
      {segments.map((segment, i) => {
        if (segment.startsWith('$$') && segment.endsWith('$$')) {
          return (
            <div
              key={i}
              className="my-3 overflow-x-auto"
              // eslint-disable-next-line react/no-danger
              dangerouslySetInnerHTML={{ __html: renderMath(segment.slice(2, -2), true) }}
            />
          )
        }
        return <p key={i}>{renderInlineSegments(segment, String(i))}</p>
      })}
    </>
  )
}

/** A single inline maths expression, for short label + maths lines like "Answer: $x$". */
export function InlineMath({ text }: { text: string }) {
  return <>{renderInlineSegments(text, 'inline')}</>
}
