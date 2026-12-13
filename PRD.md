# Product Requirements: Datheon Full Stack Web Development Internship

## Goal
Build Tasks 2, 3 and 4 as three clean, working React apps in one public repository:
`Datheon_Full_Stack_Web_Development_Internship`.

## Documents
| File | Purpose |
|---|---|
| `PRD.md` | Overall product, standards and definition of done |
| `AGENTS.md` | How the coding agent must work |
| `TASK2_TASK_MANAGER.md` | Task manager specification |
| `TASK3_WEATHER_APP.md` | Weather app specification |
| `TASK4_ECOMMERCE.md` | Store specification |
| `README.md` | Public project overview |

## Repository structure
```
/
├── PRD.md, AGENTS.md, CLAUDE.md, TASK*.md, README.md, .gitignore
├── task2-task-manager/
├── task3-weather-app/
└── task4-ecommerce-store/
```
Each task folder is an independent Vite app with its own `package.json`, `README.md` and tests.

## Structure inside each app
```
src/
├── components/   # presentational UI
├── hooks/        # state and side effects
├── services/     # API and localStorage access
├── utils/        # pure functions
├── styles/       # tokens.css, global.css
├── App.jsx
└── main.jsx
tests/
```

## Tech stack
- React with Vite, JavaScript (ES modules)
- Plain CSS with CSS Modules; no UI kit
- Vitest and React Testing Library
- ESLint and Prettier
- No backend and no database

## Design system (all three apps)
- Light mode only
- Background `#F7F8FA`, surface `#FFFFFF`, text `#111827`, muted `#6B7280`, border `#E5E7EB`
- One accent per app: Task manager `#4F46E5`, Weather `#0284C7`, Store `#111827`
- System font stack; sizes 14, 16, 20, 28, 40px
- Spacing on an 8px scale; radius 12px; soft shadows only
- Mobile first: check at 360px, 768px and 1280px
- Every data view has loading, empty, error and success states
- Keyboard usable, visible focus, labelled inputs, readable contrast
- Motion 150–250ms; respect `prefers-reduced-motion`

## Grading rubric (from Datheon's training policy)
| Pillar | Weight | How we meet it |
|---|---|---|
| Functional correctness and tests | 35% | Every requirement built and tested |
| Architecture and modularity | 25% | Structure above, small focused files |
| Code hygiene | 20% | Lint, format, clear names |
| Validation and error handling | 20% | Edge cases listed in each task file |

## Order of work
Task 2, then Task 3, then Task 4.

## Definition of done (per app)
- [ ] All required features in its task file work
- [ ] `npm run lint`, `npm test` and `npm run build` pass
- [ ] No console errors
- [ ] Works at 360px width
- [ ] README has setup steps, features and screenshots
- [ ] Deployed with a live demo link

## Out of scope
Login, real payments, server code, dark mode.
