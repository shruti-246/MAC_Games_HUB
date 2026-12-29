import type { ReactNode } from 'react'
import { GameShell } from './components/Shell'
import { courses, escapeHashes, findUnit, units } from './content'
import { ErrorDetective } from './games/ErrorDetective'
import { EscapeRoom } from './games/EscapeRoom'
import { Jeopardy } from './games/Jeopardy'
import { SpeedRelay } from './games/SpeedRelay'
import { href, useRoute } from './lib/router'
import type { Unit } from './types'

/** The three meeting games, with when to use each and how long they take. */
const GAMES = [
  {
    id: 'detective',
    name: 'Error Detective',
    group: 'small-group',
    when: 'Small group',
    time: '20–25 min',
    blurb: 'Find the first wrong step in a student’s work, then write the question you would ask that student.',
    has: (u: Unit) => !!u.errorCases?.length,
  },
  {
    id: 'escape',
    name: 'Escape Room',
    group: 'small-group',
    when: 'Small group',
    time: '15–20 min',
    blurb: 'Five locks in a row. Each answer opens the next lock, and the clock is running.',
    has: (u: Unit) => !!u.escape && !!escapeHashes[u.id],
  },
  {
    id: 'relay',
    name: 'Speed Solve Relay',
    group: 'staff',
    when: 'Staff meeting',
    time: '15–20 min',
    blurb: 'Every table races on the same problem. First correct gets +3, every other correct table +1.',
    has: (u: Unit) => !!u.relay?.length,
  },
] as const

/** The two folders inside Meeting Games. */
const GROUPS = [
  { id: 'small-group', name: 'Small Group Meetings', blurb: 'Error Detective and Escape Room, for working closely in one group.' },
  { id: 'staff', name: 'Staff Meetings', blurb: 'Speed Solve Relay, where tables race each other.' },
] as const

type Group = (typeof GROUPS)[number]

const gamesFor = (unit: Unit, group: Group) => GAMES.filter((g) => g.group === group.id && g.has(unit))

const HOW_TO: Record<string, ReactNode> = {
  detective: (
    <ol>
      <li>Put the case on the projector. Give tables 2–3 minutes to find the first wrong step.</li>
      <li>Ask each table for its step. Click a step to check it, then <b>Reveal the error</b>.</li>
      <li>Start the 2-minute timer. Each table writes one guiding question it would ask the student.</li>
      <li>Tables share their questions and vote. Award +1 for finding the error, +2 for the best question.</li>
    </ol>
  ),
  escape: (
    <ol>
      <li>One group works on one screen. Press <b>Start the clock</b>.</li>
      <li>Type each answer and press <b>Try the lock</b>. Wrong tries and hints are counted.</li>
      <li>For a race, run it on several laptops and compare the final times.</li>
      <li>The leader key is in <code>LEADER_KEY.md</code> in the project folder, not on the site.</li>
    </ol>
  ),
  relay: (
    <ol>
      <li>Show the problem and start the 90-second timer.</li>
      <li>Each table solves it on a whiteboard and raises it when done.</li>
      <li>Reveal the answer. Give +3 to the first correct table and +1 to every other correct table.</li>
      <li>Change table names to match your rotation (G1–G4 by default).</li>
    </ol>
  ),
  jeopardy: (
    <ol>
      <li>Tables are teams. Rename them in the scoreboard under the board.</li>
      <li>The team in control picks a tile. Read the clue, then press <b>Show answer</b>.</li>
      <li>Award points to the team that answered. Played tiles are greyed out.</li>
      <li>Play one round per course. Scores carry over between rounds and survive a refresh.</li>
      <li><b>Reset game</b> clears the scores and the played tiles in all three rounds.</li>
    </ol>
  ),
}

