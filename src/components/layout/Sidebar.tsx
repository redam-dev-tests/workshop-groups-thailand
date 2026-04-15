'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { projects } from '@/lib/data'

const navItems = [
  { href: '/',          label: 'Dashboard' },
  { href: '/board',     label: 'Board' },
  { href: '/projects',  label: 'Projects' },
  { href: '/search',    label: 'Search' },
  { href: '/settings',  label: 'Settings' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-60 shrink-0 h-full bg-white border-r border-gray-200 flex flex-col">
      <div className="h-14 flex items-center px-5 border-b border-gray-200">
        <span className="font-semibold text-gray-900 tracking-tight">TaskFlow</span>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="px-3 py-1 text-xs font-medium text-gray-400 uppercase tracking-wider mb-1">Navigation</p>
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors',
              pathname === item.href
                ? 'bg-brand-50 text-brand-700 font-medium'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            )}
          >
            {item.label}
          </Link>
        ))}

        <div className="pt-4">
          <p className="px-3 py-1 text-xs font-medium text-gray-400 uppercase tracking-wider mb-1">Projects</p>
          {projects.map((p) => (
            <Link
              key={p.id}
              href={`/projects/${p.id}`}
              className={cn(
                'flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors',
                pathname === `/projects/${p.id}`
                  ? 'bg-brand-50 text-brand-700 font-medium'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              )}
            >
              <span className="text-xs font-mono bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">{p.key}</span>
              {p.name}
            </Link>
          ))}
        </div>
      </nav>

      <div className="p-3 border-t border-gray-200">
        <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100 cursor-pointer">
          <div className="w-7 h-7 rounded-full bg-brand-100 flex items-center justify-center text-xs font-semibold text-brand-700">AB</div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">Anna Berger</p>
            <p className="text-xs text-gray-400 truncate">admin</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
