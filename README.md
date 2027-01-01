# fullstack-web-starter

[![CI](https://github.com/Arafat32-Oss-Ai/fullstack-web-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/Arafat32-Oss-Ai/fullstack-web-starter/actions/workflows/ci.yml)

Clean, modular full-stack web starter with an Express API, a lightweight frontend, CI, and a pull request template.

## Project structure

```text
.
├── .github/
│   ├── pull_request_template.md
│   └── workflows/
│       └── ci.yml
├── backend/
│   ├── routes/
│   │   └── health.js
│   ├── test/
│   │   └── health.test.js
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── main.js
│   │   └── styles.css
│   ├── index.html
│   └── package.json
├── .env.example
└── LICENSE
```

## Requirements

- Node.js 24 or later
- npm

## Run the backend and frontend

```bash
cd backend
npm ci
npm start
```

The backend serves the frontend at <http://localhost:4000> and exposes the health endpoint at <http://localhost:4000/api/health>. Set `PORT` to use another port; see [`.env.example`](./.env.example). Node does not load `.env` files automatically, so export the variables in your shell or use your preferred environment-file loader.

## Checks

Run backend syntax checks and tests:

```bash
cd backend
npm run lint
npm test
```

Run the frontend build check:

```bash
cd frontend
npm run build
```

## License

Distributed under the [MIT License](./LICENSE).
