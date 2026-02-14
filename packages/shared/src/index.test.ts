import { describe, expect, it } from 'vitest'
import type { BotKind, BotStatus } from './types/bot'

describe('shared contracts', () => {
  it('exposes expected bot enums in type space', () => {
    const kind: BotKind = 'GRID'
    const status: BotStatus = 'RUNNING'

    expect(kind).toBe('GRID')
    expect(status).toBe('RUNNING')
  })
})
