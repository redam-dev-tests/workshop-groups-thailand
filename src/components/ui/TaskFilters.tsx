'use client'

import { useState } from 'react'
import { useTaskStore } from '@/store/taskStore'
import { useDebounce } from '@/lib/hooks'
import { cn } from '@/lib/utils'
import type { Priority, TaskStatus } from '@/types'

const STATUSES: TaskStatus[] = ['backlog', 'todo', 'in-progress', 'in-review', 'done', 'cancelled']
const PRIORITIES: Priority[] = ['critical', 'high', 'medium', 'low']

export default function TaskFilters() {
  const { filters, setFilters, resetFilters } = useTaskStore()
  const [queryInput, setQueryInput] = useState(filters.query ?? '')
  const debouncedQuery = useDebounce(queryInput, 300)

  const hasActive = !!(filters.status?.length || filters.priority?.length || filters.query || filters.assigneeId)

  const toggleStatus = (s: TaskStatus) => {
    const current = filters.status ?? []
    const next = current.includes(s) ? current.filter((x) => x !== s) : [...current, s]
    setFilters({ status: next.length ? next : undefined })
  }

  const togglePriority = (p: Priority) => {
    const current = filters.priority ?? []
    const next = current.includes(p) ? current.filter((x) => x !== p) : [...current, p]
    setFilters({ priority: next.length ? next : undefined })
  }

  return (
    <div className="flex flex-wrap items-center gap-3 px-8 py-3 border-b border-gray-200 bg-white">
      <input
        type="search"
        placeholder="Search tasks…"
        value={queryInput}
        onChange={(e) => {
          setQueryInput(e.target.value)
          setFilters({ query: debouncedQuery || undefined })
        }}
        className="input w-56"
      />

      <div className="flex items-center gap-1">
        {STATUSES.map((s) => (
          <button
            key={s}
            onClick={() => toggleStatus(s)}
            className={cn(
              'px-2.5 py-1 rounded-full text-xs font-medium border transition-colors',
              filters.status?.includes(s)
                ? 'bg-brand-600 text-white border-brand-600'
                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
            )}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-1">
        {PRIORITIES.map((p) => (
          <button
            key={p}
            onClick={() => togglePriority(p)}
            className={cn(
              'px-2.5 py-1 rounded-full text-xs font-medium border transition-colors',
              filters.priority?.includes(p)
                ? 'bg-brand-600 text-white border-brand-600'
                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
            )}
          >
            {p}
          </button>
        ))}
      </div>

      {hasActive && (
        <button
          onClick={() => { resetFilters(); setQueryInput('') }}
          className="btn-ghost text-xs"
        >
          Clear filters
        </button>
      )}
    </div>
  )
}
