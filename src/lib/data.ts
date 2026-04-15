import {
  User, Team, Project, Task, Comment, ActivityEvent,
  TaskFilters, PaginatedResponse, TaskStatus
} from '@/types'

// ─── Users ────────────────────────────────────────────────────────────────────

export const users: User[] = [
  { id: 'u1', name: 'Anna Berger', email: 'anna@taskflow.dev', avatarInitials: 'AB', role: 'admin', teamIds: ['t1'] },
  { id: 'u2', name: 'Ben Schulz', email: 'ben@taskflow.dev', avatarInitials: 'BS', role: 'lead', teamIds: ['t1', 't2'] },
  { id: 'u3', name: 'Carmen Diaz', email: 'carmen@taskflow.dev', avatarInitials: 'CD', role: 'member', teamIds: ['t2'] },
  { id: 'u4', name: 'Dana Kim', email: 'dana@taskflow.dev', avatarInitials: 'DK', role: 'member', teamIds: ['t1'] },
  { id: 'u5', name: 'Erik Lund', email: 'erik@taskflow.dev', avatarInitials: 'EL', role: 'member', teamIds: ['t2'] },
  { id: 'u6', name: 'Fatima Malik', email: 'fatima@taskflow.dev', avatarInitials: 'FM', role: 'viewer', teamIds: ['t1'] },
]

export const teams: Team[] = [
  { id: 't1', name: 'Platform', memberIds: ['u1', 'u2', 'u4', 'u6'], leadId: 'u2' },
  { id: 't2', name: 'Product', memberIds: ['u2', 'u3', 'u5'], leadId: 'u3' },
]

// ─── Projects ─────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    id: 'p1', key: 'PLT', name: 'Platform Infra', description: 'Core infrastructure, auth, and API layer.',
    status: 'active', ownerId: 'u1', teamId: 't1', startDate: '2024-04-01', dueDate: '2024-07-31',
    taskIds: ['tk1', 'tk2', 'tk3', 'tk4', 'tk5', 'tk6'],
  },
  {
    id: 'p2', key: 'PRD', name: 'Product Dashboard', description: 'Customer-facing analytics and reporting dashboard.',
    status: 'active', ownerId: 'u2', teamId: 't2', startDate: '2024-05-01', dueDate: '2024-08-15',
    taskIds: ['tk7', 'tk8', 'tk9', 'tk10', 'tk11'],
  },
  {
    id: 'p3', key: 'MOB', name: 'Mobile App v2', description: 'Flutter mobile client, iOS and Android.',
    status: 'on-hold', ownerId: 'u2', teamId: 't1', startDate: '2024-06-01', dueDate: '2024-10-01',
    taskIds: ['tk12', 'tk13'],
  },
]

// ─── Tasks ────────────────────────────────────────────────────────────────────

