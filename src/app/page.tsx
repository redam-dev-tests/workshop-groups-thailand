import PageHeader from '@/components/layout/PageHeader'
import StatsCard from '@/components/ui/StatsCard'
import ActivityFeed from '@/components/ui/ActivityFeed'
import ProjectCard from '@/components/ui/ProjectCard'
import { tasks, projects, users, getProjectStats } from '@/lib/data'
import type { ProjectWithStats } from '@/types'
import { teams } from '@/lib/data'

function buildProjectsWithStats(): ProjectWithStats[] {
  return projects.map((p) => {
    const owner = users.find((u) => u.id === p.ownerId)!
    const team = teams.find((t) => t.id === p.teamId)!
    const { counts, completionPercent, overdueCount } = getProjectStats(p.id)
    return { ...p, owner, team, taskCounts: counts as ProjectWithStats['taskCounts'], completionPercent, overdueCount }
  })
}

export default function DashboardPage() {
  const activeProjects = projects.filter((p) => p.status === 'active').length
  const openTasks = tasks.filter((t) => t.status !== 'done' && t.status !== 'cancelled').length
  const inProgress = tasks.filter((t) => t.status === 'in-progress').length
  const now = new Date().toISOString().split('T')[0]!
  const overdue = tasks.filter((t) => t.dueDate && t.dueDate < now && t.status !== 'done' && t.status !== 'cancelled').length
  const projectsWithStats = buildProjectsWithStats()

  return (
    <div>
      <PageHeader title="Dashboard" subtitle="Overview of all projects and activity." />

      <div className="px-8 py-6 space-y-8">
        <div className="grid grid-cols-4 gap-4">
          <StatsCard label="Active projects" value={activeProjects} />
          <StatsCard label="Open tasks" value={openTasks} />
          <StatsCard label="In progress" value={inProgress} accent="default" />
          <StatsCard label="Overdue" value={overdue} accent={overdue > 0 ? 'danger' : 'default'} />
        </div>

        <div className="grid grid-cols-3 gap-6">
          {projectsWithStats.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 card">
            <div className="px-4 py-3 border-b border-gray-100">
              <h2 className="text-sm font-semibold text-gray-700">Recent tasks</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {tasks.slice(0, 6).map((t) => (
                <div key={t.id} className="flex items-center gap-3 px-4 py-3">
                  <span className="text-xs font-mono text-gray-400 w-16 shrink-0">{t.key}</span>
                  <p className="text-sm text-gray-700 flex-1 truncate">{t.title}</p>
                  <span className="text-xs text-gray-400 shrink-0">{t.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="px-4 py-3 border-b border-gray-100">
              <h2 className="text-sm font-semibold text-gray-700">Activity</h2>
            </div>
            <ActivityFeed limit={6} />
          </div>
        </div>
      </div>
    </div>
  )
}
