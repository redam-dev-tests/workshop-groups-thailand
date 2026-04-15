import { notFound } from 'next/navigation'
import Link from 'next/link'
import PageHeader from '@/components/layout/PageHeader'
import { PriorityBadge, StatusBadge, TagBadge } from '@/components/ui/Badge'
import Avatar from '@/components/ui/Avatar'
import { getTaskById, getUserById, getProjectById, getSubtasks, comments } from '@/lib/data'
import { formatRelativeDate, isOverdue } from '@/lib/utils'

export default function TaskDetailPage({ params }: { params: { id: string } }) {
  const task = getTaskById(params.id)
  if (!task) notFound()

  const assignee = task.assigneeId ? getUserById(task.assigneeId) : null
  const reporter = getUserById(task.reporterId)!
  const project = getProjectById(task.projectId)!
  const subtasks = getSubtasks(task.id)
  const taskComments = comments.filter((c) => c.taskId === task.id)
  const parent = task.parentTaskId ? getTaskById(task.parentTaskId) : null
  const overdue = isOverdue(task.dueDate, task.status)

  return (
    <div>
      <PageHeader
        title={task.title}
        subtitle={`${task.key} · ${project.name}`}
        actions={
          <div className="flex items-center gap-2">
            <PriorityBadge priority={task.priority} />
            <StatusBadge status={task.status} />
          </div>
        }
      />

      <div className="px-8 py-6 grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          {parent && (
            <div className="text-sm text-gray-500">
              Parent: <Link href={`/tasks/${parent.id}`} className="text-brand-600 hover:underline">{parent.key} {parent.title}</Link>
            </div>
          )}

          <div className="card p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-2">Description</h2>
            <p className="text-sm text-gray-600 whitespace-pre-wrap leading-relaxed">{task.description}</p>
          </div>

          {subtasks.length > 0 && (
            <div className="card">
              <div className="px-5 py-3 border-b border-gray-100">
                <h2 className="text-sm font-semibold text-gray-700">Subtasks ({subtasks.length})</h2>
              </div>
              <div className="divide-y divide-gray-100">
                {subtasks.map((sub) => (
                  <Link key={sub.id} href={`/tasks/${sub.id}`} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50">
                    <span className="text-xs font-mono text-gray-400 w-16 shrink-0">{sub.key}</span>
                    <p className="text-sm text-gray-700 flex-1 truncate">{sub.title}</p>
                    <div className="flex items-center gap-2">
                      <PriorityBadge priority={sub.priority} />
                      <StatusBadge status={sub.status} />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="card">
            <div className="px-5 py-3 border-b border-gray-100">
              <h2 className="text-sm font-semibold text-gray-700">Comments ({taskComments.length})</h2>
            </div>
            {taskComments.length === 0 ? (
              <p className="text-sm text-gray-400 px-5 py-4">No comments yet.</p>
            ) : (
              <div className="divide-y divide-gray-100">
                {taskComments.map((c) => {
                  const author = getUserById(c.authorId)!
                  return (
                    <div key={c.id} className="flex gap-3 px-5 py-4">
                      <Avatar user={author} size="sm" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium text-gray-900">{author.name}</span>
                          <span className="text-xs text-gray-400">{formatRelativeDate(c.createdAt)}</span>
                          {c.edited && <span className="text-xs text-gray-400">(edited)</span>}
                        </div>
                        <p className="text-sm text-gray-600">{c.body}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-4 space-y-4 text-sm">
            <div>
              <p className="text-xs text-gray-400 mb-1">Assignee</p>
              {assignee ? (
                <div className="flex items-center gap-2">
                  <Avatar user={assignee} size="sm" />
                  <span className="text-gray-700">{assignee.name}</span>
                </div>
              ) : (
                <span className="text-gray-400">Unassigned</span>
              )}
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Reporter</p>
              <div className="flex items-center gap-2">
                <Avatar user={reporter} size="sm" />
                <span className="text-gray-700">{reporter.name}</span>
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Project</p>
              <Link href={`/projects/${project.id}`} className="text-brand-600 hover:underline">{project.name}</Link>
            </div>
            {task.storyPoints && (
              <div>
                <p className="text-xs text-gray-400 mb-1">Story points</p>
                <span className="font-mono font-semibold text-gray-700">{task.storyPoints}</span>
              </div>
            )}
            {task.dueDate && (
              <div>
                <p className="text-xs text-gray-400 mb-1">Due date</p>
                <span className={overdue ? 'text-red-600 font-medium' : 'text-gray-700'}>{task.dueDate}</span>
              </div>
            )}
            <div>
              <p className="text-xs text-gray-400 mb-1">Created</p>
              <span className="text-gray-500">{formatRelativeDate(task.createdAt)}</span>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Updated</p>
              <span className="text-gray-500">{formatRelativeDate(task.updatedAt)}</span>
            </div>
          </div>

          {task.tags.length > 0 && (
            <div className="card p-4">
              <p className="text-xs text-gray-400 mb-2">Tags</p>
              <div className="flex flex-wrap gap-1.5">
                {task.tags.map((tag) => <TagBadge key={tag} tag={tag} />)}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
