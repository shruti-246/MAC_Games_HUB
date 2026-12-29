import { useEffect, useState } from 'react'

/**
 * A tiny hash router (#/meetings/m2/jeopardy). Hash routes work on any static
 * host without server rewrites, including opening the build from a folder.
 */
export function useRoute(): string[] {
  const read = () =>
    window.location.hash
      .replace(/^#\/?/, '')
      .split('/')
      .filter(Boolean)
  const [parts, setParts] = useState(read)

  useEffect(() => {
    const onChange = () => {
      setParts(read())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return parts
}

export const href = (...parts: string[]) => '#/' + parts.join('/')