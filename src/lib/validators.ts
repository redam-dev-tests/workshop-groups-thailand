import { z } from 'zod'

export const prioritySchema = z.enum(['critical', 'high', 'medium', 'low'])
export const taskStatusSchema = z.enum(['backlog', 'todo', 'in-progress', 'in-review', 'done', 'cancelled'])
export const projectStatusSchema = z.enum(['active', 'on-hold', 'completed', 'archived'])

export const taskFiltersSchema = z.object({
  projectId: z.string().optional(),
  assigneeId: z.string().optional(),
  status: z.array(taskStatusSchema).optional(),
  priority: z.array(prioritySchema).optional(),
  tags: z.array(z.string()).optional(),
  query: z.string().max(200).optional(),
  dueBefore: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  dueAfter: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
})

export const createTaskSchema = z.object({
  title: z.string().min(3).max(200),
  description: z.string().max(5000).optional(),
  priority: prioritySchema.default('medium'),
  status: taskStatusSchema.default('backlog'),
  projectId: z.string(),
  assigneeId: z.string().nullable().optional(),
  tags: z.array(z.string()).max(10).default([]),
  storyPoints: z.number().int().min(1).max(100).nullable().optional(),
  dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().optional(),
})

export const updateTaskSchema = createTaskSchema.partial()

export type TaskFiltersInput = z.infer<typeof taskFiltersSchema>
export type CreateTaskInput = z.infer<typeof createTaskSchema>
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>
