export const queryKeys = {
  bots: (userId: string, filters = 'all') => ['bots', userId, filters] as const,
  orders: (userId: string, filters = 'all') => ['orders', userId, filters] as const,
  pnl: (userId: string, timeframe = '24h') => ['pnl', userId, timeframe] as const,
  alerts: (userId: string) => ['alerts', userId] as const,
  health: ['health'] as const
}
