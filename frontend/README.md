# Random People Frontend

A responsive React + TypeScript frontend for the `GET /api/users-with-pet` backend endpoint.

The app lets a user request people from the backend, filter by nationality, choose how many users to load, and display the result in a clean card/grid layout with pet images.

## What It Does

- Calls the backend API at `http://localhost:8080/api/users-with-pet`
- Displays users and their pets in a responsive card layout
- Allows requesting users by nationality
- Allows selecting how many users to fetch
- Handles API errors gracefully
- Uses paged loading / infinite scrolling for larger result sets
- Includes Playwright end-to-end tests

## Tech Stack

- React
- TypeScript
- Vite
- Playwright

## Project Structure

- `src/App.tsx` - main page flow and API fetching logic
- `src/components/` - page components such as filters, cards, and list
- `src/atoms/` - reusable UI primitives like `Button`, `Input` etc.
- `src/theme.ts` - shared design tokens
- `src/theme-context.tsx` - theme + responsive context
- `tests/` - Playwright e2e tests

## Requirements

Before starting, make sure you have:

- Node.js installed
- npm installed
- the backend running on `http://localhost:8080`

## Install Dependencies

```bash
npm install
```

If Playwright browsers are not installed yet, run:

```bash
npx playwright install
```

## Run The App

Start the frontend development server:

```bash
npm run dev
```

The app will be available at:

```text
http://localhost:5173
```

## Run End-to-End Tests

Run all Playwright tests:

```bash
npm test
```

Useful alternatives:

```bash
npx playwright test --headed
npx playwright test --ui
npx playwright test tests/app.spec.ts
```

## Build For Production

```bash
npm run build
```

## Backend Contract

The frontend expects the backend endpoint:

```text
GET /api/users-with-pet
```

Supported query params used by the frontend:

- `page`
- `results`
- `nationality`

Example request:

```text
http://localhost:8080/api/users-with-pet?page=1&results=10&nationality=IN
```

## Notes

- Small requests are fetched in one request.
- Larger requests are fetched in pages and appended with infinite scroll.
- The UI is responsive and adapts to narrower screens using shared theme context.

