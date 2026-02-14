import type { FastifyPluginAsync } from 'fastify'
import { store } from '../services/store'
import { replyOk } from '../utils/http'

export const pnlRoutes: FastifyPluginAsync = async (app) => {
  app.get('/summary', async (request, reply) => {
    return replyOk(request, reply, store.getPnlSummary())
  })
}
