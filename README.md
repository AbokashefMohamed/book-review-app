# Book Review App

[![CI](https://github.com/AbokashefMohamed/book-review-app/actions/workflows/ci.yml/badge.svg)](https://github.com/AbokashefMohamed/book-review-app/actions/workflows/ci.yml)

A web app where you search for books with the Google Books API and read and write reviews.

## Features
- Search books and use pages to see more results.
- Book page with all reviews and star ratings.
- Register and log in with JWT.
- Create, edit and delete your own reviews.
- Profile page with your reviews.

## Tech stack
- Client: React, TypeScript, Vite, Redux Toolkit, Tailwind CSS, React Router
- Backend: Node.js, Express 4, MongoDB with Mongoose, JWT, bcryptjs
- Tests: Jest and Supertest (backend), Vitest and Testing Library (client)
- CI: GitHub Actions

## Screenshots
Add screenshots to `docs/screenshots/` and link them here.

<!-- ![Search](docs/screenshots/search.png) -->

## Setup and run
You need Node.js 20 or newer and a MongoDB database.

```bash
# Backend (port 3000)
cd backend
cp .env.example .env     # fill in the values
npm install
npm run seed             # optional: demo user demo@example.com / Demo1234! and one review
npm start

# Client (new terminal)
cd client
cp .env.example .env
npm install
npm run dev
```

## Run the tests
```bash
cd backend && npm test   # Jest and Supertest
cd client && npm test    # Vitest and Testing Library
```
To check the client build, run `npm run build` in `client/`.

## Project structure
```
backend/   Express API (routes, controllers, models, auth middleware, scripts/seed.js)
client/    React app (pages, components, Redux store, hooks)
docs/      Screenshots
```

## What I learned
- How to use a public API (Google Books) together with my own API and database.
- How to keep state in React with Redux Toolkit.
- How to protect API routes with a JWT middleware.
- How to write tests that do not need a database.

## Known limitations
- `backend/app.js` connects to MongoDB and starts the server when it is imported. The API tests therefore only check the auth middleware.
- Some UI text is in Swedish.

---
Built in 2025.

Licensed under the [MIT License](LICENSE).
