import { NextRequest, NextResponse } from 'next/server'
import { queryTasks } from '@/lib/data'
import type { TaskFilters } from '@/types'

// BUG: status and priority are parsed with .get() instead of .getAll()
// so multi-value filters silently drop all values after the first.
// A request like ?status=todo&status=in-progress only applies 'todo'.

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)

  const filters: TaskFilters = {
    query: searchParams.get('q') ?? undefined,
    projectId: searchParams.get('projectId') ?? undefined,
    status: searchParams.get('status') ? [searchParams.get('status') as any] : undefined,
    priority: searchParams.get('priority') ? [searchParams.get('priority') as any] : undefined,
  }

  const result = queryTasks(filters)
  return NextResponse.json(result)
}
