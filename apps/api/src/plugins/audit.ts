import fp from 'fastify-plugin'

export default fp(async (app) => {
  app.addHook('onResponse', async (request, reply) => {
    app.log.info(
      {
        event: 'audit.http',
        requestId: request.id,
        actorId: request.actorId ?? 'anonymous',
        method: request.method,
        path: request.url,
        statusCode: reply.statusCode,
        latencyMs: reply.elapsedTime
      },
      'http_audit'
    )
  })
})
