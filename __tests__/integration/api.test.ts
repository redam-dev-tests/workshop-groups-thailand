import { describe, it, expect } from 'vitest'
import { GET as getTasksHandler } from '@/app/api/tasks/route'
import { GET as getTaskByIdHandler } from '@/app/api/tasks/[id]/route'
import { GET as getSearchHandler } from '@/app/api/search/route'
import { NextRequest } from 'next/server'

function makeRequest(url: string): NextRequest {
  return new NextRequest(new URL(url, 'http://localhost'))
}

describe('GET /api/tasks', () => {
  it('returns paginated task list', async () => {
    const req = makeRequest('http://localhost/api/tasks')
    const res = await getTasksHandler(req)
    const body = await res.json()
    expect(res.status).toBe(200)
    expect(body).toHaveProperty('data')
    expect(body).toHaveProperty('total')
    expect(body).toHaveProperty('hasMore')
    expect(Array.isArray(body.data)).toBe(true)
  })

  it('filters by projectId', async () => {
    const req = makeRequest('http://localhost/api/tasks?projectId=p1')
    const res = await getTasksHandler(req)
    const body = await res.json()
    expect(body.data.every((t: any) => t.projectId === 'p1')).toBe(true)
  })

  it('filters by single status', async () => {
    const req = makeRequest('http://localhost/api/tasks?status=done')
    const res = await getTasksHandler(req)
    const body = await res.json()
    expect(body.data.every((t: any) => t.status === 'done')).toBe(true)
  })

  it('filters by multiple statuses', async () => {
    const req = makeRequest('http://localhost/api/tasks?status=todo&status=in-progress')
    const res = await getTasksHandler(req)
    const body = await res.json()
    expect(body.data.every((t: any) => ['todo', 'in-progress'].includes(t.status))).toBe(true)
  })

  it('returns 400 for invalid query params', async () => {
    const req = makeRequest('http://localhost/api/tasks?pageSize=999')
    const res = await getTasksHandler(req)
    expect(res.status).toBe(400)
    const body = await res.json()
    expect(body.code).toBe('VALIDATION_ERROR')
  })

  it('respects pagination', async () => {
    const req = makeRequest('http://localhost/api/tasks?pageSize=3&page=1')
    const res = await getTasksHandler(req)
    const body = await res.json()
    expect(body.data.length).toBeLessThanOrEqual(3)
  })

  it.todo('filters by assigneeId')
  it.todo('filters by priority array')
  it.todo('filters by dueDate range')
})

describe('GET /api/tasks/[id]', () => {
  it('returns task with relations for a valid id', async () => {
    const req = makeRequest('http://localhost/api/tasks/tk1')
    const res = await getTaskByIdHandler(req, { params: { id: 'tk1' } })
    const body = await res.json()
    expect(res.status).toBe(200)
    expect(body.key).toBe('PLT-1')
    expect(body).toHaveProperty('assignee')
    expect(body).toHaveProperty('reporter')
    expect(body).toHaveProperty('project')
    expect(body).toHaveProperty('subtasks')
    expect(body).toHaveProperty('comments')
  })

  it('includes subtasks for parent tasks', async () => {
    const req = makeRequest('http://localhost/api/tasks/tk1')
    const res = await getTaskByIdHandler(req, { params: { id: 'tk1' } })
    const body = await res.json()
    expect(Array.isArray(body.subtasks)).toBe(true)
    expect(body.subtasks.length).toBeGreaterThan(0)
  })

  // This test exposes the bug: missing task returns 200 with null instead of 404
  it('returns 404 for unknown task id', async () => {
    const req = makeRequest('http://localhost/api/tasks/does-not-exist')
    const res = await getTaskByIdHandler(req, { params: { id: 'does-not-exist' } })
    expect(res.status).toBe(404)
  })

  it.todo('returns 400 for malformed id format')
})

describe('GET /api/search', () => {
  it('returns results for a text query', async () => {
    const req = makeRequest('http://localhost/api/search?q=auth')
    const res = await getSearchHandler(req)
    const body = await res.json()
    expect(res.status).toBe(200)
    expect(body.total).toBeGreaterThan(0)
  })

  // This test exposes the multi-value bug in /api/search
  it('correctly applies multiple status filters', async () => {
    const req = makeRequest('http://localhost/api/search?status=todo&status=in-progress')
    const res = await getSearchHandler(req)
    const body = await res.json()
    const statuses = body.data.map((t: any) => t.status)
    const onlyExpected = statuses.every((s: string) => ['todo', 'in-progress'].includes(s))
    expect(onlyExpected).toBe(true)
  })

  it.todo('returns empty results for an unmatched query')
  it.todo('combines text query with status filter')
})