function Home() {
  return (
    <main className="page">
      <section className="hero">
        <div className="kicker">Math Assistance Center</div>
        <h1>MAC Game Hub</h1>
        <p>Review games for tutor meetings. Pick a section to start.</p>
      </section>
      <div className="tiles two">
        <a className="tile-link big" href={href('meetings')}>
          <span className="tile-kicker">For tutors</span>
          <span className="tile-title">Meeting Games</span>
          <span className="tile-text">One module at a time, for small-group sessions and staff meetings.</span>
          <span className="tile-meta">{units.filter((u) => u.ready).length} of {units.length} units ready</span>
        </a>
        <a className="tile-link big alt" href={href('finals')}>
          <span className="tile-kicker">For tutors</span>
          <span className="tile-title">Final Review Jeopardy</span>
          <span className="tile-text">The last staff meeting before final exams: Jeopardy in three rounds, one per course.</span>
          <span className="tile-meta">{courses.map((c) => c.name).join(' · ')}</span>
        </a>
      </div>
    </main>
  )
}

function Meetings() {
  return (
    <main className="page">
      <nav className="crumbs"><a href={href()}>Home</a><span className="sep">/</span><span>Meeting Games</span></nav>
      <h1 className="page-title">Meeting Games</h1>
      <p className="lead">Pick the kind of meeting you are running.</p>
      <div className="tiles two">
        {GROUPS.map((group) => (
          <a key={group.id} className="tile-link big" href={href('meetings', group.id)}>
            <span className="tile-kicker">Folder</span>
            <span className="tile-title">{group.name}</span>
            <span className="tile-text">{group.blurb}</span>
            <span className="tile-meta">{units.filter((u) => u.ready).length} of {units.length} units ready</span>
          </a>
        ))}
      </div>
    </main>
  )
}

function GroupPage({ group }: { group: Group }) {
  return (
    <main className="page">
      <nav className="crumbs">
        <a href={href()}>Home</a><span className="sep">/</span>
        <a href={href('meetings')}>Meeting Games</a><span className="sep">/</span>
        <span>{group.name}</span>
      </nav>
      <h1 className="page-title">{group.name}</h1>
      <p className="lead">Units follow the Spring 2027 pacing calendar: each small-group session comes before the staff meeting and the lecture.</p>
      <div className="tiles">
        {units.map((u) =>
          u.ready ? (
            <a key={u.id} className="tile-link" href={href('meetings', group.id, u.id)}>
              <span className="tile-kicker">Week {u.week} · {u.sections}</span>
              <span className="tile-title">{u.title}</span>
              <span className="tile-text">{u.subtitle}</span>
              <span className="tile-meta">{gamesFor(u, group).length === 1 ? '1 game' : `${gamesFor(u, group).length} games`}</span>
            </a>
          ) : (
            <div key={u.id} className="tile-link soon" aria-disabled="true">
              <span className="tile-kicker">Week {u.week} · {u.sections}</span>
              <span className="tile-title">{u.title}</span>
              <span className="tile-text">{u.subtitle}</span>
              <span className="tile-meta">Coming soon</span>
            </div>
          ),
        )}
      </div>
    </main>
  )
}

function UnitPage({ unit, group }: { unit: Unit; group: Group }) {
  return (
    <main className="page">
      <nav className="crumbs">
        <a href={href()}>Home</a><span className="sep">/</span>
        <a href={href('meetings')}>Meeting Games</a><span className="sep">/</span>
        <a href={href('meetings', group.id)}>{group.name}</a><span className="sep">/</span>
        <span>{unit.title}</span>
      </nav>
      <div className="kicker">{unit.course} · {unit.sections} · Week {unit.week}</div>
      <h1 className="page-title">{unit.title}: {unit.subtitle}</h1>
      <div className="tiles">
        {gamesFor(unit, group).map((g) => (
          <a key={g.id} className="tile-link game" href={href('meetings', group.id, unit.id, g.id)}>
            <span className="tile-kicker">{g.when} · {g.time}</span>
            <span className="tile-title">{g.name}</span>
            <span className="tile-text">{g.blurb}</span>
          </a>
        ))}
      </div>
    </main>
  )
}

