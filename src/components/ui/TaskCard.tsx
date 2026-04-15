'use client'

import { cn, isOverdue, formatRelativeDate } from '@/lib/utils'
import { PriorityBadge, StatusBadge, TagBadge } from '@/components/ui/Badge'
import Avatar from '@/components/ui/Avatar'
import { useTaskStore } from '@/store/taskStore'

export default function TaskCard({ task, user, onClick }) {
  const { selectedTaskIds, toggleTaskSelection } = useTaskStore()
  const selected = selectedTaskIds.has(task.id)
  const overdue = isOverdue(task.dueDate, task.status)

  return (
    <div
      className={cn(
        'card p-3 cursor-pointer hover:shadow-sm transition-all group animate-fade-in',
        selected && 'ring-2 ring-brand-500',
        overdue && 'border-l-2 border-l-red-400'
      )}
      onClick={() => onClick(task.id)}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-start gap-2 min-w-0">
          <input
            type="checkbox"
            checked={selected}
            onChange={(e) => { e.stopPropagation(); toggleTaskSelection(task.id) }}
            className="mt-0.5 shrink-0 accent-brand-600"
          />
          <div className="min-w-0">
            <p className="text-xs font-mono text-gray-400 mb-0.5">{task.key}</p>
            <p className="text-sm font-medium text-gray-900 leading-snug line-clamp-2">{task.title}</p>
          </div>
        </div>
        <PriorityBadge priority={task.priority} />
      </div>

      {task.description && (
        <p className="text-xs text-gray-500 line-clamp-2 mb-2 ml-6">{task.description}</p>
      )}

      <div className="flex items-center justify-between gap-2 ml-6">
        <StatusBadge status={task.status} />
        <div className="flex items-center gap-2 text-xs text-gray-400">
          {task.storyPoints && (
            <span className="bg-gray-100 px-1.5 py-0.5 rounded font-mono">{task.storyPoints}p</span>
          )}
          {task.dueDate && (
            <span className={cn(overdue && 'text-red-500 font-medium')}>
              {overdue ? 'Overdue' : task.dueDate}
            </span>
          )}
          {user && <Avatar user={user} size="sm" />}
        </div>
      </div>

      {task.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2 ml-6">
          {task.tags.slice(0, 3).map((tag) => <TagBadge key={tag} tag={tag} />)}
          {task.tags.length > 3 && (
            <span className="text-xs text-gray-400">+{task.tags.length - 3}</span>
          )}
        </div>
      )}
    </div>
  )
}
