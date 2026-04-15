import { notFound } from 'next/navigation'
import Link from 'next/link'
import PageHeader from '@/components/layout/PageHeader'
import StatsCard from '@/components/ui/StatsCard'
import { PriorityBadge, StatusBadge, TagBadge } from '@/components/ui/Badge'
import Avatar from '@/components/ui/Avatar'
import { getProjectById, getTasksByProject, getUserById, teams, getProjectStats } from '@/lib/data'
import { cn, projectStatusConfig, isOverdue } from '@/lib/utils'

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = getProjectById(params.id)
  if (!project) notFound()

  const owner = getUserById(project.ownerId)!
  const team = teams.find((t) => t.id === project.teamId)!
  const projectTasks = getTasksByProject(project.id)
  const { counts, completionPercent, overdueCount } = getProjectStats(project.id)
  const { label, className } = projectStatusConfig[project.status]

  const rootTasks = projectTasks.filter((t) => !t.parentTaskId)

  return (
    <div>
      <PageHeader
        title={project.name}
        subtitle={project.description}
        actions={
          <span className={cn('badge border-transparent', className)}>{label}</span>
        }
      />

      <div className="px-8 py-6 space-y-6">
        <div className="grid grid-cols-5 gap-4">
          <StatsCard label="Total tasks" value={projectTasks.length} />
          <StatsCard label="Completed" value={counts['done'] ?? 0} accent="success" />
          <StatsCard label="In progress" value={counts['in-progress'] ?? 0} />
          <StatsCard label="Overdue" value={overdueCount} accent={overdueCount > 0 ? 'danger' : 'default'} />
          <StatsCard label="Progress" value={`${completionPercent}%`} />
        </div>

        <div className="flex items-center gap-6 text-sm text-gray-600 card px-5 py-4">
          <div>
            <span className="text-xs text-gray-400 block mb-0.5">Owner</span>
            <div className="flex items-center gap-1.5">
              <Avatar user={owner} size="sm" />
              <span>{owner.name}</span>
            </div>
          </div>
          <div>
            <span className="text-xs text-gray-400 block mb-0.5">Team</span>
            <span>{team.name}</span>
          </div>
          <div>
            <span className="text-xs text-gray-400 block mb-0.5">Start</span>
            <span>{project.startDate}</span>
          </div>
          <div>
            <span className="text-xs text-gray-400 block mb-0.5">Due</span>
            <span>{project.dueDate}</span>
          </div>
        </div>

        <div className="card">
          <div className="px-5 py-3 border-b border-gray-100">
            <h2 className="text-sm font-semibold text-gray-700">Tasks</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {rootTasks.map((task) => {
              const assignee = task.assigneeId ? getUserById(task.assigneeId) : null
              const overdue = isOverdue(task.dueDate, task.status)
              return (
                <Link
                  key={task.id}
                  href={`/tasks/${task.id}`}
                  className={cn('flex items-center gap-4 px-5 py-3 hover:bg-gray-50 transition-colors', overdue && 'border-l-2 border-l-red-400')}
                >
                  <span className="text-xs font-mono text-gray-400 w-16 shrink-0">{task.key}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{task.title}</p>
                    {task.subtaskIds.length > 0 && (
                      <p className="text-xs text-gray-400">{task.subtaskIds.length} subtasks</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {task.tags.slice(0, 2).map((tag) => <TagBadge key={tag} tag={tag} />)}
                    <PriorityBadge priority={task.priority} />
                    <StatusBadge status={task.status} />
                    {assignee && <Avatar user={assignee} size="sm" />}
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
