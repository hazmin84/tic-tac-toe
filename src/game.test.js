import { describe, expect, it } from 'vitest'
import { calculateWinner, isDraw, makeMove } from './game'

describe('calculateWinner', () => {
  it.each([
    ['top row', ['X', 'X', 'X', null, null, null, null, null, null]],
    ['middle row', [null, null, null, 'O', 'O', 'O', null, null, null]],
    ['bottom row', [null, null, null, null, null, null, 'X', 'X', 'X']],
  ])('detects a win across the %s', (_name, board) => {
    expect(calculateWinner(board)).toBe(board.find(Boolean))
  })

  it.each([
    ['left column', ['O', null, null, 'O', null, null, 'O', null, null]],
    ['center column', [null, 'X', null, null, 'X', null, null, 'X', null]],
    ['right column', [null, null, 'O', null, null, 'O', null, null, 'O']],
  ])('detects a win down the %s', (_name, board) => {
    expect(calculateWinner(board)).toBe(board.find(Boolean))
  })

  it.each([
    ['main diagonal', ['X', null, null, null, 'X', null, null, null, 'X']],
    ['anti diagonal', [null, null, 'O', null, 'O', null, 'O', null, null]],
  ])('detects a win across the %s', (_name, board) => {
    expect(calculateWinner(board)).toBe(board.find(Boolean))
  })

  it('returns null when there is no winner', () => {
    expect(calculateWinner(['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X'])).toBeNull()
  })
})

describe('isDraw', () => {
  it('detects a full board with no winner as a draw', () => {
    expect(isDraw(['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X'])).toBe(true)
  })

  it('does not report a draw when a winner exists', () => {
    expect(isDraw(['X', 'X', 'X', 'O', 'O', null, null, null, null])).toBe(false)
  })
})

describe('makeMove', () => {
  it('places the current player mark in an empty cell and advances the turn', () => {
    const state = makeMove({ board: Array(9).fill(null), currentPlayer: 'X', gameOver: false }, 4)

    expect(state.board).toEqual([null, null, null, null, 'X', null, null, null, null])
    expect(state.currentPlayer).toBe('O')
  })

  it('ignores a move when the target cell is occupied', () => {
    const original = { board: ['X', null, null, null, null, null, null, null, null], currentPlayer: 'O', gameOver: false }

    expect(makeMove(original, 0)).toEqual(original)
  })

  it('ignores a move after the game is over', () => {
    const original = { board: ['X', 'X', 'X', null, null, null, null, null, null], currentPlayer: 'O', gameOver: true }

    expect(makeMove(original, 3)).toEqual(original)
  })
})
