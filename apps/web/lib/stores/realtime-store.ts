import { create } from 'zustand'
import type { InternalEvent } from '@ctb/shared'

type RealtimeTransport = 'ws' | 'sse' | 'none'

type RealtimeStore = {
  connected: boolean
  transport: RealtimeTransport
  events: InternalEvent[]
  setConnection: (connected: boolean, transport: RealtimeTransport) => void
  pushEvent: (event: InternalEvent) => void
  resetConnection: () => void
}

const MAX_EVENTS = 200

export const useRealtimeStore = create<RealtimeStore>((set) => ({
  connected: false,
  transport: 'none',
  events: [],
  setConnection: (connected, transport) => {
    set({ connected, transport })
  },
  pushEvent: (event) => {
    set((state) => ({
      events: [event, ...state.events].slice(0, MAX_EVENTS)
    }))
  },
  resetConnection: () => {
    set({ connected: false, transport: 'none' })
  }
}))
