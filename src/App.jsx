import { useEffect, useState } from 'react'
import { act1, act2, act3 } from './data/gameData'
import './App.css'

const ACTS = {
  1: { name: '4 Clues, 1 Friend', rounds: act1 },
  2: { name: 'Year Guess', rounds: act2 },
  3: { name: 'Who Said It?', rounds: act3 },
}
const ROUND_SYMBOLS = ['🎄', '🌴', '⭐', '🎁']
const REVEAL_MS = 500 // pause between each place (1000 = 1 second)
const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

function Media({ src }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const isImg = /\.(jpe?g|png|webp|gif)$/i.test(src || '')
  if (!isImg || failedSrc === src)
    return <span className="placeholder">{src || 'No image'}</span>
  return (
    <img
      src={`${import.meta.env.BASE_URL}${src}`}
      alt=""
      onError={() => setFailedSrc(src)}
    />
  )
}

function Palm() {
  return (
    <svg className="palm" viewBox="0 0 500 700" aria-hidden="true">
      <g fill="#1a0f38">
        <path d="M232 700 C240 560 215 430 268 270 L288 276 C245 430 275 560 276 700 Z" />
        <path d="M278 272 C240 200 150 190 70 250 C150 235 215 250 278 272 Z" />
        <path d="M278 272 C220 270 140 300 100 380 C160 320 230 300 278 272 Z" />
        <path d="M278 272 C250 180 200 130 130 120 C190 160 240 210 278 272 Z" />
        <path d="M278 272 C270 190 300 120 360 80 C320 140 300 200 278 272 Z" />
        <path d="M278 272 C300 190 360 140 430 140 C370 170 320 220 278 272 Z" />
        <path d="M278 272 C330 200 400 195 450 240 C390 235 330 250 278 272 Z" />
        <path d="M278 272 C340 270 410 300 440 380 C390 320 330 300 278 272 Z" />
        <circle cx="270" cy="284" r="9" />
        <circle cx="289" cy="286" r="9" />
      </g>
      <g className="lights" fill="#ffd27a">
        <circle cx="254" cy="650" r="5" />
        <circle cx="252" cy="600" r="5" />
        <circle cx="248" cy="550" r="5" />
        <circle cx="244" cy="500" r="5" />
        <circle cx="246" cy="450" r="5" />
        <circle cx="252" cy="400" r="5" />
        <circle cx="258" cy="350" r="5" />
        <circle cx="268" cy="310" r="5" />
      </g>
    </svg>
  )
}

