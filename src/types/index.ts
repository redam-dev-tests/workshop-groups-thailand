// ─── Enums ────────────────────────────────────────────────────────────────────

export type Priority = 'critical' | 'high' | 'medium' | 'low'
export type TaskStatus = 'backlog' | 'todo' | 'in-progress' | 'in-review' | 'done' | 'cancelled'
export type ProjectStatus = 'active' | 'on-hold' | 'completed' | 'archived'
export type UserRole = 'admin' | 'lead' | 'member' | 'viewer'
export type ActivityType = 'task_created' | 'task_updated' | 'task_assigned' | 'comment_added' | 'status_changed' | 'project_created'

// ─── Core entities ────────────────────────────────────────────────────────────

export interface User {
  id: string
  name: string
  email: string
  avatarInitials: string
  role: UserRole
  teamIds: string[]
}

export interface Team {
  id: string
  name: string
  memberIds: string[]
  leadId: string
}

export interface Project {
  id: string
  key: string
  name: string
  description: string
  status: ProjectStatus
  ownerId: string
  teamId: string
  startDate: string
  dueDate: string
  taskIds: string[]
}

export interface Task {
  id: string
  key: string
  title: string
  description: string
  priority: Priority
  status: TaskStatus
  projectId: string
  assigneeId: string | null
  reporterId: string
  parentTaskId: string | null
  subtaskIds: string[]
  tags: string[]
  storyPoints: number | null
  dueDate: string | null
  createdAt: string
  updatedAt: string
}

export interface Comment {
  id: string
  taskId: string
  authorId: string
  body: string
  createdAt: string
  edited: boolean
}

export interface ActivityEvent {
  id: string
  type: ActivityType
  actorId: string
  entityId: string
  entityType: 'task' | 'project'
  meta: Record<string, string>
  createdAt: string
}

// ─── View / derived types ─────────────────────────────────────────────────────

export interface TaskWithRelations extends Task {
  assignee: User | null
  reporter: User
  project: Project
  subtasks: Task[]
  comments: Comment[]
}

export interface ProjectWithStats extends Project {
  team: Team
  owner: User
  taskCounts: Record<TaskStatus, number>
  completionPercent: number
  overdueCount: number
}

// ─── API / request types ──────────────────────────────────────────────────────

export interface TaskFilters {
  projectId?: string
  assigneeId?: string
  status?: TaskStatus[]
  priority?: Priority[]
  tags?: string[]
  query?: string
  dueBefore?: string
  dueAfter?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}

export interface ApiError {
  code: string
  message: string
  details?: Record<string, string[]>
}
