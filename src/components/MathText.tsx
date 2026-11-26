import katex from 'katex'

const MATH_PATTERN = /(\$\$[^$]+\$\$|\$[^$]+\$)/g

function renderMath(expr: string, displayMode: boolean): string {
  try {
    return katex.renderToString(expr, { throwOnError: false, displayMode })
  } catch {
    return expr
  }
}

/** Renders text containing inline ($...$) and block ($$...$$) maths via KaTeX. */
export function MathText({ text }: { text: string }) {
  const parts = text.split(MATH_PATTERN)
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('$$') && part.endsWith('$$')) {
          return (
            // eslint-disable-next-line react/no-danger
            <span key={i} dangerouslySetInnerHTML={{ __html: renderMath(part.slice(2, -2), true) }} />
          )
        }
        if (part.startsWith('$') && part.endsWith('$')) {
          return (
            // eslint-disable-next-line react/no-danger
            <span key={i} dangerouslySetInnerHTML={{ __html: renderMath(part.slice(1, -1), false) }} />
          )
        }
        return <span key={i}>{part}</span>
      })}
    </>
  )
}
