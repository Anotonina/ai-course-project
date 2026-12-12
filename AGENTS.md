# AI Course Project - Task Board

## Purpose
Educational starter project for Redev AI agents module. An adaptive React task board with three columns: "To Do", "In Progress", and "Done". Data stored locally in browser, works without a server.


Before completing a task, run npm run check and npm run build.

## Architecture & Layers

**Layer boundaries:**
- **Domain** (`features/tasks/model/`): Pure TypeScript types and interfaces (Task, TaskStatus, TaskPriority, CreateTaskInput, UpdateTaskInput). No React, no browser APIs.
- **Repository** (`services/taskRepository.ts`): Abstraction layer for task persistence. Defines `TaskRepository` interface with `load()`, `create()`, `update()`, `remove()`, `reset()`.
- **Implementation** (`services/localStorageTaskRepository.ts`): Concrete implementation using `window.localStorage`.
- **UI** (`features/tasks/components/`, `components/`): React components consuming repository and domain types.

**Rules for edits:**
- Add new domain types in `features/tasks/model/`. Update `task.ts` and export types.
- Add new repository methods in `TaskRepository` interface, then implement in `localStorageTaskRepository.ts`.
- Keep domain layer pure (no React, no side effects).
- For displaying tasks and calculating derived metrics, use the task list already loaded in TaskBoard and pass it to components via props. Do not read localStorage directly in UI components. Use TaskRepository to load and modify tasks.
- Use CSS Modules (`*.module.css`) for scoped styling.
- Feature components go in `features/tasks/components/`; legacy components remain in `components/`.

## Coding Conventions

- **Language:** Russian (UI and comments in README, UI text in components).
- **Imports:** Absolute paths from `src/` (e.g., `import { Task } from '../features/tasks/model/task'`).
- **TypeScript:** Strict mode (`tsconfig.json`). Prefer `interface` for public APIs, `type` for unions/aliases.
- **React:** Functional components with hooks. Use `createRoot` in `main.tsx`.
- **Styling:** CSS Modules for component-scoped styles. No global CSS pollution.
- **Naming:** PascalCase for components, camelCase for functions/variables, kebab-case for CSS classes.

## Logging & Debugging

- No console logging in production code (remove before building).
- For debugging, use browser DevTools → Application → Local Storage (key: redev-task-board:v1).
- Test reset: Use "Reset Data" button in UI to restore seed tasks.

## Platform Compatibility

- **Browser:** Modern browsers with `localStorage` support (ES6+).
- **Node:** Uses `jsdom` for tests; no Node-specific APIs in code.
- **Dependencies:** React 19, TypeScript 6, Vite 8, Vitest 5.
- **Node.js version:** 22+ (from README).

## Known Gotchas

- **No search:** Search feature intentionally omitted for educational purposes. Do not add it unless explicitly asked.
- **localStorage persistence:** Tasks persist in browser storage. Clearing browser data removes tasks.
- **Test setup:** Tests use `jsdom` environment; ensure `src/test/setup.ts` is configured (already set up).
- **TypeScript references:** `tsconfig.json` uses project references (`tsconfig.app.json`, `tsconfig.node.json`). Run `tsc -b` for type checking.
- **CSS Modules:** Must import CSS files in components: `import styles from './Component.module.css'`.
