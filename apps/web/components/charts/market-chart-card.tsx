'use client'

import { useMemo } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { TradingCandles } from '@/components/charts/trading-candles'
import { useRealtimeStream } from '@/hooks/use-realtime-stream'
import { generateCandles, generateTradeMarkers, withRealtimePrice } from '@/lib/charts'

export function MarketChartCard() {
  const realtime = useRealtimeStream('orders,pnl')

  const latestPrice = useMemo(() => {
    const marketTick = realtime.events.find((event) => event.eventType === 'market.tick')
    if (!marketTick || marketTick.eventType !== 'market.tick') {
      return Number.NaN
    }

    return Number(marketTick.price)
  }, [realtime.events])

  const candles = useMemo(() => withRealtimePrice(generateCandles(500), latestPrice), [latestPrice])
  const markers = useMemo(() => generateTradeMarkers(candles), [candles])

  return (
    <Card>
      <CardHeader>
        <CardTitle>BTCUSDT Trading View</CardTitle>
        <CardDescription>
          Candlestick + Volume + MA overlay + trade markers. Realtime feed: {realtime.connected ? 'connected' : 'degraded'}.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <TradingCandles candles={candles} markers={markers} />
      </CardContent>
    </Card>
  )
}
