# AGENTS.md
## Project
Smart Campus room availability checker. One room (Room 305), fictional
bookings, fixed current time (NOW = 540, i.e. 09:00). The app only decides
whether a requested time slot is available.
## Structure
- src/availability.ts       booking rules, function evaluateAvailability
- src/App.tsx               UI (desktop and mobile)
- src/availability.test.ts  regression tests
- src/campusConfig.ts       shared room name, current time and bookings
                            (already created)
## Acceptance criteria (must be preserved)
- AC1: reject start >= end and requests in the past.
- AC2: reject durations longer than 120 minutes.
- AC3: reject a blocked room.
- AC4: reject overlaps; allow bookings that only touch at endpoints.
- AC5: do not mutate booking data.
- AC6: keep clear desktop and mobile feedback.
## Constraints
No backend, login, database or booking creation. Do not change the UI
layout or the fixture values. No external deployments, hosting, or
third-party service integrations.
## Engineering rules
- Prefer pure functions and minimal changes.
- Use at most 2 justified patterns; choose none if not needed.
- Do not mutate booking fixtures.
- Do not weaken or delete existing test assertions.
- Do not edit files outside the requested scope.
- Do not hardcode, commit, or expose secrets or API keys. Never place
  credentials in source files.
## Commands
- Run tests: npm test
- Start preview: npm run dev
## Verification
Run existing tests and add focused regression tests. All tests must
pass before proposing acceptance.
Report changed files, rationale and test evidence.
