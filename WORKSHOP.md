# TaskFlow — Workshop

**13 developers · 6 teams · 90 minutes**

---

## Schedule

| Time | What |
|---|---|
| 0:00 – 0:25 | Intro + demo — all teams together |
| 0:25 – 0:40 | Round 1 — Build |
| 0:40 – 0:55 | Round 2 — Debug / extend |
| 0:55 – 1:15 | Round 3 — Review / test / docs |
| 1:15 – 1:30 | Presentations — all teams together |

---

## Setup (do this during the intro)

**QA · UI · Next.js · Node.js** — clone and run the shared repo:
```bash
git clone <repo-url> && cd taskflow
npm install
npm run dev        # → http://localhost:3000
npm test           # note which tests pass and which fail
npm run typecheck  # note the errors — some are intentional
```

**Laravel (Bharat, Tejas, Prahlad)** — scaffold a fresh project:
```bash
composer create-project laravel/laravel taskflow-api
cd taskflow-api && php artisan serve
```

**Flutter (Manish, Rajat)** — scaffold a fresh project:
```bash
flutter create taskflow_mobile
cd taskflow_mobile && flutter run
```

---

## Codebase map (Next.js repo)

```
src/
  app/
    api/tasks/route.ts          GET /api/tasks — paginated, Zod-validated
    api/tasks/[id]/route.ts     GET /api/tasks/[id] — has a bug
    api/projects/route.ts       GET /api/projects — with computed stats
    api/activity/route.ts       GET /api/activity
    api/search/route.ts         GET /api/search — has a bug
    board/page.tsx              Kanban board (client component)
    projects/[id]/page.tsx      Project detail
    tasks/[id]/page.tsx         Task detail with subtasks + comments
    search/page.tsx             Search with live filters
  components/
    layout/Sidebar.tsx
    layout/PageHeader.tsx
    ui/TaskCard.tsx             Missing prop types
    ui/TaskFilters.tsx          Missing prop types
    ui/Badge.tsx
    ui/Avatar.tsx
    ui/ProjectCard.tsx
    ui/ActivityFeed.tsx
    ui/StatsCard.tsx
  lib/
    data.ts                     In-memory store + all query utilities
    utils.ts                    cn(), formatters, config maps
    validators.ts               Zod schemas for all API inputs
    hooks/index.ts              useTasks, useDebounce, useLocalStorage
  store/
    taskStore.ts                Zustand — filters, selection, optimistic updates
  types/index.ts                All TypeScript types
__tests__/
  unit/data.test.ts             Partial — .todo stubs to complete
  unit/validators.test.ts       Partial — .todo stubs to complete
  integration/api.test.ts       Two tests intentionally fail — find the bugs
  components/Badge.test.tsx     Partial
```

Read the code before prompting Claude. Know what you're working with.

---

## Teams

---

### QA — Dakshesh, Hazara
*Works across the Next.js repo. Stack: TypeScript, Vitest, Testing Library.*

**Round 1**
The test suite is incomplete. Run `npm run test:coverage` and audit what is untested.
Write a short coverage plan (markdown), then implement the highest-risk missing tests first.
Focus on `queryTasks` edge cases and API route error handling.

**Round 2**
`npm test` has two failing tests. They expose real bugs in the codebase.
Find the bugs, fix the underlying code — not the tests.
Use Claude to reason about root cause before accepting any fix.

**Round 3**
Complete every `.todo` stub across all test files.
Each must have meaningful assertions. No `expect(true).toBe(true)`.

---

### UI / Frontend — Nirav, Navnit
*Works on the Next.js repo. Stack: React, TypeScript, Tailwind, Zustand.*

**Round 1**
The board page (`/board`) renders columns but has no drag-and-drop.
Implement card reordering across columns using the native HTML5 Drag and Drop API — no library.
Status must update optimistically via `applyOptimisticUpdate` in the Zustand store.
Handle drag-over highlight states on columns.

**Round 2**
`TaskCard.tsx` and `TaskFilters.tsx` are missing TypeScript prop interfaces and have accessibility gaps.
Do a full review: prop types, ARIA attributes, keyboard navigation, React best practices.
Apply all findings. The components should pass a strict a11y audit.

**Round 3**
The dashboard stats section shows four flat number cards.
Replace it with a stacked status bar per project — proportional task distribution across all statuses.
Tailwind only, no chart library. Must be a reusable component that accepts `ProjectWithStats[]`.
Wire it into `/app/page.tsx`.

---

### Next.js — Rahul, Nitesh
*Works on the Next.js repo. Stack: Next.js 14, TypeScript, Zod.*