export const tasks: Task[] = [
  {
    id: 'tk1', key: 'PLT-1', title: 'Implement JWT refresh token rotation',
    description: 'Current access tokens are long-lived (7d). Implement refresh token rotation with 15min access / 7d refresh. Revoke on reuse detection.',
    priority: 'critical', status: 'in-progress', projectId: 'p1', assigneeId: 'u1', reporterId: 'u1',
    parentTaskId: null, subtaskIds: ['tk3', 'tk4'], tags: ['auth', 'security'], storyPoints: 8,
    dueDate: '2024-06-15', createdAt: '2024-05-01T09:00:00Z', updatedAt: '2024-05-20T14:22:00Z',
  },
  {
    id: 'tk2', key: 'PLT-2', title: 'Rate limiting middleware',
    description: 'Add per-route rate limiting. Sliding window algorithm, Redis-backed. Expose X-RateLimit-* headers.',
    priority: 'high', status: 'todo', projectId: 'p1', assigneeId: 'u4', reporterId: 'u1',
    parentTaskId: null, subtaskIds: [], tags: ['api', 'security', 'middleware'], storyPoints: 5,
    dueDate: '2024-06-20', createdAt: '2024-05-02T10:00:00Z', updatedAt: '2024-05-02T10:00:00Z',
  },
  {
    id: 'tk3', key: 'PLT-3', title: 'Refresh token storage schema',
    description: 'Design and implement DB schema for refresh token storage. Must support device tracking and revocation.',
    priority: 'high', status: 'done', projectId: 'p1', assigneeId: 'u1', reporterId: 'u1',
    parentTaskId: 'tk1', subtaskIds: [], tags: ['auth', 'database'], storyPoints: 3,
    dueDate: '2024-05-20', createdAt: '2024-05-01T09:30:00Z', updatedAt: '2024-05-18T11:00:00Z',
  },
  {
    id: 'tk4', key: 'PLT-4', title: 'Reuse detection and token revocation',
    description: 'If a refresh token is used twice, revoke the entire token family. Log security event.',
    priority: 'critical', status: 'in-review', projectId: 'p1', assigneeId: 'u4', reporterId: 'u1',
    parentTaskId: 'tk1', subtaskIds: [], tags: ['auth', 'security'], storyPoints: 5,
    dueDate: '2024-06-10', createdAt: '2024-05-01T09:30:00Z', updatedAt: '2024-05-22T09:00:00Z',
  },
  {
    id: 'tk5', key: 'PLT-5', title: 'OpenTelemetry trace instrumentation',
    description: 'Instrument all API routes and service calls with OTEL spans. Export to Jaeger.',
    priority: 'medium', status: 'backlog', projectId: 'p1', assigneeId: null, reporterId: 'u2',
    parentTaskId: null, subtaskIds: [], tags: ['observability', 'devops'], storyPoints: 8,
    dueDate: null, createdAt: '2024-05-05T12:00:00Z', updatedAt: '2024-05-05T12:00:00Z',
  },
  {
    id: 'tk6', key: 'PLT-6', title: 'Migrate CI pipeline to GitHub Actions',
    description: 'Replace CircleCI with GH Actions. Matrix testing across Node 18/20. Cache node_modules.',
    priority: 'low', status: 'done', projectId: 'p1', assigneeId: 'u4', reporterId: 'u1',
    parentTaskId: null, subtaskIds: [], tags: ['devops', 'ci'], storyPoints: 3,
    dueDate: '2024-05-15', createdAt: '2024-05-03T08:00:00Z', updatedAt: '2024-05-14T17:00:00Z',
  },
  {
    id: 'tk7', key: 'PRD-1', title: 'Time series chart component',
    description: 'Reusable chart using Canvas API (no chart library). Must handle up to 10k data points with virtual rendering.',
    priority: 'high', status: 'in-progress', projectId: 'p2', assigneeId: 'u3', reporterId: 'u2',
    parentTaskId: null, subtaskIds: ['tk9'], tags: ['frontend', 'data-viz', 'performance'], storyPoints: 13,
    dueDate: '2024-07-01', createdAt: '2024-05-06T10:00:00Z', updatedAt: '2024-05-21T15:00:00Z',
  },
  {
    id: 'tk8', key: 'PRD-2', title: 'Dashboard filter persistence',
    description: 'Persist active filters to URL params. Shareable URLs. Restore on navigation.',
    priority: 'medium', status: 'todo', projectId: 'p2', assigneeId: 'u5', reporterId: 'u2',
    parentTaskId: null, subtaskIds: [], tags: ['frontend', 'ux'], storyPoints: 5,
    dueDate: '2024-06-28', createdAt: '2024-05-07T09:00:00Z', updatedAt: '2024-05-07T09:00:00Z',
  },
  {
    id: 'tk9', key: 'PRD-3', title: 'Canvas rendering performance fix',
    description: 'Current chart re-renders entire canvas on every data point update. Implement dirty-region invalidation.',
    priority: 'critical', status: 'in-progress', projectId: 'p2', assigneeId: 'u3', reporterId: 'u3',
    parentTaskId: 'tk7', subtaskIds: [], tags: ['frontend', 'performance', 'bug'], storyPoints: 8,
    dueDate: '2024-06-18', createdAt: '2024-05-10T11:00:00Z', updatedAt: '2024-05-22T10:00:00Z',
  },
  {
    id: 'tk10', key: 'PRD-4', title: 'CSV export for all report views',
    description: 'Server-side CSV generation for all dashboard report views. Stream response for large datasets.',
    priority: 'medium', status: 'backlog', projectId: 'p2', assigneeId: null, reporterId: 'u2',
    parentTaskId: null, subtaskIds: [], tags: ['backend', 'export'], storyPoints: 5,
    dueDate: null, createdAt: '2024-05-08T14:00:00Z', updatedAt: '2024-05-08T14:00:00Z',
  },
  {
    id: 'tk11', key: 'PRD-5', title: 'Accessibility audit — WCAG 2.1 AA',
    description: 'Full a11y audit of dashboard. Fix: missing focus rings, insufficient contrast, missing aria-labels on chart elements.',
    priority: 'high', status: 'todo', projectId: 'p2', assigneeId: 'u5', reporterId: 'u2',
    parentTaskId: null, subtaskIds: [], tags: ['a11y', 'frontend'], storyPoints: 8,
    dueDate: '2024-07-10', createdAt: '2024-05-09T09:00:00Z', updatedAt: '2024-05-09T09:00:00Z',
  },
  {
    id: 'tk12', key: 'MOB-1', title: 'Flutter navigation architecture',
    description: 'Evaluate go_router vs auto_route for v2. Implement deep linking, auth-gated routes, nested navigation.',
    priority: 'high', status: 'backlog', projectId: 'p3', assigneeId: 'u2', reporterId: 'u2',
    parentTaskId: null, subtaskIds: [], tags: ['flutter', 'architecture'], storyPoints: 8,
    dueDate: null, createdAt: '2024-05-12T10:00:00Z', updatedAt: '2024-05-12T10:00:00Z',
  },
  {
    id: 'tk13', key: 'MOB-2', title: 'Offline sync strategy',
    description: 'Design local-first sync with conflict resolution. Evaluate Hive vs Drift for local storage.',
    priority: 'medium', status: 'backlog', projectId: 'p3', assigneeId: null, reporterId: 'u2',
    parentTaskId: null, subtaskIds: [], tags: ['flutter', 'offline', 'architecture'], storyPoints: 13,
    dueDate: null, createdAt: '2024-05-12T10:30:00Z', updatedAt: '2024-05-12T10:30:00Z',
  },
]

