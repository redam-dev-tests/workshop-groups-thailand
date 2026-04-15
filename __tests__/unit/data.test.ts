import { describe, it, expect } from 'vitest'
import {
  queryTasks, getTaskById, getProjectById, getUserById,
  getSubtasks, getProjectStats, getRecentActivity,
} from '@/lib/data'
import { isOverdue, priorityWeight, statusWeight } from '@/lib/utils'

describe('queryTasks', () => {
  it('returns all tasks with no filters', () => {
    const result = queryTasks({})
    expect(result.total).toBeGreaterThan(0)
    expect(result.data.length).toBeLessThanOrEqual(result.total)
  })

  it('filters by projectId', () => {
    const result = queryTasks({ projectId: 'p1' })
    expect(result.data.every((t) => t.projectId === 'p1')).toBe(true)
  })

  it('filters by single status', () => {
    const result = queryTasks({ status: ['done'] })
    expect(result.data.every((t) => t.status === 'done')).toBe(true)
  })

  it('filters by multiple statuses', () => {
    const result = queryTasks({ status: ['todo', 'in-progress'] })
    expect(result.data.every((t) => ['todo', 'in-progress'].includes(t.status))).toBe(true)
  })

  it('filters by priority', () => {
    const result = queryTasks({ priority: ['critical'] })
    expect(result.data.every((t) => t.priority === 'critical')).toBe(true)
  })

  it('filters by query matching title', () => {
    const result = queryTasks({ query: 'JWT' })
    expect(result.data.length).toBeGreaterThan(0)
    expect(result.data.some((t) => t.title.includes('JWT'))).toBe(true)
  })

  it('filters by query matching tags', () => {
    const result = queryTasks({ query: 'auth' })
    expect(result.data.every((t) =>
      t.title.toLowerCase().includes('auth') ||
      t.description.toLowerCase().includes('auth') ||
      t.tags.includes('auth') ||
      t.key.toLowerCase().includes('auth')
    )).toBe(true)
  })

  it('returns empty when no tasks match', () => {
    const result = queryTasks({ query: 'zzz-this-does-not-exist-zzz' })
    expect(result.total).toBe(0)
    expect(result.data).toHaveLength(0)
  })

  it('paginates correctly', () => {
    const page1 = queryTasks({}, 1, 3)
    const page2 = queryTasks({}, 2, 3)
    expect(page1.data).toHaveLength(3)
    expect(page1.data[0]!.id).not.toBe(page2.data[0]?.id)
  })

  it('reports hasMore correctly', () => {
    const result = queryTasks({}, 1, 2)
    expect(result.hasMore).toBe(result.total > 2)
  })

  it.todo('filters by dueBefore')
  it.todo('filters by dueAfter')
  it.todo('combines projectId + status + priority filters')
})

describe('getTaskById', () => {
  it('returns a task for a valid id', () => {
    const task = getTaskById('tk1')
    expect(task).toBeDefined()
    expect(task?.key).toBe('PLT-1')
  })

  it('returns undefined for unknown id', () => {
    expect(getTaskById('does-not-exist')).toBeUndefined()
  })
})

describe('getSubtasks', () => {
  it('returns subtasks for a parent task', () => {
    const subs = getSubtasks('tk1')
    expect(subs.length).toBeGreaterThan(0)
    expect(subs.every((t) => t.parentTaskId === 'tk1')).toBe(true)
  })

  it('returns empty array for a task with no subtasks', () => {
    expect(getSubtasks('tk2')).toHaveLength(0)
  })
})

describe('getProjectStats', () => {
  it('returns correct completion percent for a project with done tasks', () => {
    const stats = getProjectStats('p1')
    expect(stats.completionPercent).toBeGreaterThan(0)
    expect(stats.completionPercent).toBeLessThanOrEqual(100)
  })

  it('counts overdue tasks correctly', () => {
    const stats = getProjectStats('p1')
    expect(typeof stats.overdueCount).toBe('number')
  })

  it.todo('returns 0% completion for a project with no done tasks')
})

describe('isOverdue', () => {
  it('returns false for null dueDate', () => {
    expect(isOverdue(null, 'todo')).toBe(false)
  })

  it('returns false for done tasks regardless of date', () => {
    expect(isOverdue('2020-01-01', 'done')).toBe(false)
  })

  it('returns false for a future due date', () => {
    expect(isOverdue('2099-12-31', 'todo')).toBe(false)
  })

  it('returns true for a past due date on an open task', () => {
    expect(isOverdue('2020-01-01', 'in-progress')).toBe(true)
  })
})

describe('priorityWeight', () => {
  it('assigns higher weight to higher priority', () => {
    expect(priorityWeight('critical')).toBeGreaterThan(priorityWeight('high'))
    expect(priorityWeight('high')).toBeGreaterThan(priorityWeight('medium'))
    expect(priorityWeight('medium')).toBeGreaterThan(priorityWeight('low'))
  })
})
