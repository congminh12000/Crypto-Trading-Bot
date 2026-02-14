'use client'

import { useQuery } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import { PnlAreaChart } from '@/components/charts/pnl-area-chart'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getPnl } from '@/lib/api/resources'
import { queryKeys } from '@/lib/query/keys'
import { formatUsd } from '@/lib/utils'

export function PnlClientPage() {
  const { data: session } = useSession()
  const userId = session?.user.id ?? 'anonymous'

  const pnl = useQuery({
    queryKey: queryKeys.pnl(userId),
    queryFn: () => getPnl(session?.accessToken)
  })

  return (
    <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
      <Card>
        <CardHeader>
          <CardTitle>PnL analytics</CardTitle>
          <CardDescription>Performance chart and trajectory.</CardDescription>
        </CardHeader>
        <CardContent>
          <PnlAreaChart value={Number(pnl.data?.totalPnl ?? 0)} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Summary</CardTitle>
          <CardDescription>Realized / Unrealized split.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p>Realized: {formatUsd(pnl.data?.realizedPnl ?? 0)}</p>
          <p>Unrealized: {formatUsd(pnl.data?.unrealizedPnl ?? 0)}</p>
          <p>Total: {formatUsd(pnl.data?.totalPnl ?? 0)}</p>
        </CardContent>
      </Card>
    </div>
  )
}