// ─── Comments ─────────────────────────────────────────────────────────────────

export const comments: Comment[] = [
  { id: 'c1', taskId: 'tk1', authorId: 'u4', body: 'Token family invalidation logic is in the auth-service branch. Ready for review.', createdAt: '2024-05-22T09:30:00Z', edited: false },
  { id: 'c2', taskId: 'tk1', authorId: 'u1', body: 'Left two comments on the reuse detection logic. The timing window needs to account for clock skew.', createdAt: '2024-05-22T10:15:00Z', edited: false },
  { id: 'c3', taskId: 'tk9', authorId: 'u3', body: 'Dirty-region approach works but we need to benchmark against requestAnimationFrame batching.', createdAt: '2024-05-21T16:00:00Z', edited: true },
  { id: 'c4', taskId: 'tk7', authorId: 'u2', body: 'Do we really want to avoid chart libraries entirely? Recharts would save 2 weeks.', createdAt: '2024-05-20T11:00:00Z', edited: false },
  { id: 'c5', taskId: 'tk7', authorId: 'u3', body: 'Yes — the 10k point requirement rules out most libraries without heavy virtualisation patches anyway.', createdAt: '2024-05-20T11:45:00Z', edited: false },
]

// ─── Activity ─────────────────────────────────────────────────────────────────

