import { NextResponse } from 'next/server'
import { z } from 'zod'

const payloadSchema = z.object({
  level: z.enum(['debug', 'info', 'warn', 'error']),
  message: z.string(),
  event: z.string(),
  requestId: z.string().optional(),
  traceId: z.string().optional(),
  context: z.record(z.unknown()).optional()
})

const SAMPLE_RATE = 0.4

export async function POST(request: Request) {
  const random = Math.random()
  if (random > SAMPLE_RATE) {
    return NextResponse.json({ accepted: true })
  }

  const body = await request.json()
  const parsed = payloadSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json({ accepted: false }, { status: 400 })
  }

  console.log(
    JSON.stringify({
      ts: new Date().toISOString(),
      source: 'web-client',
      ...parsed.data
    })
  )

  return NextResponse.json({ accepted: true })
}
