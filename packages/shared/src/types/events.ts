export type EventType =
  | 'market.tick'
  | 'bot.status.changed'
  | 'order.simulated.filled'
  | 'pnl.updated'
  | 'alert.created'
  | 'system.incident'

export type BaseEvent = {
  eventId: string
  eventType: EventType
  ts: number
}

export type MarketTickEvent = BaseEvent & {
  eventType: 'market.tick'
  symbol: string
  price: string
  source: 'binance-spot'
}

export type BotStatusChangedEvent = BaseEvent & {
  eventType: 'bot.status.changed'
  botId: string
  status: 'RUNNING' | 'PAUSED' | 'STOPPED' | 'ERROR'
  reason?: string
}

export type SimulatedOrderFilledEvent = BaseEvent & {
  eventType: 'order.simulated.filled'
  orderId: string
  botId: string
  symbol: string
  fillPrice: string
  fillQty: string
}

export type PnlUpdatedEvent = BaseEvent & {
  eventType: 'pnl.updated'
  userId: string
  totalPnl: string
}

export type AlertCreatedEvent = BaseEvent & {
  eventType: 'alert.created'
  alertId: string
  userId: string
  severity: 'INFO' | 'WARN' | 'CRITICAL'
  title: string
}

export type SystemIncidentEvent = BaseEvent & {
  eventType: 'system.incident'
  incidentId: string
  severity: 'P1' | 'P2' | 'P3'
  message: string
}

export type InternalEvent =
  | MarketTickEvent
  | BotStatusChangedEvent
  | SimulatedOrderFilledEvent
  | PnlUpdatedEvent
  | AlertCreatedEvent
  | SystemIncidentEvent
