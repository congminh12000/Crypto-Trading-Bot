'use client'

import { useEffect, useRef } from 'react'

type TradingViewChartProps = {
  symbol?: string
  interval?: string
  theme?: 'dark' | 'light'
  locale?: string
  height?: number
}

export function TradingViewChart({
  symbol = 'BINANCE:BTCUSDT',
  interval = '60',
  theme = 'dark',
  locale = 'en',
  height = 445
}: TradingViewChartProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!containerRef.current) {
      return
    }

    containerRef.current.innerHTML = ''

    const widget = document.createElement('div')
    widget.className = 'tradingview-widget-container__widget'
    widget.style.height = `${height}px`
    widget.style.width = '100%'

    const script = document.createElement('script')
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js'
    script.type = 'text/javascript'
    script.async = true
    script.innerHTML = JSON.stringify({
      autosize: true,
      symbol,
      interval,
      timezone: 'Etc/UTC',
      theme,
      style: '1',
      locale,
      hide_top_toolbar: true,
      hide_legend: false,
      allow_symbol_change: true,
      save_image: false,
      calendar: false,
      support_host: 'https://www.tradingview.com'
    })

    containerRef.current.appendChild(widget)
    containerRef.current.appendChild(script)

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = ''
      }
    }
  }, [height, interval, locale, symbol, theme])

  return (
    <div className="tradingview-widget-container h-full w-full overflow-hidden rounded-md">
      <div className="h-full w-full" ref={containerRef} />
    </div>
  )
}
