import PageHeader from '@/components/layout/PageHeader'
import ProjectCard from '@/components/ui/ProjectCard'
import { projects, users, teams, getProjectStats } from '@/lib/data'
import type { ProjectWithStats } from '@/types'

function buildProjectsWithStats(): ProjectWithStats[] {
  return projects.map((p) => {
    const owner = users.find((u) => u.id === p.ownerId)!
    const team = teams.find((t) => t.id === p.teamId)!
    const { counts, completionPercent, overdueCount } = getProjectStats(p.id)
    return { ...p, owner, team, taskCounts: counts as ProjectWithStats['taskCounts'], completionPercent, overdueCount }
  })
}

export default function ProjectsPage() {
  const all = buildProjectsWithStats()
  const active = all.filter((p) => p.status === 'active')
  const other = all.filter((p) => p.status !== 'active')

  return (
    <div>
      <PageHeader title="Projects" subtitle={`${projects.length} projects`} />
      <div className="px-8 py-6 space-y-8">
        <div>
          <h2 className="text-sm font-semibold text-gray-500 mb-3">Active</h2>
          <div className="grid grid-cols-3 gap-5">{active.map((p) => <ProjectCard key={p.id} project={p} />)}</div>
        </div>
        {other.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold text-gray-500 mb-3">Other</h2>
            <div className="grid grid-cols-3 gap-5">{other.map((p) => <ProjectCard key={p.id} project={p} />)}</div>
          </div>
        )}
      </div>
    </div>
  )
}
