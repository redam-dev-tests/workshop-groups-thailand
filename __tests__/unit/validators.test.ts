import { describe, it, expect } from 'vitest'
import { taskFiltersSchema, createTaskSchema, updateTaskSchema } from '@/lib/validators'

describe('taskFiltersSchema', () => {
  it('accepts valid filters', () => {
    const result = taskFiltersSchema.safeParse({
      projectId: 'p1',
      status: ['todo', 'in-progress'],
      priority: ['high'],
      query: 'auth',
      page: '1',
      pageSize: '20',
    })
    expect(result.success).toBe(true)
  })

  it('rejects pageSize over 100', () => {
    const result = taskFiltersSchema.safeParse({ pageSize: '200' })
    expect(result.success).toBe(false)
  })

  it('rejects query longer than 200 chars', () => {
    const result = taskFiltersSchema.safeParse({ query: 'a'.repeat(201) })
    expect(result.success).toBe(false)
  })

  it('rejects invalid date format for dueBefore', () => {
    const result = taskFiltersSchema.safeParse({ dueBefore: '15-06-2024' })
    expect(result.success).toBe(false)
  })

  it('coerces page to number', () => {
    const result = taskFiltersSchema.safeParse({ page: '3' })
    expect(result.success).toBe(true)
    if (result.success) expect(result.data.page).toBe(3)
  })

  it.todo('rejects invalid status enum value')
  it.todo('rejects invalid priority enum value')
})

describe('createTaskSchema', () => {
  it('accepts a valid task creation payload', () => {
    const result = createTaskSchema.safeParse({
      title: 'New feature',
      projectId: 'p1',
      priority: 'high',
      status: 'todo',
    })
    expect(result.success).toBe(true)
  })

  it('rejects title shorter than 3 chars', () => {
    const result = createTaskSchema.safeParse({ title: 'ab', projectId: 'p1' })
    expect(result.success).toBe(false)
  })

  it('defaults priority to medium', () => {
    const result = createTaskSchema.safeParse({ title: 'Valid title', projectId: 'p1' })
    if (result.success) expect(result.data.priority).toBe('medium')
  })

  it.todo('rejects storyPoints over 100')
  it.todo('rejects invalid dueDate format')
})

describe('updateTaskSchema', () => {
  it('accepts a partial update', () => {
    const result = updateTaskSchema.safeParse({ status: 'done' })
    expect(result.success).toBe(true)
  })

  it('accepts an empty object', () => {
    const result = updateTaskSchema.safeParse({})
    expect(result.success).toBe(true)
  })
})
