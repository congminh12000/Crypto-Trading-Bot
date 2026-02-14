export type UserRole = 'user' | 'admin'

export type SessionUser = {
  id: string
  email: string
  role: UserRole
  locale: 'vi' | 'en'
  featureFlags: string[]
}

export type AbilityContext = {
  role: UserRole
  ownerId?: string
  resourceState?: 'RUNNING' | 'PAUSED' | 'STOPPED' | 'ERROR'
  featureFlags?: string[]
}

export type CandlePoint = {
  time: number
  open: number
  high: number
  low: number
  close: number
  volume: number
}

export type TradeMarker = {
  time: number
  side: 'BUY' | 'SELL'
  price: number
  qty: number
  orderId: string
}
