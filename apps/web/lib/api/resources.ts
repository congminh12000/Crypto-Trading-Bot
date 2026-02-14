import type { AlertItem, Bot, BotStateSnapshot, MarketSymbol, OrderSummary, PnlSummary, AdminHealth } from '@ctb/shared'
import { clientApiFetch } from '@/lib/api/client'

export async function getBots(accessToken?: string) {
  const response = await clientApiFetch<{ bots: Bot[]; snapshots: BotStateSnapshot[] }>('/v1/bots', {
    accessToken
  })
  return response.data
}

export async function getOrders(accessToken?: string) {
  const response = await clientApiFetch<{ orders: OrderSummary[] }>('/v1/orders', {
    accessToken
  })
  return response.data.orders
}

export async function getPnl(accessToken?: string) {
  const response = await clientApiFetch<PnlSummary>('/v1/pnl/summary', {
    accessToken
  })
  return response.data
}

export async function getAlerts(accessToken?: string) {
  const response = await clientApiFetch<{ alerts: AlertItem[] }>('/v1/alerts', {
    accessToken
  })
  return response.data.alerts
}

export async function getMarketSymbols(accessToken?: string) {
  const response = await clientApiFetch<{ symbols: MarketSymbol[] }>('/v1/market/symbols', {
    accessToken
  })
  return response.data.symbols
}

export async function getAdminHealth(accessToken?: string) {
  const response = await clientApiFetch<AdminHealth>('/v1/admin/system/health', {
    accessToken
  })
  return response.data
}
