import katex from 'katex'
import { createElement, useMemo } from 'react'

/** Turns "Find $f(x+2)$" into HTML with the math typeset by KaTeX. */
export function renderRich(text: string): string {
  return text.replace(/\$([^$]+)\$/g, (_, tex: string) =>
    katex.renderToString(tex, { throwOnError: false, output: 'html' }),
  )
}

interface Props {
  html: string
  as?: 'span' | 'div' | 'p' | 'li'
  className?: string
}

/** Renders authored content (HTML plus $math$). Content comes only from this repo. */
export function Rich({ html, as = 'span', className }: Props) {
  const __html = useMemo(() => renderRich(html), [html])
  return createElement(as, { className, dangerouslySetInnerHTML: { __html } })
}