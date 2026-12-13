# Agent Instructions

## Read first
`PRD.md`, then `TASK2_TASK_MANAGER.md`, `TASK3_WEATHER_APP.md`, `TASK4_ECOMMERCE.md`, `README.md`.

## Workflow
1. Summarise the plan and list any questions. Wait for approval before writing code.
2. Create the three folders and shared config.
3. Build one task at a time, in order: 2, 3, 4.
4. For each task: scaffold, logic with tests, UI, error states, responsive pass, README.
5. After each task, run lint, tests and build, report the real results, and wait for approval.

## Code rules
- Function components and hooks only
- One component per file; aim for under 150 lines
- Business logic in `utils/` or `hooks/`, not in JSX
- All `fetch` calls in `services/`; all `localStorage` access behind a safe wrapper
- Handle failed requests, bad input and corrupted stored data
- Colours and spacing come from `styles/tokens.css`
- Comment the reason for code, not what it obviously does
- Add a dependency only if needed, and say why

## Git rules
- Small commits with clear messages: `feat(task2): add due date filter`
- Commit as work happens; never backdate or fake history
- Never commit `.env` or API keys; provide `.env.example`

## Honesty rules
- Never claim a test or build passed without running it
- State anything unfinished

## Teach the owner
After each task, explain the folder layout, data flow and main decisions in plain English,
so the owner can explain the code in an interview or review.
