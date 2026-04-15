import Link from 'next/link'
import { cn, projectStatusConfig, formatRelativeDate } from '@/lib/utils'
import Avatar from '@/components/ui/Avatar'
import type { ProjectWithStats } from '@/types'

export default function ProjectCard({ project }: { project: ProjectWithStats }) {
  const { label, className } = projectStatusConfig[project.status]

  return (
    <Link href={`/projects/${project.id}`} className="card p-5 block hover:shadow-md transition-shadow group">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">{project.key}</span>
            <span className={cn('badge border-transparent', className)}>{label}</span>
          </div>
          <h3 className="font-semibold text-gray-900 group-hover:text-brand-600 transition-colors">{project.name}</h3>
        </div>
        <Avatar user={project.owner} size="sm" />
      </div>

      <p className="text-sm text-gray-500 line-clamp-2 mb-4">{project.description}</p>

      <div className="mb-3">
        <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
          <span>{project.completionPercent}% complete</span>
          <span>{project.taskCounts['done'] ?? 0} / {project.taskIds.length} tasks</span>
        </div>
        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-brand-500 rounded-full transition-all"
            style={{ width: `${project.completionPercent}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-gray-400">
        <span className="flex items-center gap-1">
          <span>{project.team.name}</span>
        </span>
        {project.overdueCount > 0 && (
          <span className="text-red-500 font-medium">{project.overdueCount} overdue</span>
        )}
        <span>Due {project.dueDate}</span>
      </div>
    </Link>
  )
}
