import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

function cells() {
  return screen.getAllByRole('button', { name: /^cell \d/i })
}

describe('App', () => {
  it('renders a 3 by 3 board with 9 cells', () => {
    render(<App />)

    expect(screen.getByRole('grid', { name: /tic tac toe board/i })).toBeInTheDocument()
    expect(cells()).toHaveLength(9)
  })

  it('shows X as the starting current player', () => {
    render(<App />)

    expect(screen.getByText(/current player: x/i)).toBeInTheDocument()
  })

  it('marks a clicked cell with X and advances to O', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(cells()[0])

    expect(cells()[0]).toHaveTextContent('X')
    expect(screen.getByText(/current player: o/i)).toBeInTheDocument()
  })

  it('does not change an occupied cell when clicked again', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(cells()[0])
    await user.click(cells()[0])

    expect(cells()[0]).toHaveTextContent('X')
    expect(screen.getByText(/current player: o/i)).toBeInTheDocument()
  })

  it('shows the winning player after a winning line', async () => {
    const user = userEvent.setup()
    render(<App />)

    for (const index of [0, 3, 1, 4, 2]) {
      await user.click(cells()[index])
    }

    expect(screen.getByText(/winner: x/i)).toBeInTheDocument()
  })

  it('prevents moves after the game is over', async () => {
    const user = userEvent.setup()
    render(<App />)

    for (const index of [0, 3, 1, 4, 2, 5]) {
      await user.click(cells()[index])
    }

    expect(cells()[5]).toHaveTextContent('')
  })

  it('shows draw when the board fills with no winner', async () => {
    const user = userEvent.setup()
    render(<App />)

    for (const index of [0, 1, 2, 4, 3, 5, 7, 6, 8]) {
      await user.click(cells()[index])
    }

    expect(screen.getByText(/draw/i)).toBeInTheDocument()
  })

  it('reset clears the board and returns to X', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(cells()[0])
    await user.click(screen.getByRole('button', { name: /reset game/i }))

    expect(cells()[0]).toHaveTextContent('')
    expect(screen.getByText(/current player: x/i)).toBeInTheDocument()
  })
})
