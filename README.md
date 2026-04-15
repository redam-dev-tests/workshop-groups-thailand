# TaskFlow

A production-grade Next.js 14 project management app. Built as a shared codebase for a Claude developer workshop.

## Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS |
| State | Zustand |
| Validation | Zod |
| Testing | Vitest + Testing Library |
| Utilities | date-fns, clsx, tailwind-merge |

## Setup

```bash
npm install
npm run dev        # → http://localhost:3000
npm test           # run all tests
npm run typecheck  # TypeScript check
```

## Structure

```
src/
  app/                        # Next.js App Router pages + API routes
    api/tasks/                # GET /api/tasks — paginated, filtered
    api/tasks/[id]/           # GET /api/tasks/[id] — with relations
    api/projects/             # GET /api/projects — with stats
    api/activity/             # GET /api/activity
    api/search/               # GET /api/search — intentional bug inside
    board/                    # Kanban board (client)
    projects/[id]/            # Project detail
    tasks/[id]/               # Task detail with subtasks + comments
    search/                   # Search with live filters
    settings/                 # Team/user settings
  components/
    layout/                   # Sidebar, PageHeader
    ui/                       # TaskCard, Badge, Avatar, ProjectCard,
                              #   ActivityFeed, StatsCard, TaskFilters
  lib/
    data.ts                   # In-memory store + all query utilities
    utils.ts                  # cn(), formatters, config maps
    validators.ts             # Zod schemas for all API inputs
    hooks/index.ts            # useTasks, useDebounce, useLocalStorage
  store/
    taskStore.ts              # Zustand — filters, selection, optimistic updates
  types/index.ts              # All TypeScript types
__tests__/
  unit/                       # data.ts, validators.ts
  integration/                # API route handlers
  components/                 # UI component rendering
```

## Workshop

See **WORKSHOP.md** for team tasks, rounds, and presentation guide.
