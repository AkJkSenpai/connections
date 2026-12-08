# Connections

An escape room puzzle site, built with React and [Vite](https://vite.dev).

## Escape room

The pages are played in order: a poem at `/`, three more puzzle pages, then the Connections game. Each page shows a "Seuraava" button once it is solved. Every text, answer and page URL is in [`src/puzzles.js`](src/puzzles.js); answer checking ignores case, extra spaces and trailing dots, and multi-field pages accept the answers in any order.

Pages after the start page live at random paths so they can't be guessed, and `vercel.json` sends every path to `index.html` so any of them can be opened directly.

## Setup

Requires Node 22.22+ or 24.15+. With nvm, run `nvm use` to pick up the version in `.nvmrc`, then:

```sh
npm install
```

## Scripts

- `npm start`: runs the dev server at [http://localhost:3000](http://localhost:3000) and reloads on changes.
- `npm run build`: builds for production into `build/`.
- `npm run preview`: serves the production build locally.
- `npm test`: runs the tests with [Vitest](https://vitest.dev) in watch mode (`npx vitest run` for a single run).
- `npm run lint`: lints with [oxlint](https://oxc.rs/docs/guide/usage/linter).
