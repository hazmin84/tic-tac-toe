const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

export function calculateWinner(board) {
  for (const [a, b, c] of WINNING_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a]
    }
  }

  return null
}

export function isDraw(board) {
  return board.every(Boolean) && !calculateWinner(board)
}

export function makeMove(state, index) {
  if (state.gameOver || state.board[index]) {
    return state
  }

  const board = [...state.board]
  board[index] = state.currentPlayer
  const winner = calculateWinner(board)
  const draw = isDraw(board)

  return {
    board,
    currentPlayer: state.currentPlayer === 'X' ? 'O' : 'X',
    winner,
    draw,
    gameOver: Boolean(winner) || draw,
  }
}
