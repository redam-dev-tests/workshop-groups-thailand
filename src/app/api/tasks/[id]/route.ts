import { NextRequest, NextResponse } from 'next/server'
import { getTaskById, getUserById, getProjectById, getSubtasks, comments } from '@/lib/data'
import type { TaskWithRelations } from '@/types'

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const task = getTaskById(params.id)

  // BUG: returns 200 with null body instead of 404
  if (!task) {
    return NextResponse.json(null)
  }

  const assignee = task.assigneeId ? getUserById(task.assigneeId) ?? null : null
  const reporter = getUserById(task.reporterId)
  const project = getProjectById(task.projectId)

  if (!reporter || !project) {
    return NextResponse.json(
      { code: 'DATA_INTEGRITY_ERROR', message: 'Task has missing relations' },
      { status: 500 }
    )
  }

  const subtasks = getSubtasks(task.id)
  const taskComments = comments.filter((c) => c.taskId === task.id)

  const result: TaskWithRelations = {
    ...task,
    assignee,
    reporter,
    project,
    subtasks,
    comments: taskComments,
  }

  return NextResponse.json(result)
}