export const activity: ActivityEvent[] = [
  { id: 'a1', type: 'status_changed', actorId: 'u4', entityId: 'tk4', entityType: 'task', meta: { from: 'in-progress', to: 'in-review' }, createdAt: '2024-05-22T09:00:00Z' },
  { id: 'a2', type: 'comment_added', actorId: 'u1', entityId: 'tk1', entityType: 'task', meta: { commentId: 'c2' }, createdAt: '2024-05-22T10:15:00Z' },
  { id: 'a3', type: 'task_assigned', actorId: 'u2', entityId: 'tk11', entityType: 'task', meta: { assigneeId: 'u5' }, createdAt: '2024-05-21T14:00:00Z' },
  { id: 'a4', type: 'status_changed', actorId: 'u3', entityId: 'tk9', entityType: 'task', meta: { from: 'todo', to: 'in-progress' }, createdAt: '2024-05-20T09:00:00Z' },
  { id: 'a5', type: 'task_created', actorId: 'u2', entityId: 'tk13', entityType: 'task', meta: { projectId: 'p3' }, createdAt: '2024-05-12T10:30:00Z' },
]

// ─── Query utilities ──────────────────────────────────────────────────────────

export function getUserById(id: string): User | undefined {
  return users.find((u) => u.id === id)
}

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id)
}

export function getTaskById(id: string): Task | undefined {
  return tasks.find((t) => t.id === id)
}

export function getTasksByProject(projectId: string): Task[] {
  return tasks.filter((t) => t.projectId === projectId)
}

export function getSubtasks(parentId: string): Task[] {
  return tasks.filter((t) => t.parentTaskId === parentId)
}

export function queryTasks(filters: TaskFilters, page = 1, pageSize = 20): PaginatedResponse<Task> {
  let result = [...tasks]

  if (filters.projectId) result = result.filter((t) => t.projectId === filters.projectId)
  if (filters.assigneeId) result = result.filter((t) => t.assigneeId === filters.assigneeId)
  if (filters.status?.length) result = result.filter((t) => filters.status!.includes(t.status))
  if (filters.priority?.length) result = result.filter((t) => filters.priority!.includes(t.priority))
  if (filters.tags?.length) result = result.filter((t) => filters.tags!.some((tag) => t.tags.includes(tag)))
  if (filters.dueBefore) result = result.filter((t) => t.dueDate && t.dueDate <= filters.dueBefore!)
  if (filters.dueAfter) result = result.filter((t) => t.dueDate && t.dueDate >= filters.dueAfter!)
  if (filters.query) {
    const q = filters.query.toLowerCase()
    result = result.filter((t) =>
      t.title.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.key.toLowerCase().includes(q) ||
      t.tags.some((tag) => tag.toLowerCase().includes(q))
    )
  }

  const total = result.length
  const start = (page - 1) * pageSize
  const data = result.slice(start, start + pageSize)

  return { data, total, page, pageSize, hasMore: start + pageSize < total }
}

export function getProjectStats(projectId: string) {
  const projectTasks = getTasksByProject(projectId)
  const counts = projectTasks.reduce((acc, t) => {
    acc[t.status] = (acc[t.status] ?? 0) + 1
    return acc
  }, {} as Record<TaskStatus, number>)

  const done = counts['done'] ?? 0
  const cancelled = counts['cancelled'] ?? 0
  const total = projectTasks.length
  const completionPercent = total > 0 ? Math.round(((done + cancelled) / total) * 100) : 0

  const now = new Date().toISOString().split('T')[0]!
  const overdueCount = projectTasks.filter(
    (t) => t.dueDate && t.dueDate < now && t.status !== 'done' && t.status !== 'cancelled'
  ).length

  return { counts, completionPercent, overdueCount, total }
}

export function getRecentActivity(limit = 10): ActivityEvent[] {
  return [...activity]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit)
}
