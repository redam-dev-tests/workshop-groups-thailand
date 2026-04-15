import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { PriorityBadge, StatusBadge, TagBadge } from '@/components/ui/Badge'
import Avatar from '@/components/ui/Avatar'

describe('PriorityBadge', () => {
  it('renders critical badge', () => {
    render(<PriorityBadge priority="critical" />)
    expect(screen.getByText('Critical')).toBeInTheDocument()
  })

  it('renders all priority levels', () => {
    const { rerender } = render(<PriorityBadge priority="high" />)
    expect(screen.getByText('High')).toBeInTheDocument()
    rerender(<PriorityBadge priority="medium" />)
    expect(screen.getByText('Medium')).toBeInTheDocument()
    rerender(<PriorityBadge priority="low" />)
    expect(screen.getByText('Low')).toBeInTheDocument()
  })
})

describe('StatusBadge', () => {
  it('renders in-progress status', () => {
    render(<StatusBadge status="in-progress" />)
    expect(screen.getByText('In progress')).toBeInTheDocument()
  })

  it.todo('applies correct colour class for each status')
})

describe('TagBadge', () => {
  it('renders tag text', () => {
    render(<TagBadge tag="security" />)
    expect(screen.getByText('security')).toBeInTheDocument()
  })
})

describe('Avatar', () => {
  const user = { avatarInitials: 'AB', name: 'Anna Berger' }

  it('renders initials', () => {
    render(<Avatar user={user} />)
    expect(screen.getByText('AB')).toBeInTheDocument()
  })

  it('sets title to user name for accessibility', () => {
    render(<Avatar user={user} />)
    expect(screen.getByTitle('Anna Berger')).toBeInTheDocument()
  })

  it.todo('applies correct size class for each size prop')
})