**Round 1**
`/api/tasks` supports GET only. Add `PATCH /api/tasks/[id]` for partial task updates.
Validate the request body with the existing `updateTaskSchema` from `validators.ts`.
Return the patched task. Return structured errors that match the existing API error shape.

**Round 2**
The search page (`/search`) has live filters but the URL never changes.
Implement bidirectional sync between Zustand filter state and URL search params using `useSearchParams` and `useRouter`.
Filters set via the UI must update the URL. Loading a URL with params must restore filter state.
Results must be deep-linkable and shareable.

**Round 3**
Write a complete integration test suite for the `PATCH /api/tasks/[id]` route from round 1.
Cover: valid partial update, invalid body, unknown task ID, empty body, type coercion edge cases.
Tests must run with `npm test` — no mocking required given the in-memory data layer.

---

### Node.js — Gurwinder, Charul
*Works on the Next.js repo. Stack: TypeScript, Next.js API routes.*

**Round 1**
Add full JSDoc to every exported function in `src/lib/data.ts`.
Then extend `queryTasks` to support sorting: by `priority`, `dueDate`, and `updatedAt`, each with `asc`/`desc` direction.
Update the Zod schema in `validators.ts` accordingly and wire the new params through `/api/tasks`.

**Round 2**
The activity feed only reads static data. Build `POST /api/activity` to append new events.
Then wire it so that status changes (via the PATCH route Rahul/Nitesh built) automatically write an activity event.
If the PATCH route isn't ready yet, stub the integration and document the contract.

**Round 3**
`src/lib/hooks/index.ts` — the `useTasks` hook has a race condition and a stale closure risk.
Identify both without running the code first. Fix them. Write tests that would have caught them.

---

### Laravel — Bharat, Tejas, Prahlad
*New Laravel 11 repo. Split the work from the start — don't work sequentially.*

**Round 1 — Scaffold**
Recreate the TaskFlow data model as Eloquent models with migrations:
`User`, `Team`, `Project`, `Task` (with `parent_task_id` self-reference), `Comment`, `ActivityEvent`.
All relationships: `Task belongsTo Project`, `Task hasMany Task (subtasks)`, `Task hasMany Comment`, etc.
Seeders with the same data that exists in the Next.js `src/lib/data.ts`.
Split: one person on models + relationships, one on migrations, one on seeders.

**Round 2 — API**
Build REST API routes mirroring the Next.js API surface:
- `GET /api/tasks` — filtering by `project_id`, `assignee_id`, `status[]`, `priority[]`, `q`. Pagination.
- `GET /api/tasks/{id}` — eager-load assignee, reporter, project, subtasks, comments.
- `GET /api/projects` — include computed stats: task counts by status, completion percent, overdue count.
Use Form Requests for validation. Use API Resources for response shaping.

**Round 3 — Tests**
PHPUnit feature tests for all three routes.
Cover: filtering, pagination, not-found (expect 404 not 200/null), validation errors, eager-loaded relations present.
Use Laravel's HTTP test helpers and `RefreshDatabase`.

---

### Flutter — Manish, Rajat
*New Flutter repo. Target: iOS/Android mobile. Material 3.*

**Round 1 — Scaffold**
Recreate the type system as Dart models with `fromJson`/`toJson`:
`Task`, `Project`, `User`, `Comment`, `ActivityEvent` — match the TypeScript types in `src/types/index.ts`.
Implement three screens: Dashboard (stats cards), Task List, Task Detail (with subtasks + comments).
Bottom navigation between Dashboard and Task List. `Navigator.push` for detail.
Use the same mock data that exists in `src/lib/data.ts`. No backend calls.

**Round 2 — Feature**
Add a Search + Filter screen.
Real-time title filtering as the user types. Priority chip filters. Status chip filters.
Client-side on mock data. The filter logic must mirror `queryTasks` from the Next.js repo — same combination behaviour.
Add it to the bottom navigation.

**Round 3 — Quality**
Widget tests for `TaskCard` and the priority/status badge widgets.
Cover: correct badge colour per priority, correct label per status, tap callback fires.
Then use Claude to do a code review of your widget layer:
const constructors, unnecessary rebuilds, missing `Semantics` widgets, widget key usage.
Apply the findings.

---

## Presentation (2 min per team)

Order: QA → UI → Next.js → Node.js → Laravel → Flutter.

Each team answers:
1. One thing Claude produced that you would actually ship
2. One thing Claude got wrong that required real debugging to fix
3. Your single best prompt — paste it in the shared doc
