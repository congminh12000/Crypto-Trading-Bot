import { auth } from '@/auth'
import { can, type Action } from '@/lib/policy'

export async function requireSession() {
  const session = await auth()
  if (!session?.user) {
    throw new Error('UNAUTHENTICATED')
  }
  return session
}

export async function requireAbility(action: Action, context?: { ownerId?: string; resourceState?: 'RUNNING' | 'PAUSED' | 'STOPPED' | 'ERROR'; featureFlags?: string[] }) {
  const session = await requireSession()
  const allowed = can(session.user, action, {
    role: session.user.role,
    ownerId: context?.ownerId,
    resourceState: context?.resourceState,
    featureFlags: context?.featureFlags
  })

  if (!allowed) {
    throw new Error('FORBIDDEN')
  }

  return session
}
