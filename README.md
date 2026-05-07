# Tic Tac Toe

React + Vite Tic Tac Toe MVP for local two-player play.

Target URL: https://poc.yeayyy.com/tictactoe

## Features

- 3x3 board
- X/O local two-player turns
- Current player, winner, and draw status messages
- Row, column, and diagonal win detection
- Occupied cells and completed games reject additional moves
- Reset button
- Responsive mobile-first UI
- Vite base path configured as `/tictactoe/`

## Development

```bash
npm install
npm run dev
```

## Test

```bash
npm test -- --run
```

## Build

```bash
npm run build
```

The production build is emitted to `dist/` and is configured for deployment under `/tictactoe/`.
