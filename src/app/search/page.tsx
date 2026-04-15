'use client'

import { useRouter } from 'next/navigation'
import PageHeader from '@/components/layout/PageHeader'
import TaskCard from '@/components/ui/TaskCard'
import TaskFilters from '@/components/ui/TaskFilters'
import { useTaskStore } from '@/store/taskStore'
import { useTasks } from '@/lib/hooks'
import { getUserById } from '@/lib/data'

export default function SearchPage() {
  const router = useRouter()
  const { filters } = useTaskStore()
  const { data, loading, error } = useTasks(filters)

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Search"
        subtitle={data ? `${data.total} results` : 'Search across all tasks'}
      />
      <TaskFilters />

      <div className="px-8 py-6">
        {error && (
          <div className="p-3 mb-4 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">{error}</div>
        )}

        {loading && (
          <div className="grid grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="card p-3 h-32 animate-pulse bg-gray-100" />
            ))}
          </div>
        )}

        {!loading && data?.data.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg font-medium mb-1">No tasks found</p>
            <p className="text-sm">Try adjusting your filters.</p>
          </div>
        )}

        {!loading && data && data.data.length > 0 && (
          <div className="grid grid-cols-3 gap-4">
            {data.data.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                user={task.assigneeId ? getUserById(task.assigneeId) : undefined}
                onClick={(id) => router.push(`/tasks/${id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
