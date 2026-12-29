import { useState, type ReactNode } from 'react'

interface Crumb {
  label: string
  to?: string
}

interface Props {
  crumbs: Crumb[]
  title: string
  kicker?: string
  howTo?: ReactNode
  children: ReactNode
}

/** Frame for every game: breadcrumb, title, "How to run it" notes and full-screen toggle. */
export function GameShell({ crumbs, title, kicker, howTo, children }: Props) {
  const [showHow, setShowHow] = useState(false)

  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen()
    else void document.documentElement.requestFullscreen?.()
  }

  return (
    <div className="game-page">
      <header className="game-bar">
        <nav className="crumbs" aria-label="Breadcrumb">
          {crumbs.map((c, i) => (
            <span key={i}>
              {c.to ? <a href={c.to}>{c.label}</a> : <span aria-current="page">{c.label}</span>}
              {i < crumbs.length - 1 && <span className="sep">/</span>}
            </span>
          ))}
        </nav>
        <div className="bar-actions">
          {howTo && (
            <button className="btn ghost" onClick={() => setShowHow((v) => !v)} aria-expanded={showHow}>
              {showHow ? 'Hide steps' : 'How to run it'}
            </button>
          )}
          <button className="btn ghost" onClick={toggleFullscreen}>
            Full screen
          </button>
        </div>
      </header>
      <div className="game-head">
        {kicker && <div className="kicker">{kicker}</div>}
        <h1>{title}</h1>
      </div>
      {showHow && howTo && <section className="howto">{howTo}</section>}
      {children}
    </div>
  )
}