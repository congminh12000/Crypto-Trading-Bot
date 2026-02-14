import type { FastifyPluginAsync } from 'fastify'
import { store } from '../services/store'
import { replyOk } from '../utils/http'

export const marketRoutes: FastifyPluginAsync = async (app) => {
  app.get('/symbols', async (request, reply) => {
    return replyOk(request, reply, {
      symbols: store.listSymbols()
    })
  })
}
