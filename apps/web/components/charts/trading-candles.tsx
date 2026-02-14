'use client'

import { useEffect, useMemo, useRef } from 'react'
import {
  createChart,
  ColorType,
  CrosshairMode,
  CandlestickSeries,
  HistogramSeries,
  LineSeries,
  createSeriesMarkers,
  type IChartApi
} from 'lightweight-charts'
import type { CandlePoint, TradeMarker } from '@ctb/shared'

type TradingCandlesProps = {
  candles: CandlePoint[]
  markers: TradeMarker[]
  height?: number
  variant?: 'default' | 'terminal'
}

export function TradingCandles({ candles, markers, height = 420, variant = 'default' }: TradingCandlesProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const chartRef = useRef<IChartApi | null>(null)

  const maValues = useMemo(() => {
    const window = 20
    return candles.map((_, index) => {
      if (index < window) {
        return null
      }

      let sum = 0
      for (let offset = index - window + 1; offset <= index; offset++) {
        sum += candles[offset].close
      }

      return {
        time: candles[index].time,
        value: sum / window
      }
    }).filter((value): value is { time: number; value: number } => Boolean(value))
  }, [candles])

  useEffect(() => {
    if (!containerRef.current) {
      return
    }

    const isTerminal = variant === 'terminal'
    const chart = createChart(containerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: 'transparent' },
        textColor: isTerminal ? '#9AA2C3' : '#4B5563'
      },
      rightPriceScale: {
        borderVisible: false
      },
      grid: {
        vertLines: { color: isTerminal ? 'rgba(67, 74, 120, 0.55)' : 'rgba(148, 163, 184, 0.12)' },
        horzLines: { color: isTerminal ? 'rgba(67, 74, 120, 0.55)' : 'rgba(148, 163, 184, 0.12)' }
      },
      crosshair: {
        mode: CrosshairMode.Normal,
        vertLine: { color: isTerminal ? '#6670A8' : '#94A3B8' },
        horzLine: { color: isTerminal ? '#6670A8' : '#94A3B8' }
      },
      width: containerRef.current.clientWidth,
      height
    })

    chartRef.current = chart

    const candlestickSeries = chart.addSeries(CandlestickSeries, {
      upColor: isTerminal ? '#14C7C3' : '#0B8B66',
      downColor: isTerminal ? '#E05D6F' : '#B42318',
      borderVisible: false,
      wickUpColor: isTerminal ? '#14C7C3' : '#0B8B66',
      wickDownColor: isTerminal ? '#E05D6F' : '#B42318'
    })

    candlestickSeries.setData(
      candles.map((candle) => ({
        time: candle.time as never,
        open: candle.open,
        high: candle.high,
        low: candle.low,
        close: candle.close
      }))
    )

    createSeriesMarkers(candlestickSeries, 
      markers.map((marker) => ({
        time: marker.time as never,
        position: marker.side === 'BUY' ? 'belowBar' : 'aboveBar',
        color: marker.side === 'BUY' ? (isTerminal ? '#14C7C3' : '#0B8B66') : isTerminal ? '#E05D6F' : '#B42318',
        shape: marker.side === 'BUY' ? 'arrowUp' : 'arrowDown',
        text: `${marker.side} ${marker.qty}`
      }))
    )

    const volumeSeries = chart.addSeries(HistogramSeries, {
      priceFormat: { type: 'volume' },
      priceScaleId: '',
      color: isTerminal ? 'rgba(20, 199, 195, 0.35)' : 'rgba(15, 118, 110, 0.35)'
    })

    volumeSeries.priceScale().applyOptions({
      scaleMargins: {
        top: 0.8,
        bottom: 0
      }
    })

    volumeSeries.setData(
      candles.map((candle) => ({
        time: candle.time as never,
        value: candle.volume,
        color: candle.close >= candle.open ? (isTerminal ? 'rgba(20, 199, 195, 0.45)' : 'rgba(11, 139, 102, 0.5)') : isTerminal ? 'rgba(224, 93, 111, 0.45)' : 'rgba(180, 35, 24, 0.5)'
      }))
    )

    const maSeries = chart.addSeries(LineSeries, {
      color: isTerminal ? '#6F86FF' : '#0A84FF',
      lineWidth: 2
    })
    maSeries.setData(maValues.map((point) => ({ time: point.time as never, value: point.value })))

    chart.timeScale().fitContent()

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        chart.applyOptions({ width: entry.contentRect.width })
      }
    })

    observer.observe(containerRef.current)

    return () => {
      observer.disconnect()
      chart.remove()
      chartRef.current = null
    }
  }, [candles, markers, maValues, height, variant])

  return <div className="w-full" ref={containerRef} />
}