export default function App() {
  // Each person: { id, name, score }. Starts empty.
  const [people, setPeople] = useState(() => load('people', []))
  const [newName, setNewName] = useState('')
  const [act, setAct] = useState(() => load('act', 1))
  const [round, setRound] = useState(() => load('round', 0))
  const [revealed, setRevealed] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const [gotIt, setGotIt] = useState([]) // ids that already scored this round
  const [winH, setWinH] = useState(window.innerHeight)
  const [awards, setAwards] = useState(null) // null = closed, 0-3 = how many places revealed

  // Max players depends on screen height (between 4 and 12)
  const maxPlayers = Math.max(4, Math.min(12, Math.floor((winH - 330) / 46)))
  const full = people.length >= maxPlayers

  const rounds = ACTS[act].rounds
  const current = rounds[round]

  useEffect(() => {
    const onResize = () => setWinH(window.innerHeight)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    localStorage.setItem('people', JSON.stringify(people))
  }, [people])
  useEffect(() => {
    localStorage.setItem('act', JSON.stringify(act))
    localStorage.setItem('round', JSON.stringify(round))
  }, [act, round])

  const resetRound = () => {
    setRevealed(0)
    setShowAnswer(false)
    setGotIt([])
  }
  const goRound = (n) => {
    if (n >= 0 && n < rounds.length) {
      setRound(n)
      resetRound()
    }
  }
  const goAct = (a) => {
    setAct(a)
    setRound(0)
    resetRound()
  }
  const reveal = () =>
    act === 1 && revealed < 4 ? setRevealed(revealed + 1) : setShowAnswer(true)

  const adjust = (id, pts) =>
    setPeople((list) =>
      list.map((p) =>
        p.id === id ? { ...p, score: Math.max(0, p.score + pts) } : p,
      ),
    )

  // One point per person per round. Tap again to undo.
  const toggleGotIt = (id) => {
    if (gotIt.includes(id)) {
      setGotIt(gotIt.filter((x) => x !== id))
      adjust(id, -1)
    } else {
      setGotIt([...gotIt, id])
      adjust(id, 1)
    }
  }

  const rename = (id, name) =>
    setPeople((list) => list.map((p) => (p.id === id ? { ...p, name } : p)))

  const addPlayer = () => {
    const name = newName.trim()
    if (!name || full) return
    setPeople([...people, { id: Date.now() + Math.random(), name, score: 0 }])
    setNewName('')
  }

  const removePlayer = (id) => {
    if (window.confirm('Remove this player?')) {
      setPeople(people.filter((p) => p.id !== id))
      setGotIt(gotIt.filter((x) => x !== id))
    }
  }

  const resetScores = () => {
    if (window.confirm('Reset all scores to 0?')) {
      setPeople(people.map((p) => ({ ...p, score: 0 })))
      setGotIt([])
    }
  }
  const podium = [...new Set(people.map((p) => p.score))]
    .sort((a, b) => b - a)
    .slice(0, 3)
    .map((score) => ({
      score,
      names: people.filter((p) => p.score === score).map((p) => p.name),
    }))

  const nextAward = () =>
    setAwards((a) => Math.min((a ?? 0) + 1, podium.length))
  useEffect(() => {
    if (awards === null || awards >= podium.length) return
    const t = setTimeout(() => setAwards((a) => a + 1), REVEAL_MS)
    return () => clearTimeout(t)
  }, [awards, podium.length])

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT') return
      if (awards !== null) {
        if (e.code === 'Space') {
          e.preventDefault()
          nextAward()
        }
        if (e.key === 'Escape') setAwards(null)
        return
      }
      if (e.code === 'Space') {
        e.preventDefault()
        reveal()
      }
      if (e.key === 'ArrowRight') goRound(round + 1)
      if (e.key === 'ArrowLeft') goRound(round - 1)
      if (e.key.toLowerCase() === 'a') setShowAnswer((v) => !v)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className="app">
      <Palm />
      <header>
        <h1>Quiz Night</h1>
        <nav>
          {Object.entries(ACTS).map(([n, a]) => (
            <button
              key={n}
              className={Number(n) === act ? 'on' : ''}
              onClick={() => goAct(Number(n))}
            >
              Act {n}: {a.name}
            </button>
          ))}
        </nav>
        {act === 1 ? (
          <div className="round symbol" key={round}>
            {ROUND_SYMBOLS[round % ROUND_SYMBOLS.length]}
          </div>
        ) : (
          <div className="round">
            Round {round + 1} of {rounds.length}
          </div>
        )}
        <button className="mini" onClick={() => setAwards(0)}>
          🏆 Awards
        </button>
      </header>

      <main>
        <section className="stage">
          {act === 1 ? (
            <div className="grid" key={`${act}-${round}`}>
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className={`card ${i < revealed ? 'open' : ''}`}>
                  <div className="face back">{i + 1}</div>
                  <div className="face front">
                    <Media src={current.clues[i]} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="photo">
              <Media
                src={
                  showAnswer && current.revealImage
                    ? current.revealImage
                    : current.image
                }
              />
            </div>
          )}

          <div className="answerbar">
            {showAnswer ? (
              <span className="answer">{current.answer}</span>
            ) : (
              <span className="hint">
                {act === 1
                  ? revealed === 0
                    ? 'Press Space to reveal clue 1'
                    : `Clue ${revealed} of 4 showing`
                  : 'Press Space to reveal the answer'}
              </span>
            )}
          </div>

          <div className="controls">
            <button onClick={() => goRound(round - 1)}>Back</button>
            <button className="main" onClick={reveal}>
              {act === 1 && revealed < 4 ? 'Reveal next clue' : 'Show answer'}
            </button>
            <button onClick={() => setShowAnswer((v) => !v)}>
              Toggle answer
            </button>
            <button onClick={() => goRound(round + 1)}>Next round</button>
          </div>
        </section>

        <aside className="scoreboard">
          <h2>
            Scores{' '}
            <small>
              {people.length} of {maxPlayers} players
            </small>
          </h2>

          <div className="addrow">
            <input
              className="nameinput"
              placeholder={
                full ? 'Scoreboard is full' : 'Type a name, press Enter'
              }
              value={newName}
              disabled={full}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addPlayer()}
              aria-label="New player name"
            />
            <button
              className="main"
              disabled={full || !newName.trim()}
              onClick={addPlayer}
            >
              Add
            </button>
          </div>

          {people.length === 0 && (
            <p className="empty">No players yet. Add the first one above.</p>
          )}

          {people.map((p) => {
            const got = gotIt.includes(p.id)
            return (
              <div key={p.id} className="row">
                <input
                  className="nameinput"
                  value={p.name}
                  onChange={(e) => rename(p.id, e.target.value)}
                  aria-label="Player name"
                />
                <span className="pts">{p.score}</span>
                <button
                  className={`name ${got ? 'got' : ''}`}
                  onClick={() => toggleGotIt(p.id)}
                >
                  {got ? '✓ Got it' : '+1'}
                </button>
                <div className="btns">
                  <button className="mini" onClick={() => adjust(p.id, -1)}>
                    -1
                  </button>
                  <button className="mini" onClick={() => adjust(p.id, 1)}>
                    +1
                  </button>
                  <button
                    className="mini"
                    onClick={() => removePlayer(p.id)}
                    aria-label="Remove player"
                  >
                    ×
                  </button>
                </div>
              </div>
            )
          })}

          {people.length > 0 && (
            <button className="reset" onClick={resetScores}>
              Reset scores
            </button>
          )}
        </aside>
      </main>
      {awards !== null && (
        <div className="awards">
          <h2>🏆 Top Scores</h2>
          {podium.length === 0 ? (
            <p>No scores yet.</p>
          ) : (
            <div className="podium">
              {[1, 0, 2].map((i) => {
                const place = podium[i]
                if (!place) return <div key={i} className="step" />
                const shown = awards >= podium.length - i
                return (
                  <div
                    key={i}
                    className={`step p${i + 1} ${shown ? 'show' : ''}`}
                  >
                    <div className="who">
                      {shown ? place.names.join(', ') : '?'}
                    </div>
                    <div className="pts">
                      {shown
                        ? `${place.score} ${place.score === 1 ? 'pt' : 'pts'}`
                        : ''}
                    </div>
                    <div className="block">{['🥇', '🥈', '🥉'][i]}</div>
                  </div>
                )
              })}
            </div>
          )}
          <div className="awardbtns">
            <button
              className="main"
              onClick={nextAward}
              disabled={awards >= podium.length}
            >
              Reveal next
            </button>
            <button onClick={() => setAwards(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  )
}