function Finals() {
  return (
    <main className="page">
      <nav className="crumbs"><a href={href()}>Home</a><span className="sep">/</span><span>Final Review</span></nav>
      <h1 className="page-title">Final Review Jeopardy</h1>
      <p className="lead">For the last staff meeting before final exams. Play the three rounds in order; scores carry over.</p>
      <div className="tiles">
        {courses.map((c, i) =>
          c.board ? (
            <a key={c.id} className="tile-link alt" href={href('finals', c.id)}>
              <span className="tile-kicker">Round {i + 1}</span>
              <span className="tile-title">{c.name}</span>
              <span className="tile-text">{c.board.sub}</span>
              <span className="tile-meta">Jeopardy + Final Jeopardy</span>
            </a>
          ) : (
            <div key={c.id} className="tile-link soon" aria-disabled="true">
              <span className="tile-kicker">Round {i + 1}</span>
              <span className="tile-title">{c.name}</span>
              <span className="tile-meta">{c.note}</span>
            </div>
          ),
        )}
      </div>
    </main>
  )
}

function NotFound() {
  return (
    <main className="page">
      <h1 className="page-title">Page not found</h1>
      <p><a href={href()}>Back to the MAC Game Hub</a></p>
    </main>
  )
}

export default function App() {
  const [section, a, b, c] = useRoute()
  let body: ReactNode

  if (!section) body = <Home />
  else if (section === 'meetings' && !a) body = <Meetings />
  else if (section === 'meetings') {
    // #/meetings/<folder>/<unit>/<game>
    const group = GROUPS.find((x) => x.id === a)
    const unit = findUnit(b)
    const game = group && unit && gamesFor(unit, group).find((g) => g.id === c)
    if (!group) body = <NotFound />
    else if (!b) body = <GroupPage group={group} />
    else if (!unit || !unit.ready) body = <NotFound />
    else if (!c) body = <UnitPage unit={unit} group={group} />
    else if (!game) body = <NotFound />
    else {
      const crumbs = [
        { label: 'Home', to: href() },
        { label: 'Meeting Games', to: href('meetings') },
        { label: group.name, to: href('meetings', group.id) },
        { label: unit.title, to: href('meetings', group.id, unit.id) },
        { label: game.name },
      ]
      body = (
        <GameShell crumbs={crumbs} title={game.name} kicker={`${unit.title} · ${unit.sections} · ${game.when}`} howTo={HOW_TO[game.id]}>
          {game.id === 'detective' && <ErrorDetective id={unit.id} cases={unit.errorCases!} />}
          {game.id === 'escape' && <EscapeRoom id={unit.id} room={unit.escape!} hashes={escapeHashes[unit.id]} />}
          {game.id === 'relay' && <SpeedRelay id={unit.id} problems={unit.relay!} />}
        </GameShell>
      )
    }
  } else if (section === 'finals' && !a) body = <Finals />
  else if (section === 'finals') {
    const index = courses.findIndex((c) => c.id === a)
    const course = courses[index]
    if (!course?.board || b) body = <NotFound />
    else {
      body = (
        <GameShell
          crumbs={[
            { label: 'Home', to: href() },
            { label: 'Final Review', to: href('finals') },
            { label: course.name },
          ]}
          title={`Round ${index + 1}: ${course.name}`}
          kicker={`Final Review Jeopardy · ${course.board.sub ?? ''}`}
          howTo={HOW_TO.jeopardy}
        >
          <Jeopardy key={course.id} board={course.board} teamLabel="Table" />
        </GameShell>
      )
    }
  } else body = <NotFound />

  return (
    <>
      {body}
      <footer className="site-foot">
        MAC Game Hub · built by Shruti Debnath, Lead Tutor, Math Assistance Center
      </footer>
    </>
  )
}
