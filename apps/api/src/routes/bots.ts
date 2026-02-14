import { z } from 'zod'
import type { FastifyPluginAsync } from 'fastify'
import type { CreateBotRequest } from '@ctb/shared'
import { store } from '../services/store'
import { replyOk } from '../utils/http'

const createBotSchema = z.object({
  kind: z.enum(['GRID', 'DCA']),
  name: z.string().min(3),
  config: z.record(z.unknown())
})

const patchBotSchema = z.object({
  name: z.string().min(3).optional(),
  status: z.enum(['RUNNING', 'PAUSED', 'STOPPED', 'ERROR']).optional()
})

export const botRoutes: FastifyPluginAsync = async (app) => {
  app.post('/', async (request, reply) => {
    const userId = request.actorId ?? 'usr_demo_01'
    const input = createBotSchema.parse(request.body) as CreateBotRequest

    try {
      const bot = store.createBot(userId, input)

      app.pushRealtimeEvent({
        eventId: crypto.randomUUID(),
        eventType: 'bot.status.changed',
        botId: bot.id,
        status: bot.status,
        ts: Date.now(),
        reason: 'created'
      })

      return reply.status(201).send({
        data: { bot },
        requestId: request.id,
        ts: new Date().toISOString()
      })
    } catch (error) {
      if (error instanceof Error && error.message === 'BOT_QUOTA_EXCEEDED') {
        return reply.status(409).send({
          message: 'Bot quota exceeded (max 10/user)'
        })
      }

      throw error
    }
  })

  app.get('/', async (request, reply) => {
    const userId = request.actorId ?? 'usr_demo_01'
    return replyOk(request, reply, store.listBots(userId))
  })

  app.patch('/:botId', async (request, reply) => {
    const userId = request.actorId ?? 'usr_demo_01'
    const { botId } = request.params as { botId: string }
    const patch = patchBotSchema.parse(request.body)

    const bot = store.updateBot(userId, botId, patch)
    if (!bot) {
      return reply.status(404).send({ message: 'Bot not found' })
    }

    app.pushRealtimeEvent({
      eventId: crypto.randomUUID(),
      eventType: 'bot.status.changed',
      botId: bot.id,
      status: bot.status,
      ts: Date.now(),
      reason: 'updated'
    })

    return replyOk(request, reply, { bot })
  })

  app.post('/:botId/pause', async (request, reply) => {
    const userId = request.actorId ?? 'usr_demo_01'
    const { botId } = request.params as { botId: string }
    const bot = store.updateBot(userId, botId, { status: 'PAUSED' })

    if (!bot) {
      return reply.status(404).send({ message: 'Bot not found' })
    }

    app.pushRealtimeEvent({
      eventId: crypto.randomUUID(),
      eventType: 'bot.status.changed',
      botId: bot.id,
      status: bot.status,
      ts: Date.now(),
      reason: 'paused'
    })

    return replyOk(request, reply, { bot })
  })

  app.post('/:botId/resume', async (request, reply) => {
    const userId = request.actorId ?? 'usr_demo_01'
    const { botId } = request.params as { botId: string }
    const bot = store.updateBot(userId, botId, { status: 'RUNNING' })

    if (!bot) {
      return reply.status(404).send({ message: 'Bot not found' })
    }

    app.pushRealtimeEvent({
      eventId: crypto.randomUUID(),
      eventType: 'bot.status.changed',
      botId: bot.id,
      status: bot.status,
      ts: Date.now(),
      reason: 'resumed'
    })

    return replyOk(request, reply, { bot })
  })
}
