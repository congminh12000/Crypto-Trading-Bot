'use client'

import { useQuery } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import type { AlertItem, Bot, BotStateSnapshot, PnlSummary, AdminHealth } from '@ctb/shared'
import { KpiCard } from '@/components/layout/kpi-card'
import { PnlAreaChart } from '@/components/charts/pnl-area-chart'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getAdminHealth, getAlerts, getBots, getPnl } from '@/lib/api/resources'
import { queryKeys } from '@/lib/query/keys'
import { formatUsd } from '@/lib/utils'

type OverviewClientProps = {
  initial: {
    bots: { bots: Bot[]; snapshots: BotStateSnapshot[] }
    pnl: PnlSummary
    alerts: AlertItem[]
    health: AdminHealth
  }
}

export function OverviewClient({ initial }: OverviewClientProps) {
  const { data: session } = useSession()
  const userId = session?.user.id ?? 'anonymous'

  const botsQuery = useQuery({
    queryKey: queryKeys.bots(userId),
    queryFn: () => getBots(session?.accessToken),
    initialData: initial.bots
  })

  const pnlQuery = useQuery({
    queryKey: queryKeys.pnl(userId),
    queryFn: () => getPnl(session?.accessToken),
    initialData: initial.pnl
  })

  const alertsQuery = useQuery({
    queryKey: queryKeys.alerts(userId),
    queryFn: () => getAlerts(session?.accessToken),
    initialData: initial.alerts
  })

  const healthQuery = useQuery({
    queryKey: queryKeys.health,
    queryFn: () => getAdminHealth(session?.accessToken),
    initialData: initial.health
  })

  const activeBots = botsQuery.data.bots.filter((bot) => bot.status === 'RUNNING').length

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Active bots" value={`${activeBots}`} hint="capacity / 10,000" delay={0} />
        <KpiCard label="Total PnL" value={formatUsd(pnlQuery.data.totalPnl)} hint="24h paper trading" delay={0.03} />
        <KpiCard label="Tick -> decision p95" value="212ms" hint="target < 250ms" delay={0.06} />
        <KpiCard label="Open alerts" value={`${alertsQuery.data.length}`} hint="critical + warn" delay={0.09} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>PnL trend</CardTitle>
            <CardDescription>Area chart rendered with Recharts (shadcn chart style).</CardDescription>
          </CardHeader>
          <CardContent>
            <PnlAreaChart value={Number(pnlQuery.data.totalPnl)} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System status</CardTitle>
            <CardDescription>Realtime operational checks.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>API: {healthQuery.data.status}</p>
            <p>NATS: {healthQuery.data.nats}</p>
            <p>Redis: {healthQuery.data.redis}</p>
            <p>DB: {healthQuery.data.db}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
