import { useEffect, useState } from 'react'
import { Rich } from '../components/Rich'
import { Scoreboard } from '../components/Scoreboard'
import { defaultTeams, useStored, type Team } from '../lib/storage'
import type { JeopardyBoard } from '../types'

interface Saved {
  used: string[]
  teams: Team[]
}

type Open =
  | { kind: 'clue'; c: number; r: number; value: number; stage: 'dd' | 'q' | 'a' }
  | { kind: 'final'; stage: 'wager' | 'q' | 'a' }

/**
 * Facilitator-run Jeopardy board: tiles, Daily Double, Final Jeopardy and team scores.
 * All rounds share one saved state, so scores carry from one course to the next.
 */
export function Jeopardy({ board, teamLabel = 'Team' }: { board: JeopardyBoard; teamLabel?: string }) {
  const fresh = (): Saved => ({ used: [], teams: defaultTeams(3, teamLabel) })
  const [st, setSt] = useStored<Saved>('jeo:final', fresh)
  const [open, setOpen] = useState<Open | null>(null)
  const [wager, setWager] = useState<number[]>([])
  const [marked, setMarked] = useState<boolean[]>([])
  const step = board.step ?? 100
  const rows = Math.max(...board.cats.map((c) => c.clues.length))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const setTeams = (teams: Team[]) => setSt({ ...st, teams })
  const award = (i: number, delta: number) =>
    // Update from the latest state, so awarding points and closing the clue don't overwrite each other.
    setSt((prev) => ({ ...prev, teams: prev.teams.map((t, j) => (j === i ? { ...t, score: t.score + delta } : t)) }))

  const close = () => {
    if (open?.kind === 'clue') {
      const id = `${board.id}:${open.c}-${open.r}`
      setSt((prev) => (prev.used.includes(id) ? prev : { ...prev, used: [...prev.used, id] }))
    }
    setOpen(null)
  }

  const openTile = (c: number, r: number) => {
    const isDD = board.dd && board.dd[0] === c && board.dd[1] === r
    setOpen({ kind: 'clue', c, r, value: (r + 1) * step, stage: isDD ? 'dd' : 'q' })
  }

  const isUsed = (c: number, r: number) => st.used.includes(`${board.id}:${c}-${r}`)
  const allUsed = board.cats.every((cat, c) => cat.clues.every((_, r) => isUsed(c, r)))

  return (
    <div className="jeopardy">
      <div className="jeo-board" style={{ gridTemplateColumns: `repeat(${board.cats.length}, minmax(0, 1fr))` }} role="grid">
        {board.cats.map((cat) => (
          <div key={cat.name} className="jeo-cat" role="columnheader">
            {cat.name}
          </div>
        ))}
        {Array.from({ length: rows }).flatMap((_, r) =>
          board.cats.map((cat, c) => {
            if (!cat.clues[r]) return <div key={`${c}-${r}`} className="jeo-tile empty" />
            const used = isUsed(c, r)
            return (
              <button
                key={`${c}-${r}`}
                className={'jeo-tile' + (used ? ' used' : '')}
                disabled={used}
                onClick={() => openTile(c, r)}
                aria-label={`${cat.name} for ${(r + 1) * step}${used ? ', already played' : ''}`}
              >
                {used ? '' : (r + 1) * step}
              </button>
            )
          }),
        )}
      </div>

      <div className="jeo-under">
        <Scoreboard
          teams={st.teams}
          setTeams={setTeams}
          quick={[step, -step]}
          label={teamLabel}
          onReset={() => setSt({ used: [], teams: st.teams.map((t) => ({ ...t, score: 0 })) })}
        />
        {board.final && (
          <button
            className={'btn gold' + (allUsed ? ' pulse' : '')}
            onClick={() => {
              setWager(st.teams.map(() => 0))
              setMarked(st.teams.map(() => false))
              setOpen({ kind: 'final', stage: 'wager' })
            }}
          >
            Final Jeopardy
          </button>
        )}
      </div>

      {open && (
        <div className="overlay" role="dialog" aria-modal="true">
          <div className="jeo-card">
            {open.kind === 'clue' ? (
              <>
                <div className="jeo-card-top">
                  <span>{board.cats[open.c].name}</span>
                  <span>{open.stage === 'dd' ? 'Daily Double' : open.value}</span>
                </div>
                {open.stage === 'dd' ? (
                  <div className="jeo-dd">
                    <div className="dd-title">Daily Double!</div>
                    <label>
                      Wager{' '}
                      <input
                        type="number"
                        min={0}
                        defaultValue={open.value}
                        onChange={(e) => setOpen({ ...open, value: Math.max(0, Number(e.target.value) || 0) })}
                      />
                    </label>
                    <button className="btn gold" onClick={() => setOpen({ ...open, stage: 'q' })}>
                      Show the clue
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="jeo-q"><Rich as="div" html={board.cats[open.c].clues[open.r][0]} /></div>
                    {open.stage === 'a' && <Rich as="div" className="jeo-a" html={board.cats[open.c].clues[open.r][1]} />}
                    <div className="jeo-actions">
                      {open.stage === 'q' ? (
                        <button className="btn gold" onClick={() => setOpen({ ...open, stage: 'a' })} autoFocus>
                          Show answer
                        </button>
                      ) : (
                        <>
                          <div className="award">
                            {st.teams.map((t, i) => (
                              <span key={i} className="award-team">
                                <span>{t.name}</span>
                                <button className="chip" onClick={() => { award(i, open.value); close() }}>
                                  +{open.value}
                                </button>
                                <button className="chip neg" onClick={() => award(i, -open.value)}>
                                  −{open.value}
                                </button>
                              </span>
                            ))}
                          </div>
                          <button className="btn ghost light" onClick={close}>
                            Back to board
                          </button>
                        </>
                      )}
                    </div>
                  </>
                )}
              </>
            ) : (
              board.final && (
                <>
                  <div className="jeo-card-top">
                    <span>Final Jeopardy</span>
                    <span>{board.final.cat}</span>
                  </div>
                  {open.stage === 'wager' && (
                    <div className="jeo-dd">
                      <div className="dd-title small">{board.final.cat}</div>
                      <p>Each team writes a secret wager, from 0 up to its score.</p>
                      <div className="wagers">
                        {st.teams.map((t, i) => (
                          <label key={i}>
                            {t.name}
                            <input
                              type="number"
                              min={0}
                              max={Math.max(0, t.score)}
                              value={wager[i] ?? 0}
                              onChange={(e) =>
                                setWager(wager.map((w, j) => (j === i ? Math.min(Math.max(0, Number(e.target.value) || 0), Math.max(0, t.score)) : w)))
                              }
                            />
                          </label>
                        ))}
                      </div>
                      <button className="btn gold" onClick={() => setOpen({ kind: 'final', stage: 'q' })}>
                        Show the clue
                      </button>
                    </div>
                  )}
                  {open.stage !== 'wager' && <div className="jeo-q"><Rich as="div" html={board.final.q} /></div>}
                  {open.stage === 'a' && <Rich as="div" className="jeo-a" html={board.final.a} />}
                  {open.stage === 'q' && (
                    <div className="jeo-actions">
                      <button className="btn gold" onClick={() => setOpen({ kind: 'final', stage: 'a' })}>
                        Show answer
                      </button>
                    </div>
                  )}
                  {open.stage === 'a' && (
                    <div className="jeo-actions">
                      <div className="award">
                        {st.teams.map((t, i) => (
                          <span key={i} className="award-team">
                            <span>{t.name} ({wager[i] ?? 0})</span>
                            <button className="chip" disabled={marked[i]} onClick={() => { award(i, wager[i] ?? 0); setMarked(marked.map((m, j) => m || j === i)) }}>Right</button>
                            <button className="chip neg" disabled={marked[i]} onClick={() => { award(i, -(wager[i] ?? 0)); setMarked(marked.map((m, j) => m || j === i)) }}>Wrong</button>
                          </span>
                        ))}
                      </div>
                      <button className="btn ghost light" onClick={close}>Done</button>
                    </div>
                  )}
                </>
              )
            )}
          </div>
        </div>
      )}
    </div>
  )
}
