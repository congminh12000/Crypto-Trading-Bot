'use client'

import { useEffect, useMemo, useRef } from 'react'
import type { InternalEvent } from '@ctb/shared'
import { env } from '@/lib/env'
import { useRealtimeStore } from '@/lib/stores/realtime-store'

type StreamState = {
  connected: boolean
  transport: 'ws' | 'sse' | 'none'
  events: InternalEvent[]
}

const THROTTLE_MS = 250

export function useRealtimeStream(channels = 'bots,orders,pnl,alerts') {
  const connected = useRealtimeStore((state) => state.connected)
  const transport = useRealtimeStore((state) => state.transport)
  const events = useRealtimeStore((state) => state.events)
  const setConnection = useRealtimeStore((state) => state.setConnection)
  const pushRealtimeEvent = useRealtimeStore((state) => state.pushEvent)
  const resetConnection = useRealtimeStore((state) => state.resetConnection)

  const lastUpdatedRef = useRef<number>(0)

  const wsUrl = useMemo(() => {
    return `${env.wsBaseUrl}/stream?channels=${channels}`
  }, [channels])

  const sseUrl = useMemo(() => {
    return `${env.sseBaseUrl}/stream/sse?channels=${channels}`
  }, [channels])

  useEffect(() => {
    let ws: WebSocket | null = null
    let eventSource: EventSource | null = null
    let reconnectTimer: ReturnType<typeof setTimeout> | null = null
    let closed = false
    let wsConnectedAtLeastOnce = false

    const preferredTransport = env.streamTransport === 'ws' || env.streamTransport === 'sse' ? env.streamTransport : 'auto'

    const pushEvent = (rawEvent: string) => {
      try {
        const now = Date.now()
        if (now - lastUpdatedRef.current < THROTTLE_MS) {
          return
        }

        lastUpdatedRef.current = now
        const event = JSON.parse(rawEvent) as InternalEvent

        pushRealtimeEvent(event)
      } catch {
        // Ignore malformed event payload.
      }
    }

    const setDisconnected = () => {
      resetConnection()
    }

    const scheduleReconnect = (ms: number, reconnect: () => void) => {
      if (closed || reconnectTimer) {
        return
      }

      reconnectTimer = setTimeout(() => {
        reconnectTimer = null
        reconnect()
      }, ms)
    }

    const connectSse = () => {
      if (closed || preferredTransport === 'ws') {
        return
      }

      eventSource?.close()
      eventSource = new EventSource(sseUrl)

      eventSource.onopen = () => {
        setConnection(true, 'sse')
      }

      eventSource.onmessage = (message) => {
        pushEvent(message.data)
      }

      eventSource.onerror = () => {
        eventSource?.close()
        eventSource = null
        setDisconnected()
        scheduleReconnect(2_000, connectSse)
      }
    }

    const connectWs = () => {
      if (closed || preferredTransport === 'sse') {
        return
      }

      ws?.close()
      ws = new WebSocket(wsUrl)

      ws.onopen = () => {
        wsConnectedAtLeastOnce = true
        setConnection(true, 'ws')
      }

      ws.onclose = () => {
        ws = null
        setDisconnected()

        if (!wsConnectedAtLeastOnce && preferredTransport === 'auto') {
          connectSse()
          return
        }

        scheduleReconnect(1_000, connectWs)
      }

      ws.onerror = () => {
        ws?.close()
      }

      ws.onmessage = (message) => {
        pushEvent(message.data)
      }
    }

    if (preferredTransport === 'sse') {
      connectSse()
    } else {
      connectWs()
    }

    return () => {
      closed = true

      if (reconnectTimer) {
        clearTimeout(reconnectTimer)
      }

      ws?.close()
      eventSource?.close()
    }
  }, [wsUrl, sseUrl, setConnection, pushRealtimeEvent, resetConnection])

  const state: StreamState = { connected, transport, events }
  return state
}
