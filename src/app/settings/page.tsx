import PageHeader from '@/components/layout/PageHeader'
import { users, teams } from '@/lib/data'
import Avatar from '@/components/ui/Avatar'

export default function SettingsPage() {
  return (
    <div>
      <PageHeader title="Settings" subtitle="Team and workspace configuration." />
      <div className="px-8 py-6 space-y-8 max-w-2xl">
        <div className="card">
          <div className="px-5 py-3 border-b border-gray-100">
            <h2 className="text-sm font-semibold text-gray-700">Team members</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {users.map((u) => (
              <div key={u.id} className="flex items-center justify-between px-5 py-3">
                <div className="flex items-center gap-3">
                  <Avatar user={u} size="md" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{u.name}</p>
                    <p className="text-xs text-gray-400">{u.email}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{u.role}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="px-5 py-3 border-b border-gray-100">
            <h2 className="text-sm font-semibold text-gray-700">Teams</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {teams.map((t) => (
              <div key={t.id} className="flex items-center justify-between px-5 py-3">
                <p className="text-sm font-medium text-gray-900">{t.name}</p>
                <p className="text-xs text-gray-500">{t.memberIds.length} members</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
