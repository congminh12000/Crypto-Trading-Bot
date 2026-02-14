'use client'

import { useQuery } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import { MarketChartCard } from '@/components/charts/market-chart-card'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getMarketSymbols } from '@/lib/api/resources'

export function MarketClientPage() {
  const { data: session } = useSession()
  const symbols = useQuery({
    queryKey: ['market', 'symbols'],
    queryFn: () => getMarketSymbols(session?.accessToken)
  })

  return (
    <div className="space-y-4">
      <MarketChartCard />

      <Card>
        <CardHeader>
          <CardTitle>Tradable symbols</CardTitle>
          <CardDescription>Fetched from backend market endpoint.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {(symbols.data ?? []).map((symbol) => (
            <span className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium" key={symbol.symbol}>
              {symbol.symbol}
            </span>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
