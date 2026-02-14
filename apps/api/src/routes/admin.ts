import type { FastifyPluginAsync } from 'fastify'
import { store } from '../services/store'
import { replyOk } from '../utils/http'

export const adminRoutes: FastifyPluginAsync = async (app) => {
  app.post('/bots/pause-all', async (request, reply) => {
    const demoUserId = request.actorId ?? 'usr_demo_01'
    const bots = store.listBots(demoUserId).bots

    for (const bot of bots) {
      store.updateBot(demoUserId, bot.id, { status: 'PAUSED' })
      app.pushRealtimeEvent({
        eventId: crypto.randomUUID(),
        eventType: 'bot.status.changed',
        botId: bot.id,
        status: 'PAUSED',
        ts: Date.now(),
        reason: 'admin_pause_all'
      })
    }

    return replyOk(request, reply, {
      pausedBots: bots.length
    })
  })

  app.get('/system/health', async (request, reply) => {
    return replyOk(request, reply, store.getAdminHealth(app.bootTime))
  })
}
