import { useEffect, useRef, useState } from 'react'
import { Rich } from '../components/Rich'
import { hashAnswer } from '../lib/answers'
import { useStored } from '../lib/storage'
import type { EscapeRoom as Room } from '../types'

interface Saved {
  solved: number
  startedAt: number | null
  finishedAt: number | null
  hintsUsed: number
  wrong: number
}

const fresh = (): Saved => ({ solved: 0, startedAt: null, finishedAt: null, hintsUsed: 0, wrong: 0 })
const mmss = (ms: number) => {
  const s = Math.floor(ms / 1000)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

/**
 * A chain of locks: each correct answer opens the next lock.
 * Only answer hashes are bundled (see src/lib/answers.ts), so players
 * cannot find the answers in the page source.
 */
export function EscapeRoom({ id, room, hashes }: { id: string; room: Room; hashes: string[] }) {
  const [st, setSt] = useStored<Saved>('esc:' + id, fresh)
  const [guess, setGuess] = useState('')
  const [feedback, setFeedback] = useState<'' | 'wrong' | 'right'>('')
  const [showHint, setShowHint] = useState(false)
  const [now, setNow] = useState(() => Date.now())
  const input = useRef<HTMLInputElement>(null)
  const total = room.locks.length
  const done = st.solved >= total

  useEffect(() => {
    if (!st.startedAt || done) return
    const t = window.setInterval(() => setNow(Date.now()), 500)
    return () => window.clearInterval(t)
  }, [st.startedAt, done])

  useEffect(() => {
    setShowHint(false)
    setGuess('')
    input.current?.focus()
  }, [st.solved])

  const check = () => {
    if (!guess.trim()) return
    if (hashAnswer(guess) === hashes[st.solved]) {
      setFeedback('right')
      const solved = st.solved + 1
      setSt({ ...st, solved, finishedAt: solved >= total ? Date.now() : null })
      window.setTimeout(() => setFeedback(''), 900)
    } else {
      setFeedback('wrong')
      setSt({ ...st, wrong: st.wrong + 1 })
      window.setTimeout(() => setFeedback(''), 700)
    }
  }

  const elapsed = st.startedAt ? Math.max(0, (st.finishedAt ?? now) - st.startedAt) : 0

  if (!st.startedAt) {
    return (
      <div className="escape">
        <div className="esc-intro">
          <Rich as="div" className="esc-story" html={room.story} />
          <p className="muted">
            {total} locks · each answer opens the next one · the clock starts when you press Start
          </p>
          <button className="btn gold big" onClick={() => {
              const t = Date.now()
              setNow(t)
              setSt({ ...fresh(), startedAt: t })
            }}>
            Start the clock
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="escape">
      <div className="esc-top">
        <div className="locks" aria-label={`${st.solved} of ${total} locks open`}>
          {room.locks.map((_, i) => (
            <span key={i} className={'lock' + (i < st.solved ? ' open' : i === st.solved ? ' current' : '')}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d={i < st.solved ? 'M7 11V7a5 5 0 0 1 9.6-2' : 'M7 11V7a5 5 0 0 1 10 0v4'}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <rect x="4" y="11" width="16" height="10" rx="2" fill="currentColor" />
              </svg>
              <span>{i + 1}</span>
            </span>
          ))}
        </div>
        <div className="esc-clock" aria-label="Elapsed time">{mmss(elapsed)}</div>
      </div>

      {done ? (
        <div className="esc-done">
          <div className="esc-done-title">You escaped!</div>
          <Rich as="div" className="esc-story" html={room.escaped} />
          <div className="esc-stats">
            <span><b>{mmss(elapsed)}</b> total time</span>
            <span><b>{st.wrong}</b> wrong tries</span>
            <span><b>{st.hintsUsed}</b> hints used</span>
          </div>
          <button className="btn ghost" onClick={() => setSt(fresh())}>Play again</button>
        </div>
      ) : (
        <div className={'esc-lock-card ' + feedback}>
          <div className="kicker">Lock {st.solved + 1} of {total}</div>
          <Rich as="div" className="esc-q" html={room.locks[st.solved].q} />
          <form
            className="esc-form"
            onSubmit={(e) => {
              e.preventDefault()
              check()
            }}
          >
            <input
              ref={input}
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              placeholder="Your answer"
              aria-label={`Answer for lock ${st.solved + 1}`}
              autoComplete="off"
              inputMode="text"
            />
            <button className="btn gold" type="submit">Try the lock</button>
          </form>
          <div className="esc-format">{room.locks[st.solved].format ?? 'Enter a number.'}</div>
          <div className="esc-feedback" aria-live="assertive">
            {feedback === 'wrong' && 'Not quite. Check your work and try again.'}
            {feedback === 'right' && 'Click! The lock opens.'}
          </div>
          {room.locks[st.solved].hint &&
            (showHint ? (
              <Rich as="div" className="esc-hint" html={'Hint: ' + room.locks[st.solved].hint} />
            ) : (
              <button
                className="btn ghost small"
                onClick={() => {
                  setShowHint(true)
                  setSt({ ...st, hintsUsed: st.hintsUsed + 1 })
                }}
              >
                Show a hint
              </button>
            ))}
        </div>
      )}
    </div>
  )
}