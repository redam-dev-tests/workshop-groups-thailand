import { NextResponse } from 'next/server'
import { projects, getUserById, teams, getProjectStats } from '@/lib/data'
import type { ProjectWithStats } from '@/types'

export async function GET() {
  const result: ProjectWithStats[] = projects.map((p) => {
    const owner = getUserById(p.ownerId)!
    const team = teams.find((t) => t.id === p.teamId)!
    const { counts, completionPercent, overdueCount, total } = getProjectStats(p.id)

    return {
      ...p,
      owner,
      team,
      taskCounts: counts as ProjectWithStats['taskCounts'],
      completionPercent,
      overdueCount,
    }
  })

  return NextResponse.json(result)
}
