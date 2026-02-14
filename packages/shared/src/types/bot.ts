export type BotKind = 'GRID' | 'DCA'

export type BotStatus = 'RUNNING' | 'PAUSED' | 'STOPPED' | 'ERROR'

export type GridConfig = {
  symbol: string
  lowerPrice: string
  upperPrice: string
  gridLevels: number
  quotePerGrid: string
  takeProfitPct?: string
  stopLossPct?: string
}

export type DcaConfig = {
  symbol: string
  baseOrderQuote: string
  safetyOrderQuote: string
  maxSafetyOrders: number
  priceDeviationPct: string
  volumeScale: string
  stepScale: string
  takeProfitPct: string
  stopLossPct?: string
}

export type CreateBotRequest = {
  kind: BotKind
  name: string
  config: GridConfig | DcaConfig
}

export type Bot = {
  id: string
  userId: string
  name: string
  kind: BotKind
  status: BotStatus
  symbol: string
  createdAt: string
  updatedAt: string
}

export type BotStateSnapshot = {
  botId: string
  status: BotStatus
  pnl: string
  lastPrice: string
  updatedAt: string
}
