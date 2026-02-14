import websocket from '@fastify/websocket'
import fp from 'fastify-plugin'
import type { InternalEvent } from '@ctb/shared'
import type { WebSocket } from 'ws'

export default fp(async (app) => {
  await app.register(websocket)

  const clients = new Set<WebSocket>()

  app.get('/stream', { websocket: true }, (socket) => {
    clients.add(socket)

    socket.on('close', () => {
      clients.delete(socket)
    })
  })

  app.decorate('pushRealtimeEvent', (event: InternalEvent) => {
    const payload = JSON.stringify(event)

    for (const client of clients) {
      if (client.readyState === 1) {
        client.send(payload)
      }
    }
  })
})
