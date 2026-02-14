import { env } from '@/lib/env'
import { sendStructuredLog } from '@/lib/logger'

export function logClientSpan(name: string, durationMs: number, meta?: Record<string, unknown>) {
  if (!env.otelEnabled) {
    return
  }

  void sendStructuredLog({
    level: 'info',
    event: 'frontend.span',
    message: name,
    context: {
      durationMs,
      ...meta
    }
  })
}
