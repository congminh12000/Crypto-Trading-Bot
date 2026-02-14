export type DashboardKpi = {
  label: string
  value: string
  hint: string
}

export type DashboardBotSnapshot = {
  name: string
  symbol: string
  strategy: 'GRID' | 'DCA'
  uptimePct: number
  pnlUsd: number
  status: 'RUNNING' | 'PAUSED'
}

export type DashboardMarketItem = {
  symbol: string
  price: number
  change24hPct: number
  volume24hM: number
}

export type DashboardOrderItem = {
  id: string
  botName: string
  side: 'BUY' | 'SELL'
  symbol: string
  filledPrice: number
  qty: number
  timestamp: string
}

export type DashboardAlertItem = {
  id: string
  severity: 'critical' | 'warning' | 'info'
  message: string
  createdAt: string
}

export const dashboardMockData: {
  kpis: DashboardKpi[]
  botSnapshots: DashboardBotSnapshot[]
  market: DashboardMarketItem[]
  recentOrders: DashboardOrderItem[]
  alerts: DashboardAlertItem[]
} = {
  kpis: [
    { label: 'Active bots', value: '7 / 10', hint: 'User quota' },
    { label: 'Total PnL', value: '+$1,284.22', hint: '7 days paper trading' },
    { label: 'Win rate', value: '64.8%', hint: 'Last 120 fills' },
    { label: 'Decision latency p95', value: '214ms', hint: 'Target < 250ms' }
  ],
  botSnapshots: [
    { name: 'BTC Grid Alpha', symbol: 'BTCUSDT', strategy: 'GRID', uptimePct: 99.7, pnlUsd: 421.4, status: 'RUNNING' },
    { name: 'ETH DCA Core', symbol: 'ETHUSDT', strategy: 'DCA', uptimePct: 99.2, pnlUsd: 312.9, status: 'RUNNING' },
    { name: 'SOL Grid Fast', symbol: 'SOLUSDT', strategy: 'GRID', uptimePct: 98.8, pnlUsd: 188.2, status: 'RUNNING' },
    { name: 'XRP DCA Swing', symbol: 'XRPUSDT', strategy: 'DCA', uptimePct: 95.1, pnlUsd: -42.7, status: 'PAUSED' }
  ],
  market: [
    { symbol: 'BTCUSDT', price: 68450.25, change24hPct: 2.14, volume24hM: 982.1 },
    { symbol: 'ETHUSDT', price: 3521.72, change24hPct: 1.06, volume24hM: 540.6 },
    { symbol: 'SOLUSDT', price: 161.44, change24hPct: -0.82, volume24hM: 271.3 },
    { symbol: 'BNBUSDT', price: 594.88, change24hPct: 0.55, volume24hM: 190.4 }
  ],
  recentOrders: [
    { id: 'SIM-9012', botName: 'BTC Grid Alpha', side: 'SELL', symbol: 'BTCUSDT', filledPrice: 68580.1, qty: 0.0021, timestamp: '10:24:11' },
    { id: 'SIM-9011', botName: 'ETH DCA Core', side: 'BUY', symbol: 'ETHUSDT', filledPrice: 3502.8, qty: 0.12, timestamp: '10:23:46' },
    { id: 'SIM-9009', botName: 'SOL Grid Fast', side: 'SELL', symbol: 'SOLUSDT', filledPrice: 162.04, qty: 3.4, timestamp: '10:22:13' },
    { id: 'SIM-9008', botName: 'BTC Grid Alpha', side: 'BUY', symbol: 'BTCUSDT', filledPrice: 68220.4, qty: 0.0023, timestamp: '10:20:39' }
  ],
  alerts: [
    { id: 'ALT-221', severity: 'warning', message: 'XRP DCA Swing reached max safety orders.', createdAt: '2 min ago' },
    { id: 'ALT-220', severity: 'info', message: 'ETH DCA Core take-profit executed.', createdAt: '8 min ago' },
    { id: 'ALT-219', severity: 'critical', message: 'Market data reconnect happened on BTCUSDT.', createdAt: '15 min ago' }
  ]
}
