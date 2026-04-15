import { NextRequest, NextResponse } from 'next/server'
import { queryTasks } from '@/lib/data'
import { taskFiltersSchema } from '@/lib/validators'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)

  const raw = {
    projectId: searchParams.get('projectId') ?? undefined,
    assigneeId: searchParams.get('assigneeId') ?? undefined,
    status: searchParams.getAll('status').length ? searchParams.getAll('status') : undefined,
    priority: searchParams.getAll('priority').length ? searchParams.getAll('priority') : undefined,
    tags: searchParams.getAll('tags').length ? searchParams.getAll('tags') : undefined,
    query: searchParams.get('q') ?? undefined,
    dueBefore: searchParams.get('dueBefore') ?? undefined,
    dueAfter: searchParams.get('dueAfter') ?? undefined,
    page: searchParams.get('page') ?? '1',
    pageSize: searchParams.get('pageSize') ?? '20',
  }

  const parsed = taskFiltersSchema.safeParse(raw)
  if (!parsed.success) {
    return NextResponse.json(
      { code: 'VALIDATION_ERROR', message: 'Invalid query parameters', details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    )
  }

  const { page, pageSize, ...filters } = parsed.data
  const result = queryTasks(filters, page, pageSize)

  return NextResponse.json(result, {
    headers: { 'Cache-Control': 'no-store' },
  })
}
