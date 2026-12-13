# Task 2: Task Manager and Productivity Tracker

Folder: `task2-task-manager/`

## Required features
- Create, read, update and delete tasks
- Categories: Work, Personal, Study
- Due dates
- Mark complete
- Filter: All, Active, Completed
- Data saved in `localStorage` and kept after reload
- No server dependencies

## Extra features (after required ones pass)
- **Today focus:** shows overdue and due-today tasks first
- Progress bar for today's tasks
- Search by title
- Undo after delete (5 seconds)
- Reorder by drag and drop, with up/down buttons for keyboard users

## Data model
`{ id, title, category, dueDate, completed, createdAt, order }`

## UI and UX
Style reference: Todoist (layout ideas only, original design).
- Single centred column, max 720px
- Header with date and progress
- Quick-add bar: title, category, date, Add button; Enter submits
- Filter tabs and search below it
- Task row: checkbox, title, category chip, due date, edit, delete
- Overdue dates in red with the word "Overdue"
- Inline editing: Enter saves, Escape cancels
- Gentle completion animation
- Empty states written for each filter

## Components
`TaskForm`, `TaskList`, `TaskItem`, `FilterTabs`, `SearchBar`, `ProgressBar`, `UndoToast`

## Edge cases
Blank or very long title, past due date, corrupted stored data, storage full or blocked,
local date handling (no UTC off-by-one).

## Tests
Add, edit, delete, undo, filter, search, sorting by due date, save and reload, corrupted data.

## Done when
Every item above works and the definition of done in `PRD.md` is met.
