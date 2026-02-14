import { nanoid } from 'nanoid'
import type {
  AdminHealth,
  AlertItem,
  Bot,
  BotStateSnapshot,
  CreateBotRequest,
  MarketSymbol,
  OrderSummary,
  PnlSummary
} from '@ctb/shared'

type User = {
  id: string
  email: string
  passwordHash: string
  locale: 'vi' | 'en'
}

type TotpChallenge = {
  id: string
  userId: string
  expiresAt: number
  verified: boolean
}

const users = new Map<string, User>()
const usersByEmail = new Map<string, User>()
const challenges = new Map<string, TotpChallenge>()
const bots = new Map<string, Bot>()
const snapshots = new Map<string, BotStateSnapshot>()

const orders: OrderSummary[] = [
  {
    id: 'ord_demo_01',
    botId: 'bot_demo_01',
    symbol: 'BTCUSDT',
    side: 'BUY',
    type: 'LIMIT',
    price: '48250.10',
    qty: '0.002',
    status: 'FILLED',
    createdAt: new Date(Date.now() - 60000).toISOString()
  }
]

const alerts: AlertItem[] = [
  {
    id: 'alt_demo_01',
    userId: 'system',
    severity: 'INFO',
    title: 'System initialized',
    message: 'All services are healthy in local development mode.',
    createdAt: new Date().toISOString()
  }
]

const symbols: MarketSymbol[] = [
  { symbol: 'BTCUSDT', baseAsset: 'BTC', quoteAsset: 'USDT', status: 'TRADING' },
  { symbol: 'ETHUSDT', baseAsset: 'ETH', quoteAsset: 'USDT', status: 'TRADING' },
  { symbol: 'SOLUSDT', baseAsset: 'SOL', quoteAsset: 'USDT', status: 'TRADING' }
]

function nowISO() {
  return new Date().toISOString()
}

export const store = {
  registerUser(input: { email: string; passwordHash: string; locale: 'vi' | 'en' }) {
    if (usersByEmail.has(input.email)) {
      throw new Error('EMAIL_EXISTS')
    }

    const user: User = {
      id: nanoid(),
      email: input.email,
      passwordHash: input.passwordHash,
      locale: input.locale
    }

    users.set(user.id, user)
    usersByEmail.set(user.email, user)

    return user
  },

  getUserByEmail(email: string) {
    return usersByEmail.get(email)
  },

  getUserById(id: string) {
    return users.get(id)
  },

  createTotpChallenge(userId: string) {
    const challenge: TotpChallenge = {
      id: nanoid(),
      userId,
      expiresAt: Date.now() + 5 * 60 * 1000,
      verified: false
    }

    challenges.set(challenge.id, challenge)
    return challenge
  },

  verifyTotpChallenge(challengeId: string) {
    const challenge = challenges.get(challengeId)
    if (!challenge || challenge.expiresAt < Date.now()) {
      return null
    }

    challenge.verified = true
    return challenge
  },

  createBot(userId: string, input: CreateBotRequest): Bot {
    const userBots = Array.from(bots.values()).filter((bot) => bot.userId === userId)
    if (userBots.length >= 10) {
      throw new Error('BOT_QUOTA_EXCEEDED')
    }

    const symbol = 'symbol' in input.config ? input.config.symbol : 'BTCUSDT'

    const bot: Bot = {
      id: nanoid(),
      userId,
      name: input.name,
      kind: input.kind,
      status: 'RUNNING',
      symbol,
      createdAt: nowISO(),
      updatedAt: nowISO()
    }

    bots.set(bot.id, bot)
    snapshots.set(bot.id, {
      botId: bot.id,
      status: bot.status,
      pnl: '0.00',
      lastPrice: '0.00',
      updatedAt: nowISO()
    })

    return bot
  },

  listBots(userId: string) {
    const items = Array.from(bots.values()).filter((bot) => bot.userId === userId)
    const states = items
      .map((bot) => snapshots.get(bot.id))
      .filter((value): value is BotStateSnapshot => Boolean(value))

    return {
      bots: items,
      snapshots: states
    }
  },

  updateBot(userId: string, botId: string, patch: Partial<Pick<Bot, 'name' | 'status'>>) {
    const bot = bots.get(botId)

    if (!bot || bot.userId !== userId) {
      return null
    }

    const next: Bot = {
      ...bot,
      ...patch,
      updatedAt: nowISO()
    }

    bots.set(botId, next)
    snapshots.set(botId, {
      botId,
      status: next.status,
      pnl: snapshots.get(botId)?.pnl ?? '0.00',
      lastPrice: snapshots.get(botId)?.lastPrice ?? '0.00',
      updatedAt: nowISO()
    })

    return next
  },

  listOrders() {
    return orders
  },

  listSymbols() {
    return symbols
  },

  getPnlSummary(): PnlSummary {
    return {
      realizedPnl: '102.24',
      unrealizedPnl: '43.60',
      totalPnl: '145.84',
      updatedAt: nowISO()
    }
  },

  listAlerts() {
    return alerts
  },

  getAdminHealth(startTime: number): AdminHealth {
    return {
      status: 'OK',
      apiUptimeSec: Math.floor((Date.now() - startTime) / 1000),
      nats: 'UP',
      redis: 'UP',
      db: 'UP'
    }
  },

  seedDemoUser() {
    const email = 'demo@ctb.local'
    if (usersByEmail.has(email)) {
      return usersByEmail.get(email)!
    }

    const user: User = {
      id: 'usr_demo_01',
      email,
      passwordHash: '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
      locale: 'vi'
    }

    users.set(user.id, user)
    usersByEmail.set(user.email, user)

    const bot: Bot = {
      id: 'bot_demo_01',
      userId: user.id,
      name: 'BTC Grid Morning',
      kind: 'GRID',
      status: 'RUNNING',
      symbol: 'BTCUSDT',
      createdAt: nowISO(),
      updatedAt: nowISO()
    }

    bots.set(bot.id, bot)
    snapshots.set(bot.id, {
      botId: bot.id,
      status: bot.status,
      pnl: '54.23',
      lastPrice: '48250.10',
      updatedAt: nowISO()
    })

    return user
  }
}
