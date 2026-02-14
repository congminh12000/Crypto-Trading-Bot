import fp from 'fastify-plugin'
import jwt from 'jsonwebtoken'
import { env } from '../config/env'

export default fp(async (app) => {
  app.addHook('preHandler', async (request) => {
    const authorization = request.headers.authorization
    if (!authorization?.startsWith('Bearer ')) {
      return
    }

    const token = authorization.slice('Bearer '.length)

    try {
      const payload = jwt.verify(token, env.jwtAccessSecret) as { sub?: string }
      request.actorId = payload.sub
    } catch {
      request.actorId = undefined
    }
  })
})
