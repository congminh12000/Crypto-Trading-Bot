import type { FastifyPluginAsync } from 'fastify'
import { store } from '../services/store'
import { replyOk } from '../utils/http'

export const orderRoutes: FastifyPluginAsync = async (app) => {
  app.get('/', async (request, reply) => {
    return replyOk(request, reply, {
      orders: store.listOrders()
    })
  })
}
