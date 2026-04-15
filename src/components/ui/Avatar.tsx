import { cn } from '@/lib/utils'
import type { User } from '@/types'

const colors = [
  'bg-purple-100 text-purple-700',
  'bg-blue-100 text-blue-700',
  'bg-emerald-100 text-emerald-700',
  'bg-amber-100 text-amber-700',
  'bg-pink-100 text-pink-700',
  'bg-indigo-100 text-indigo-700',
]

function colorForInitials(initials: string): string {
  const code = initials.charCodeAt(0) + initials.charCodeAt(1)
  return colors[code % colors.length] ?? colors[0]!
}

interface AvatarProps {
  user: Pick<User, 'avatarInitials' | 'name'>
  size?: 'sm' | 'md' | 'lg'
}

const sizes = { sm: 'w-6 h-6 text-xs', md: 'w-8 h-8 text-sm', lg: 'w-10 h-10 text-base' }

export default function Avatar({ user, size = 'md' }: AvatarProps) {
  return (
    <div
      className={cn(
        'rounded-full flex items-center justify-center font-semibold shrink-0',
        sizes[size],
        colorForInitials(user.avatarInitials)
      )}
      title={user.name}
    >
      {user.avatarInitials}
    </div>
  )
}
