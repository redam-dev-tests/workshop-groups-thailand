import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { formatDistanceToNow, parseISO, isPast } from 'date-fns'
import type { Priority, TaskStatus, ProjectStatus } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatRelativeDate(iso: string): string {
  return formatDistanceToNow(parseISO(iso), { addSuffix: true })
}

export function isOverdue(dueDate: string | null, status: TaskStatus): boolean {
  if (!dueDate || status === 'done' || status === 'cancelled') return false
  return isPast(parseISO(dueDate))
}

export function priorityWeight(p: Priority): number {
  return { critical: 4, high: 3, medium: 2, low: 1 }[p]
}

export function statusWeight(s: TaskStatus): number {
  return { 'in-progress': 6, 'in-review': 5, todo: 4, backlog: 3, done: 2, cancelled: 1 }[s]
}

export const priorityConfig: Record<Priority, { label: string; className: string }> = {
  critical: { label: 'Critical', className: 'bg-red-100 text-red-800 border-red-200' },
  high:     { label: 'High',     className: 'bg-orange-100 text-orange-800 border-orange-200' },
  medium:   { label: 'Medium',   className: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
  low:      { label: 'Low',      className: 'bg-gray-100 text-gray-600 border-gray-200' },
}

export const statusConfig: Record<TaskStatus, { label: string; className: string }> = {
  backlog:     { label: 'Backlog',     className: 'bg-gray-100 text-gray-600' },
  todo:        { label: 'To do',       className: 'bg-slate-100 text-slate-700' },
  'in-progress': { label: 'In progress', className: 'bg-blue-100 text-blue-700' },
  'in-review': { label: 'In review',   className: 'bg-purple-100 text-purple-700' },
  done:        { label: 'Done',        className: 'bg-emerald-100 text-emerald-700' },
  cancelled:   { label: 'Cancelled',   className: 'bg-red-50 text-red-400 line-through' },
}

export const projectStatusConfig: Record<ProjectStatus, { label: string; className: string }> = {
  active:    { label: 'Active',    className: 'bg-emerald-100 text-emerald-700' },
  'on-hold': { label: 'On hold',   className: 'bg-yellow-100 text-yellow-700' },
  completed: { label: 'Completed', className: 'bg-blue-100 text-blue-700' },
  archived:  { label: 'Archived',  className: 'bg-gray-100 text-gray-500' },
}
