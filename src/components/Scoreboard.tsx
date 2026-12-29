import { useState } from 'react'
import type { Team } from '../lib/storage'

interface Props {
  teams: Team[]
  setTeams: (t: Team[]) => void
  /** Quick buttons shown under each team, e.g. [+1, +3]. */
  quick?: number[]
  label?: string
  onReset?: () => void
}

/** Editable team names and scores, with add/remove and a two-click reset. */
export function Scoreboard({ teams, setTeams, quick = [1, -1], label = 'Table', onReset }: Props) {
  const [armed, setArmed] = useState(false)
  const lead = Math.max(...teams.map((t) => t.score))

  const update = (i: number, patch: Partial<Team>) =>
    setTeams(teams.map((t, j) => (j === i ? { ...t, ...patch } : t)))

  return (
    <section className="scoreboard" aria-label="Scores">
      {teams.map((t, i) => (
        <div key={i} className={'team' + (t.score === lead && lead > 0 ? ' leading' : '')}>
          <input
            className="team-name"
            value={t.name}
            aria-label={`Name of ${label.toLowerCase()} ${i + 1}`}
            onChange={(e) => update(i, { name: e.target.value })}
          />
          <div className="team-score" aria-live="polite">
            {t.score}
          </div>
          <div className="team-btns">
            {quick.map((q) => (
              <button
                key={q}
                className={'chip' + (q < 0 ? ' neg' : '')}
                onClick={() => update(i, { score: t.score + q })}
                aria-label={`${q > 0 ? 'Add' : 'Subtract'} ${Math.abs(q)} for ${t.name}`}
              >
                {q > 0 ? '+' + q : '−' + Math.abs(q)}
              </button>
            ))}
          </div>
        </div>
      ))}
      <div className="team-admin">
        <button
          className="btn small ghost"
          onClick={() => setTeams([...teams, { name: `${label} ${teams.length + 1}`, score: 0 }])}
          disabled={teams.length >= 8}
        >
          + {label}
        </button>
        <button
          className="btn small ghost"
          onClick={() => setTeams(teams.slice(0, -1))}
          disabled={teams.length <= 1}
        >
          − {label}
        </button>
        {onReset && (
          <button
            className={'btn small ' + (armed ? 'danger' : 'ghost')}
            onClick={() => {
              if (armed) {
                onReset()
                setArmed(false)
              } else setArmed(true)
            }}
            onBlur={() => setArmed(false)}
          >
            {armed ? 'Click again to reset' : 'Reset game'}
          </button>
        )}
      </div>
    </section>
  )
}