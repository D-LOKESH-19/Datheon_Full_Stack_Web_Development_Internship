# Task Manager and Productivity Tracker

A React task manager that stores everything in the browser. No server or account.

## Features

- Add, edit, delete and complete tasks
- Categories (Work, Personal, Study) and optional due dates
- Filter by All, Active or Completed, and search by title
- Today focus sorting, with overdue tasks first and marked in red
- Progress bar for tasks due today
- Undo a delete for 5 seconds
- Manual reordering by drag and drop, or with up and down buttons
- Tasks are saved in `localStorage`; damaged data is backed up, not silently lost

## Screenshots

| Desktop                                  | Mobile (360px)                         |
| ---------------------------------------- | -------------------------------------- |
| ![Desktop view](screenshots/desktop.png) | ![Mobile view](screenshots/mobile.png) |

## Setup

Needs Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

| Command           | What it does                  |
| ----------------- | ----------------------------- |
| `npm test`        | Run the tests once            |
| `npm run lint`    | ESLint and Prettier check     |
| `npm run build`   | Production build into `dist/` |
| `npm run preview` | Serve the production build    |

## Structure

```
src/
  components/  what you see
  hooks/       state and side effects
  services/    localStorage access
  utils/       pure functions (dates, sorting, validation)
  styles/      design tokens and global CSS
```

## Known limitations

- Data stays in one browser; it does not sync between devices.
- Two open tabs do not update each other, and the last change wins.
- Drag and drop needs a mouse. On touch screens use the up and down buttons.

## Live demo

Not deployed yet.
