import { z } from 'zod'

const logSchema = z.object({
  level: z.enum(['debug', 'info', 'warn', 'error']),
  message: z.string(),
  event: z.string(),
  requestId: z.string().optional(),
  traceId: z.string().optional(),
  context: z.record(z.unknown()).optional()
})

export type FrontendLog = z.infer<typeof logSchema>

export async function sendStructuredLog(log: FrontendLog) {
  const payload = logSchema.parse(log)

  await fetch('/api/logs', {
    method: 'POST',
    headers: {
      'content-type': 'application/json'
    },
    body: JSON.stringify(payload)
  })
}
