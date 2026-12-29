import { useEffect, useState } from 'react'
import { Rich } from '../components/Rich'
import { Scoreboard } from '../components/Scoreboard'
import { Timer } from '../components/Timer'
import { defaultTeams, useStored, type Team } from '../lib/storage'
import type { ErrorCase } from '../types'

interface Saved {
  index: number
  teams: Team[]
}

/**
 * Error Detective: tables study a student's worked solution, point to the
 * first wrong step, then write the guiding question they would ask that student.
 */
export function ErrorDetective({ id, cases }: { id: string; cases: ErrorCase[] }) {
  const [st, setSt] = useStored<Saved>('err:' + id, () => ({ index: 0, teams: defaultTeams(4) }))
  const [picked, setPicked] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)
  const c = cases[Math.min(st.index, cases.length - 1)]

  useEffect(() => {
    setPicked(null)
    setRevealed(false)
  }, [st.index])

  const go = (d: number) => setSt({ ...st, index: Math.min(cases.length - 1, Math.max(0, st.index + d)) })

  return (
    <div className="detective">
      <div className="round-bar">
        <button className="btn ghost small" onClick={() => go(-1)} disabled={st.index === 0}>← Previous</button>
        <div className="round-dots" aria-label={`Case ${st.index + 1} of ${cases.length}`}>
          {cases.map((_, i) => (
            <button
              key={i}
              className={'dot' + (i === st.index ? ' on' : '')}
              onClick={() => setSt({ ...st, index: i })}
              aria-label={`Go to case ${i + 1}`}
            />
          ))}
        </div>
        <button className="btn ghost small" onClick={() => go(1)} disabled={st.index === cases.length - 1}>Next →</button>
      </div>

      <div className="det-grid">
        <section className="det-case">
          <div className="kicker">Case {st.index + 1}: {c.title}</div>
          <Rich as="div" className="det-prompt" html={c.prompt} />
          <div className="det-work-label">The student's work. Which step goes wrong first?</div>
          <ol className="det-steps">
            {c.steps.map((s, i) => {
              let cls = 'det-step'
              if (picked === i) cls += i === c.errorStep ? ' right' : ' wrong'
              if (revealed && i === c.errorStep) cls += ' right'
              return (
                <li key={i}>
                  <button className={cls} onClick={() => setPicked(i)} aria-label={`Step ${i + 1}`}>
                    <span className="step-no">{i + 1}</span>
                    <Rich html={s} />
                    {picked === i && <span className="step-tag">{i === c.errorStep ? 'Found it' : 'Not this one'}</span>}
                  </button>
                </li>
              )
            })}
          </ol>
          {!revealed ? (
            <button className="btn gold" onClick={() => setRevealed(true)}>Reveal the error</button>
          ) : (
            <div className="det-reveal">
              <div>
                <h3>What went wrong</h3>
                <Rich as="p" html={c.why} />
              </div>
              <div>
                <h3>Corrected work</h3>
                <Rich as="p" html={c.fix} />
              </div>
              <div className="det-ask">
                <h3>A question you could ask the student</h3>
                <Rich as="p" html={'“' + c.ask + '”'} />
              </div>
            </div>
          )}
        </section>

        <aside className="det-side">
          <div className="side-card">
            <h3>Your turn</h3>
            <p>
              Each table writes the <b>one question</b> it would ask this student, without giving the answer away.
              Share, then vote for the best one.
            </p>
            <Timer seconds={120} resetKey={st.index} />
          </div>
          <div className="side-card">
            <h3>Points</h3>
            <p className="muted small">+1 for finding the error · +2 for the best question</p>
            <Scoreboard
              teams={st.teams}
              setTeams={(teams) => setSt({ ...st, teams })}
              quick={[1, 2, -1]}
              onReset={() => setSt({ index: 0, teams: st.teams.map((t) => ({ ...t, score: 0 })) })}
            />
          </div>
        </aside>
      </div>
    </div>
  )
}