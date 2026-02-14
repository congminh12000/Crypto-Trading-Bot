import type { CandlePoint, TradeMarker } from '@ctb/shared'

export function generateCandles(size = 500, seed = 48250): CandlePoint[] {
  const points: CandlePoint[] = []
  let price = seed
  const start = Math.floor(Date.now() / 1000) - size * 60

  for (let index = 0; index < size; index++) {
    const drift = (Math.random() - 0.5) * 45
    const open = price
    const close = Math.max(1, open + drift)
    const high = Math.max(open, close) + Math.random() * 15
    const low = Math.min(open, close) - Math.random() * 15
    const volume = 40 + Math.random() * 120

    points.push({
      time: start + index * 60,
      open,
      high,
      low,
      close,
      volume
    })

    price = close
  }

  return points
}

export function generateTradeMarkers(candles: CandlePoint[]): TradeMarker[] {
  if (candles.length < 10) {
    return []
  }

  const markers: TradeMarker[] = []

  for (let index = 20; index < candles.length; index += 60) {
    const candle = candles[index]
    markers.push({
      time: candle.time,
      side: index % 120 === 0 ? 'BUY' : 'SELL',
      price: candle.close,
      qty: Number((0.001 + Math.random() * 0.003).toFixed(6)),
      orderId: `sim-${index}`
    })
  }

  return markers
}

export function withRealtimePrice(candles: CandlePoint[], latestPrice: number): CandlePoint[] {
  if (!Number.isFinite(latestPrice) || candles.length === 0) {
    return candles
  }

  const next = [...candles]
  const last = next[next.length - 1]
  const updated: CandlePoint = {
    ...last,
    close: latestPrice,
    high: Math.max(last.high, latestPrice),
    low: Math.min(last.low, latestPrice),
    volume: last.volume + Math.random() * 12
  }

  next[next.length - 1] = updated
  return next
}
