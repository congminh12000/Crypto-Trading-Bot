import { describe, expect, it } from 'vitest'
import { can } from '@/lib/policy'

const user = {
  id: 'usr_1',
  email: 'user@example.com',
  role: 'user' as const,
  locale: 'vi' as const,
  featureFlags: ['dashboard:v1']
}

const admin = {
  id: 'adm_1',
  email: 'admin@example.com',
  role: 'admin' as const,
  locale: 'vi' as const,
  featureFlags: ['dashboard:v1']
}

describe('policy', () => {
  it('allows user own resources', () => {
    expect(can(user, 'bot.pause', { role: 'user', ownerId: 'usr_1', featureFlags: ['dashboard:v1'] })).toBe(true)
  })

  it('blocks user from admin actions', () => {
    expect(can(user, 'admin.pauseAll', { role: 'user' })).toBe(false)
  })

  it('allows admin bypass', () => {
    expect(can(admin, 'admin.pauseAll', { role: 'admin' })).toBe(true)
  })
})
