import type { AlertItem, AdminHealth, Bot, BotStateSnapshot, PnlSummary } from '@ctb/shared'
import { serverApiFetch } from '@/lib/api/server'

export async function getOverviewBootstrap(accessToken?: string) {
  const [bots, pnl, alerts, health] = await Promise.all([
    serverApiFetch<{ bots: Bot[]; snapshots: BotStateSnapshot[] }>('/v1/bots', { accessToken }),
    serverApiFetch<PnlSummary>('/v1/pnl/summary', { accessToken }),
    serverApiFetch<{ alerts: AlertItem[] }>('/v1/alerts', { accessToken }),
    serverApiFetch<AdminHealth>('/v1/admin/system/health', { accessToken })
  ])

  return {
    bots: bots.data,
    pnl: pnl.data,
    alerts: alerts.data.alerts,
    health: health.data
  }
}
