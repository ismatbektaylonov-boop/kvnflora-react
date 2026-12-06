# Getting Started

This React and Redux Toolkit project uses Vite for development and builds, and Vitest for tests.

Install dependencies with `npm ci`. Use Node.js 22.22.2 or later in the 22.x line, 24.15.0 or later in the 24.x line, or Node.js 26 and later.

## Local Flora backend

With Flora running on port 7001, add the following to `.env.development.local` and restart Vite.

```dotenv
VITE_API_URL=http://localhost:7001
```

Vite forwards `/api/` requests from port 7003 to Flora on port 7001. This includes the catalog, account and session endpoints, orders, and uploaded images. A deployed frontend needs equivalent routing for `/api/` so the browser can use Flora's session cookie on the same origin.

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in development mode.\
Open [http://localhost:7003](http://localhost:7003) to view it in the browser.

### `npm test`

Runs the tests in watch mode. Use `npm test -- --run` to run them once.

### `npm run build`

Checks TypeScript and builds the production app into the `build` folder.
