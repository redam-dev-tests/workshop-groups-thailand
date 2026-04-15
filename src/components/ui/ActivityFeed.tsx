import { formatRelativeDate } from '@/lib/utils'
import Avatar from '@/components/ui/Avatar'
import { getRecentActivity, getUserById, getTaskById } from '@/lib/data'
import type { ActivityType } from '@/types'

const actionLabel: Record<ActivityType, string> = {
  task_created: 'created task',
  task_updated: 'updated task',
  task_assigned: 'assigned task',
  comment_added: 'commented on',
  status_changed: 'changed status of',
  project_created: 'created project',
}

export default function ActivityFeed({ limit = 8 }: { limit?: number }) {
  const events = getRecentActivity(limit)

  return (
    <div className="divide-y divide-gray-100">
      {events.map((event) => {
        const actor = getUserById(event.actorId)
        const task = event.entityType === 'task' ? getTaskById(event.entityId) : null

        if (!actor) return null

        return (
          <div key={event.id} className="flex items-start gap-3 py-3 px-4">
            <Avatar user={actor} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="text-sm text-gray-700">
                <span className="font-medium">{actor.name}</span>
                {' '}
                <span className="text-gray-500">{actionLabel[event.type]}</span>
                {' '}
                {task && <span className="font-medium text-brand-600">{task.key}</span>}
              </p>
              {event.type === 'status_changed' && (
                <p className="text-xs text-gray-400 mt-0.5">
                  {event.meta['from']} → {event.meta['to']}
                </p>
              )}
              <p className="text-xs text-gray-400 mt-0.5">{formatRelativeDate(event.createdAt)}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
