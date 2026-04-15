'use client'

import { useMemo } from 'react'
import { useRouter } from 'next/navigation'
import PageHeader from '@/components/layout/PageHeader'
import TaskFilters from '@/components/ui/TaskFilters'
import TaskCard from '@/components/ui/TaskCard'
import { useTaskStore } from '@/store/taskStore'
import { useTasks } from '@/lib/hooks'
import { statusConfig } from '@/lib/utils'
import { getUserById } from '@/lib/data'
import type { TaskStatus } from '@/types'

const COLUMNS: TaskStatus[] = ['backlog', 'todo', 'in-progress', 'in-review', 'done']

export default function BoardPage() {
  const router = useRouter()
  const { filters, selectedTaskIds, clearSelection } = useTaskStore()
  const { data, loading, error } = useTasks(filters)

  const columns = useMemo(() => {
    const tasksByStatus: Record<TaskStatus, typeof data['data']> = {
      backlog: [], todo: [], 'in-progress': [], 'in-review': [], done: [], cancelled: [],
    }
    if (data) {
      data.data.forEach((t) => {
        tasksByStatus[t.status].push(t)
      })
    }
    return tasksByStatus
  }, [data])

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Board"
        subtitle={data ? `${data.total} tasks` : undefined}
        actions={
          selectedTaskIds.size > 0 ? (
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">{selectedTaskIds.size} selected</span>
              <button onClick={clearSelection} className="btn-ghost text-xs">Clear</button>
            </div>
          ) : undefined
        }
      />
      <TaskFilters />

      {error && (
        <div className="mx-8 mt-4 p-3 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">{error}</div>
      )}

      <div className="flex-1 overflow-x-auto">
        <div className="flex gap-4 px-8 py-6 h-full min-w-max">
          {COLUMNS.map((status) => {
            const col = columns[status]
            const config = statusConfig[status]
            return (
              <div key={status} className="w-72 shrink-0 flex flex-col gap-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">{config.label}</span>
                  <span className="text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-full">{col.length}</span>
                </div>
                <div className="flex flex-col gap-2 min-h-[120px]">
                  {loading
                    ? Array.from({ length: 2 }).map((_, i) => (
                        <div key={i} className="card p-3 h-24 animate-pulse bg-gray-100" />
                      ))
                    : col.map((task) => (
                        <TaskCard
                          key={task.id}
                          task={task}
                          user={task.assigneeId ? getUserById(task.assigneeId) : undefined}
                          onClick={(id) => router.push(`/tasks/${id}`)}
                        />
                      ))
                  }
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
