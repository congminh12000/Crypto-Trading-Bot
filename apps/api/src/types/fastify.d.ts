import type { InternalEvent } from '@ctb/shared'

declare module 'fastify' {
  interface FastifyRequest {
    actorId?: string
  }

  interface FastifyInstance {
    bootTime: number
    pushRealtimeEvent: (event: InternalEvent) => void
  }
}
