import { cn } from '@/lib/utils'

interface StatsCardProps {
  label: string
  value: number | string
  sub?: string
  accent?: 'default' | 'danger' | 'success' | 'warning'
}

const accents = {
  default: 'text-gray-900',
  danger: 'text-red-600',
  success: 'text-emerald-600',
  warning: 'text-amber-600',
}

export default function StatsCard({ label, value, sub, accent = 'default' }: StatsCardProps) {
  return (
    <div className="card px-5 py-4">
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">{label}</p>
      <p className={cn('text-2xl font-semibold', accents[accent])}>{value}</p>
      {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
    </div>
  )
}
