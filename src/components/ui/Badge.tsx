import { cn, priorityConfig, statusConfig } from '@/lib/utils'
import type { Priority, TaskStatus } from '@/types'

export function PriorityBadge({ priority }: { priority: Priority }) {
  const { label, className } = priorityConfig[priority]
  return <span className={cn('badge', className)}>{label}</span>
}

export function StatusBadge({ status }: { status: TaskStatus }) {
  const { label, className } = statusConfig[status]
  return <span className={cn('badge border-transparent', className)}>{label}</span>
}

export function TagBadge({ tag }: { tag: string }) {
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-gray-100 text-gray-600 border border-gray-200">
      {tag}
    </span>
  )
}
