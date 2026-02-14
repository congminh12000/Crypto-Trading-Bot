import Fastify from 'fastify'
import securityPlugin from './plugins/security'
import idempotencyPlugin from './plugins/idempotency'
import auditPlugin from './plugins/audit'
import authContextPlugin from './plugins/auth-context'
import websocketHubPlugin from './plugins/websocket-hub'
import { authRoutes } from './routes/auth'
import { marketRoutes } from './routes/market'
import { botRoutes } from './routes/bots'
import { orderRoutes } from './routes/orders'
import { pnlRoutes } from './routes/pnl'
import { alertRoutes } from './routes/alerts'
import { adminRoutes } from './routes/admin'
import { store } from './services/store'

export async function buildApp() {
  const app = Fastify({
    logger: {
      level: process.env.NODE_ENV === 'production' ? 'info' : 'debug'
    }
  })

  app.decorate('bootTime', Date.now())

  await app.register(securityPlugin)
  await app.register(idempotencyPlugin)
  await app.register(authContextPlugin)
  await app.register(websocketHubPlugin)
  await app.register(auditPlugin)

  app.get('/healthz', async () => ({ ok: true }))
  app.get('/metrics', async (_, reply) => {
    const uptimeSec = Math.floor((Date.now() - app.bootTime) / 1000)
    const payload = [
      '# HELP ctb_api_uptime_seconds API process uptime in seconds',
      '# TYPE ctb_api_uptime_seconds gauge',
      `ctb_api_uptime_seconds ${uptimeSec}`
    ].join('\n')

    return reply.type('text/plain; version=0.0.4').send(payload)
  })

  await app.register(async (v1) => {
    await v1.register(authRoutes, { prefix: '/auth' })
    await v1.register(marketRoutes, { prefix: '/market' })
    await v1.register(botRoutes, { prefix: '/bots' })
    await v1.register(orderRoutes, { prefix: '/orders' })
    await v1.register(pnlRoutes, { prefix: '/pnl' })
    await v1.register(alertRoutes, { prefix: '/alerts' })
    await v1.register(adminRoutes, { prefix: '/admin' })
  }, { prefix: '/v1' })

  store.seedDemoUser()

  return app
}
