'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import type { TaskFilters, PaginatedResponse, Task } from '@/types'

export function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  return debounced
}

export function useTasks(filters: TaskFilters) {
  const [data, setData] = useState<PaginatedResponse<Task> | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  const fetch_ = useCallback(async (f: TaskFilters) => {
    abortRef.current?.abort()
    const ctrl = new AbortController()
    abortRef.current = ctrl

    setLoading(true)
    setError(null)

    try {
      const params = new URLSearchParams()
      if (f.query) params.set('q', f.query)
      if (f.projectId) params.set('projectId', f.projectId)
      if (f.assigneeId) params.set('assigneeId', f.assigneeId)
      if (f.status?.length) f.status.forEach((s) => params.append('status', s))
      if (f.priority?.length) f.priority.forEach((p) => params.append('priority', p))
      if (f.tags?.length) f.tags.forEach((t) => params.append('tags', t))
      if (f.dueBefore) params.set('dueBefore', f.dueBefore)
      if (f.dueAfter) params.set('dueAfter', f.dueAfter)

      const res = await fetch(`/api/tasks?${params}`, { signal: ctrl.signal })
      if (!res.ok) throw new Error(`Request failed: ${res.status}`)
      const json = await res.json()
      setData(json)
    } catch (e) {
      if (e instanceof Error && e.name !== 'AbortError') setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetch_(filters)
  }, [filters, fetch_])

  return { data, loading, error, refetch: () => fetch_(filters) }
}

export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initial
    try {
      const stored = localStorage.getItem(key)
      return stored ? (JSON.parse(stored) as T) : initial
    } catch {
      return initial
    }
  })

  const set = useCallback((v: T | ((prev: T) => T)) => {
    setValue((prev) => {
      const next = typeof v === 'function' ? (v as (p: T) => T)(prev) : v
      localStorage.setItem(key, JSON.stringify(next))
      return next
    })
  }, [key])

  return [value, set] as const
}
