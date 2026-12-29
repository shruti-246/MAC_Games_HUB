import { useEffect, useState } from 'react'

/**
 * useState that is saved in localStorage, so a scoreboard survives a page
 * refresh in the middle of a meeting. Falls back to memory if storage is blocked.
 */
export function useStored<T>(key: string, initial: () => T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem('machub:' + key)
      if (raw) return JSON.parse(raw) as T
    } catch {
      /* storage unavailable */
    }
    return initial()
  })

  useEffect(() => {
    try {
      localStorage.setItem('machub:' + key, JSON.stringify(value))
    } catch {
      /* storage unavailable */
    }
  }, [key, value])

  return [value, setValue] as const
}

export interface Team {
  name: string
  score: number
}

export const defaultTeams = (n: number, label = 'Table'): Team[] =>
  Array.from({ length: n }, (_, i) => ({ name: `${label} ${i + 1}`, score: 0 }))