import { useEffect, useRef, useState } from 'react'

interface Props {
  seconds: number
  /** Changing this key resets the timer (for example, a new round). */
  resetKey?: string | number
  compact?: boolean
}

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

/** Countdown with start/pause/reset and ±30 s. Turns red in the last 10 seconds. */
export function Timer({ seconds, resetKey, compact }: Props) {
  const [total, setTotal] = useState(seconds)
  const [left, setLeft] = useState(seconds)
  const [running, setRunning] = useState(false)
  const tick = useRef<number | undefined>(undefined)

  useEffect(() => {
    setLeft(total)
    setRunning(false)
  }, [resetKey, total])

  useEffect(() => {
    if (!running) return
    tick.current = window.setInterval(() => {
      setLeft((l) => {
        if (l <= 1) {
          setRunning(false)
          return 0
        }
        return l - 1
      })
    }, 1000)
    return () => window.clearInterval(tick.current)
  }, [running])

  const adjust = (d: number) => setTotal((t) => Math.max(30, t + d))

  return (
    <div className={'timer' + (compact ? ' compact' : '') + (left <= 10 ? ' low' : '') + (left === 0 ? ' done' : '')}>
      <div className="timer-face" role="timer" aria-live="off">
        {left === 0 ? "Time's up" : fmt(left)}
      </div>
      <div className="timer-btns">
        <button className="btn small" onClick={() => setRunning((r) => !r)} disabled={left === 0}>
          {running ? 'Pause' : left === total ? 'Start' : 'Resume'}
        </button>
        <button className="btn small ghost" onClick={() => { setRunning(false); setLeft(total) }}>
          Reset
        </button>
        {!compact && (
          <>
            <button className="btn small ghost" onClick={() => adjust(-30)} aria-label="30 seconds less">
              −30s
            </button>
            <button className="btn small ghost" onClick={() => adjust(30)} aria-label="30 seconds more">
              +30s
            </button>
          </>
        )}
      </div>
    </div>
  )
}