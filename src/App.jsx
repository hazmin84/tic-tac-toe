import { useState } from 'react'
import './App.css'
import { makeMove } from './game'

const initialState = {
  board: Array(9).fill(null),
  currentPlayer: 'X',
  winner: null,
  draw: false,
  gameOver: false,
}

function App() {
  const [game, setGame] = useState(initialState)

  const status = game.winner
    ? `Winner: ${game.winner}`
    : game.draw
      ? 'Draw game'
      : `Current player: ${game.currentPlayer}`

  function handleCellClick(index) {
    setGame((state) => makeMove(state, index))
  }

  function resetGame() {
    setGame({ ...initialState, board: Array(9).fill(null) })
  }

  return (
    <main className="app-shell">
      <section className="game-card" aria-labelledby="game-title">
        <div className="hero-copy">
          <p className="eyebrow">React local two-player game</p>
          <h1 id="game-title">Tic Tac Toe</h1>
          <p className="intro">Take turns, block the fork, and claim three in a row.</p>
        </div>

        <p className="status" aria-live="polite">{status}</p>

        <div className="board" role="grid" aria-label="Tic Tac Toe board">
          {game.board.map((mark, index) => (
            <button
              aria-label={`Cell ${index + 1}${mark ? ` ${mark}` : ' empty'}`}
              className="cell"
              disabled={game.gameOver || Boolean(mark)}
              key={index}
              onClick={() => handleCellClick(index)}
              type="button"
            >
              {mark}
            </button>
          ))}
        </div>

        <button className="reset-button" onClick={resetGame} type="button">
          Reset game
        </button>
      </section>
    </main>
  )
}

export default App
