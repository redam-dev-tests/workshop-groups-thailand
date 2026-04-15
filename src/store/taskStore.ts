import { create } from 'zustand'
import type { Task, TaskFilters, TaskStatus } from '@/types'

interface BoardColumn {
  status: TaskStatus
  taskIds: string[]
}

interface TaskStore {
  // filters
  filters: TaskFilters
  setFilters: (f: Partial<TaskFilters>) => void
  resetFilters: () => void

  // board drag state
  draggingTaskId: string | null
  setDraggingTask: (id: string | null) => void

  // optimistic updates
  optimisticUpdates: Record<string, Partial<Task>>
  applyOptimisticUpdate: (taskId: string, patch: Partial<Task>) => void
  clearOptimisticUpdate: (taskId: string) => void

  // selected tasks (for bulk actions)
  selectedTaskIds: Set<string>
  toggleTaskSelection: (id: string) => void
  clearSelection: () => void
}

const defaultFilters: TaskFilters = {}

export const useTaskStore = create<TaskStore>((set) => ({
  filters: defaultFilters,
  setFilters: (f) => set((s) => ({ filters: { ...s.filters, ...f } })),
  resetFilters: () => set({ filters: defaultFilters }),

  draggingTaskId: null,
  setDraggingTask: (id) => set({ draggingTaskId: id }),

  optimisticUpdates: {},
  applyOptimisticUpdate: (taskId, patch) =>
    set((s) => ({ optimisticUpdates: { ...s.optimisticUpdates, [taskId]: { ...s.optimisticUpdates[taskId], ...patch } } })),
  clearOptimisticUpdate: (taskId) =>
    set((s) => {
      const next = { ...s.optimisticUpdates }
      delete next[taskId]
      return { optimisticUpdates: next }
    }),

  selectedTaskIds: new Set(),
  toggleTaskSelection: (id) =>
    set((s) => {
      const next = new Set(s.selectedTaskIds)
      next.has(id) ? next.delete(id) : next.add(id)
      return { selectedTaskIds: next }
    }),
  clearSelection: () => set({ selectedTaskIds: new Set() }),
}))
