import { NextRequest, NextResponse } from 'next/server'
import { getRecentActivity, getUserById, getTaskById, getProjectById } from '@/lib/data'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const limit = Math.min(parseInt(searchParams.get('limit') ?? '10', 10), 50)

  const events = getRecentActivity(limit)

  const enriched = events.map((e) => ({
    ...e,
    actor: getUserById(e.actorId),
    entity: e.entityType === 'task' ? getTaskById(e.entityId) : getProjectById(e.entityId),
  }))

  return NextResponse.json(enriched)
}
