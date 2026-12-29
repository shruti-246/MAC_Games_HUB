import { useEffect, useState } from 'react'
import { Rich } from '../components/Rich'
import { Scoreboard } from '../components/Scoreboard'
import { Timer } from '../components/Timer'
import { defaultTeams, useStored, type Team } from '../lib/storage'
import type { RelayProblem } from '../types'

interface Saved {
  index: number
  teams: Team[]
}

/** Speed Solve Relay: all tables race on the same problem; first correct gets +3, every other correct table +1. */
export function SpeedRelay({ id, problems }: { id: string; problems: RelayProblem[] }) {
  const [st, setSt] = useStored<Saved>('relay:' + id, () => ({
    index: 0,
    teams: defaultTeams(4).map((t, i) => ({ ...t, name: 'G' + (i + 1) })),
  }))
  const [shown, setShown] = useState(false)
  const p = problems[Math.min(st.index, problems.length - 1)]

  useEffect(() => setShown(false), [st.index])
  const go = (d: number) => setSt({ ...st, index: Math.min(problems.length - 1, Math.max(0, st.index + d)) })

  return (
    <div className="relay">
      <div className="relay-main">
        <div className="round-bar">
          <button className="btn ghost small" onClick={() => go(-1)} disabled={st.index === 0}>← Previous</button>
          <div className="round-label">Problem {st.index + 1} of {problems.length}</div>
          <button className="btn ghost small" onClick={() => go(1)} disabled={st.index === problems.length - 1}>Next →</button>
        </div>
        <div className="relay-q"><Rich as="div" html={p.q} /></div>
        {shown ? (
          <div className="relay-a">
            <span className="kicker">Answer</span>
            <Rich as="div" html={p.a} />
          </div>
        ) : (
          <button className="btn gold" onClick={() => setShown(true)}>Reveal answer</button>
        )}
      </div>
      <aside className="relay-side">
        <div className="side-card">
          <Timer seconds={90} resetKey={st.index} />
        </div>
        <div className="side-card">
          <h3>Tables</h3>
          <p className="muted small">First correct +3 · every other correct table +1</p>
          <Scoreboard
            teams={st.teams}
            setTeams={(teams) => setSt({ ...st, teams })}
            quick={[3, 1, -1]}
            onReset={() => setSt({ index: 0, teams: st.teams.map((t) => ({ ...t, score: 0 })) })}
          />
        </div>
      </aside>
    </div>
  )
}