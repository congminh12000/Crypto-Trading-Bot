import cors from '@fastify/cors'
import helmet from '@fastify/helmet'
import rateLimit from '@fastify/rate-limit'
import fp from 'fastify-plugin'

export default fp(async (app) => {
  await app.register(cors, {
    origin: true,
    credentials: true
  })

  await app.register(helmet)

  await app.register(rateLimit, {
    global: true,
    max: 120,
    timeWindow: '1 minute'
  })
})
