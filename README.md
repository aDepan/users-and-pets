# RandomPpl

RandomPpl is a small full-stack app that combines a Spring Boot backend with a React + TypeScript frontend.

The backend fetches random people from the Random User API, assigns each returned user a dog image from the Dog API, and exposes the combined data through a single REST endpoint. The frontend consumes that endpoint and presents the results in a responsive UI with filtering and paged loading.

## Project Overview

- `backend/` - Spring Boot API that aggregates user and pet data
- `frontend/` - React app that displays users and lets you filter and paginate results

## Features

- Fetches people from `randomuser.me`
- Fetches one dog image per person from `dog.ceo`
- Exposes `GET /api/users-with-pet`
- Supports `page`, `results`, and optional `nationality`
- Responsive frontend with card/grid layout
- Infinite scrolling / paged loading for larger result sets
- Backend unit tests and frontend Playwright end-to-end tests

## Tech Stack

### Backend

- Java 21
- Spring Boot 3
- Maven
- JUnit 5
- Mockito

### Frontend

- React
- TypeScript
- Vite
- Playwright

## Requirements

Before running the project locally, make sure you have:

- Java 21
- Maven 3.9+ or use the included Maven Wrapper
- Node.js
- npm

## Running The Project

The backend and frontend run separately during local development.

### 1. Start the backend

From the `backend/` folder:

Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

macOS / Linux:

```bash
./mvnw spring-boot:run
```

Or, if Maven is installed globally:

```bash
mvn spring-boot:run
```

The backend starts at:

```text
http://localhost:8080
```

### 2. Start the frontend

From the `frontend/` folder:

```bash
npm install
npm run dev
```

If Playwright browsers are not installed yet:

```bash
npx playwright install
```

The frontend starts at:

```text
http://localhost:5173
```

## API Contract

### Endpoint

```http
GET /api/users-with-pet
```

### Query Parameters

- `page` optional, default `1`
- `results` optional, default `10`, capped at `50`
- `nationality` optional, example: `SE`, `NO`, `DK`, `IN`

## Running Tests

### Backend tests

From `backend/`:

Windows:

```powershell
.\mvnw.cmd test
```

macOS / Linux:

```bash
./mvnw test
```

### Frontend tests

From `frontend/`:

```bash
npm test
```

Useful alternatives:

```bash
npx playwright test --headed
npx playwright test --ui
npx playwright test tests/app.spec.ts
```

## Notes

- The frontend expects the backend to be running on `http://localhost:8080`
- Small requests are fetched in one request
- Larger requests are fetched in pages and appended with infinite scroll
- The backend uses a stable seed so pagination remains consistent

## More Detailed Docs

For more implementation-specific details, see:

- `backend/README.md`
- `frontend/README.md`
