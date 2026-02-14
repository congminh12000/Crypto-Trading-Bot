'use server'

import type { Bot } from '@ctb/shared'
import { revalidatePath } from 'next/cache'
import type { ActionResult } from '@/lib/actions'
import { serverApiFetch } from '@/lib/api/server'
import { requireAbility } from '@/lib/auth/guards'
import { createBotSchema, type CreateBotInput } from '@/lib/schemas'

export async function createBotAction(input: CreateBotInput): Promise<ActionResult<{ bot: Bot }>> {
  const parsed = createBotSchema.safeParse(input)
  if (!parsed.success) {
    return {
      ok: false,
      message: 'Invalid bot configuration',
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string>
    }
  }

  try {
    const session = await requireAbility('bot.create', { ownerId: undefined, featureFlags: ['dashboard:v1'] })

    const payload =
      parsed.data.kind === 'GRID'
        ? {
            kind: 'GRID',
            name: parsed.data.name,
            config: {
              symbol: parsed.data.symbol,
              lowerPrice: parsed.data.lowerPrice,
              upperPrice: parsed.data.upperPrice,
              gridLevels: parsed.data.gridLevels,
              quotePerGrid: parsed.data.quotePerGrid,
              takeProfitPct: parsed.data.takeProfitPct,
              stopLossPct: parsed.data.stopLossPct
            }
          }
        : {
            kind: 'DCA',
            name: parsed.data.name,
            config: {
              symbol: parsed.data.symbol,
              baseOrderQuote: parsed.data.baseOrderQuote,
              safetyOrderQuote: parsed.data.safetyOrderQuote,
              maxSafetyOrders: parsed.data.maxSafetyOrders,
              priceDeviationPct: parsed.data.priceDeviationPct,
              volumeScale: parsed.data.volumeScale,
              stepScale: parsed.data.stepScale,
              takeProfitPct: parsed.data.takeProfitPct,
              stopLossPct: parsed.data.stopLossPct
            }
          }

    const result = await serverApiFetch<{ bot: Bot }>('/v1/bots', {
      method: 'POST',
      accessToken: session.accessToken,
      body: payload
    })

    revalidatePath('/bots')

    return {
      ok: true,
      data: result.data
    }
  } catch {
    return {
      ok: false,
      message: 'Unable to create bot'
    }
  }
}

export async function pauseBotAction(botId: string): Promise<ActionResult<{ botId: string }>> {
  try {
    const session = await requireAbility('bot.pause', { featureFlags: ['dashboard:v1'] })

    await serverApiFetch<{ bot: Bot }>(`/v1/bots/${botId}/pause`, {
      method: 'POST',
      accessToken: session.accessToken
    })

    revalidatePath('/bots')

    return {
      ok: true,
      data: { botId }
    }
  } catch {
    return {
      ok: false,
      message: 'Unable to pause bot'
    }
  }
}

export async function resumeBotAction(botId: string): Promise<ActionResult<{ botId: string }>> {
  try {
    const session = await requireAbility('bot.resume', { featureFlags: ['dashboard:v1'] })

    await serverApiFetch<{ bot: Bot }>(`/v1/bots/${botId}/resume`, {
      method: 'POST',
      accessToken: session.accessToken
    })

    revalidatePath('/bots')

    return {
      ok: true,
      data: { botId }
    }
  } catch {
    return {
      ok: false,
      message: 'Unable to resume bot'
    }
  }
}

export async function pauseAllBotsAction(): Promise<ActionResult<{ pausedBots: number }>> {
  try {
    const session = await requireAbility('admin.pauseAll', { featureFlags: ['dashboard:v1'] })

    const result = await serverApiFetch<{ pausedBots: number }>('/v1/admin/bots/pause-all', {
      method: 'POST',
      accessToken: session.accessToken
    })

    revalidatePath('/bots')
    revalidatePath('/admin')

    return {
      ok: true,
      data: result.data
    }
  } catch {
    return {
      ok: false,
      message: 'Unable to pause all bots'
    }
  }
}
