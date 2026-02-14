export type WalletBalance = {
  asset: string
  label: string
  reserved: string
  available: string
  usd: string
}

export const terminalNavItems = ['Trading', 'Bots', 'Bot Analytics', 'Portfolio', 'My exchanges'] as const

export const walletBalances: WalletBalance[] = [
  {
    asset: 'BTC',
    label: 'Bitcoin',
    reserved: '--',
    available: '1.000000',
    usd: '69,537.77'
  },
  {
    asset: 'USDT',
    label: 'Tether USDT',
    reserved: '--',
    available: '10,000.00',
    usd: '10,064.00'
  }
]

export const timeframes = ['3m', '1m', '7d', '3d', '1d', '6h', '1h'] as const

export const terminalTicker = {
  open: '68,860.60',
  high: '69,138.39',
  low: '68,768.59',
  close: '68,995.64',
  change: '+158.80',
  changePct: '+0.23%',
  volume: '72'
} as const
