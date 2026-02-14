import fp from 'fastify-plugin'

type CacheEntry = {
  statusCode: number
  payload: unknown
  createdAt: number
}

const cache = new Map<string, CacheEntry>()
const TTL = 5 * 60 * 1000

export default fp(async (app) => {
  app.addHook('onRequest', async (request, reply) => {
    if (request.method !== 'POST') {
      return
    }

    const key = request.headers['x-idempotency-key']
    if (!key || Array.isArray(key)) {
      return
    }

    const cacheKey = `${request.routeOptions.url ?? request.url}:${key}`
    const item = cache.get(cacheKey)
    if (!item) {
      return
    }

    if (Date.now() - item.createdAt > TTL) {
      cache.delete(cacheKey)
      return
    }

    reply.code(item.statusCode).send(item.payload)
  })

  app.addHook('onSend', async (request, reply, payload) => {
    if (request.method !== 'POST') {
      return payload
    }

    const key = request.headers['x-idempotency-key']
    if (!key || Array.isArray(key)) {
      return payload
    }

    const cacheKey = `${request.routeOptions.url ?? request.url}:${key}`
    cache.set(cacheKey, {
      statusCode: reply.statusCode,
      payload,
      createdAt: Date.now()
    })

    return payload
  })
})
