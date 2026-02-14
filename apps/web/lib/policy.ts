import type { AbilityContext, SessionUser } from '@ctb/shared'

export type Action =
  | 'bot.create'
  | 'bot.pause'
  | 'bot.resume'
  | 'bot.read'
  | 'order.read'
  | 'pnl.read'
  | 'alert.read'
  | 'admin.health.read'
  | 'admin.pauseAll'

export function can(user: SessionUser | null | undefined, action: Action, context?: AbilityContext) {
  if (!user) {
    return false
  }

  if (user.role === 'admin') {
    return true
  }

  if (context?.featureFlags && context.featureFlags.length > 0) {
    const allAvailable = context.featureFlags.every((flag) => user.featureFlags.includes(flag))
    if (!allAvailable) {
      return false
    }
  }

  if (action === 'admin.health.read' || action === 'admin.pauseAll') {
    return false
  }

  if (context?.ownerId && context.ownerId !== user.id) {
    return false
  }

  if (action === 'bot.resume' && context?.resourceState === 'STOPPED') {
    return false
  }

  return true
}
