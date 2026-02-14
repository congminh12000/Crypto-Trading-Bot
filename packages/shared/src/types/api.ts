import type { Bot, BotStateSnapshot, CreateBotRequest } from './bot'

export type AuthRegisterRequest = {
  email: string
  password: string
  locale: 'vi' | 'en'
}

export type AuthLoginRequest = {
  email: string
  password: string
}

export type TotpVerifyRequest = {
  challengeId: string
  code: string
}

export type AuthTokens = {
  accessToken: string
  refreshToken: string
}

export type MarketSymbol = {
  symbol: string
  baseAsset: string
  quoteAsset: string
  status: 'TRADING' | 'HALTED'
}

export type OrderSummary = {
  id: string
  botId: string
  symbol: string
  side: 'BUY' | 'SELL'
  type: 'LIMIT' | 'MARKET'
  price: string
  qty: string
  status: 'NEW' | 'PARTIALLY_FILLED' | 'FILLED' | 'CANCELED'
  createdAt: string
}

export type PnlSummary = {
  realizedPnl: string
  unrealizedPnl: string
  totalPnl: string
  updatedAt: string
}

export type AlertItem = {
  id: string
  userId: string
  severity: 'INFO' | 'WARN' | 'CRITICAL'
  title: string
  message: string
  createdAt: string
  readAt?: string
}

export type AdminHealth = {
  status: 'OK' | 'DEGRADED' | 'DOWN'
  apiUptimeSec: number
  nats: 'UP' | 'DOWN'
  redis: 'UP' | 'DOWN'
  db: 'UP' | 'DOWN'
}

export type ApiResponse<T> = {
  data: T
  requestId: string
  ts: string
}

export type BotsResponse = {
  bots: Bot[]
  snapshots: BotStateSnapshot[]
}

export type CreateBotResponse = {
  bot: Bot
}

export type PauseResumeResponse = {
  bot: Bot
}

export type ListOrdersResponse = {
  orders: OrderSummary[]
}

export type ListAlertsResponse = {
  alerts: AlertItem[]
}

export type CreateBotInput = CreateBotRequest
