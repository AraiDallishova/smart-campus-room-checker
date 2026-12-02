# Smart Campus Room Availability Checker

A small application that checks whether a campus room can be booked for a requested start time and duration. All booking data in this project is fictional.

## Acceptance criteria
- AC1: Start time is in the future.
- AC2: Duration is > 0 and <= 120 minutes.
- AC3: Overlapping bookings are unavailable.
- AC4: A blocked room is unavailable.
- AC5: The result is clear; bookings remain unchanged.
- AC6: Invalid inputs show understandable feedback.

## Tech stack
- TypeScript, Vite
- Vitest (tests), ESLint (linting)

## Requirements
- Node.js 18 or newer
- npm

## Setup
1. Clone the repository:
   ```
   git clone https://github.com/AraiDallishova/smart-campus-room-checker.git
   ```
2. Go to the project folder:
   ```
   cd smart-campus-room-checker
   ```
3. Install dependencies:
   ```
   npm install
   ```

## Run the application
```
npm run dev
```

## Run tests
```
npm test
```

## Other useful commands
| Command | Purpose |
|---|---|
| `npm run build` | Build the project for production |
| `npm run lint` | Check code style with ESLint |
| `npm run typecheck` | Check TypeScript types |
| `npm run preview` | Preview the production build |

## Project notes
- Only fictional data is used; no real personal data or credentials are stored.
- Secrets (`.env`) and generated files (`node_modules`, `dist`) are excluded via `.gitignore`.
