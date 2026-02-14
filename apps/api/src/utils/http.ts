import type { FastifyReply, FastifyRequest } from 'fastify'

export function replyOk<T>(request: FastifyRequest, reply: FastifyReply, data: T) {
  return reply.send({
    data,
    requestId: request.id,
    ts: new Date().toISOString()
  })
}
