import * as Sentry from '@sentry/nextjs'
import { env } from '@/lib/env'
import { logClientSpan } from '@/lib/otel'

export function register() {
  Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
    tracesSampleRate: 0.1,
    enabled: Boolean(process.env.NEXT_PUBLIC_SENTRY_DSN)
  })

  if (!env.otelEnabled) {
    return
  }

  if (typeof performance !== 'undefined') {
    const mark = performance.now()
    logClientSpan('client.instrumentation.ready', mark)
  }
}

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart
