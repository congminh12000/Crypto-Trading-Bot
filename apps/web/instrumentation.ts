import { registerOTel } from '@vercel/otel'
import * as Sentry from '@sentry/nextjs'

export function register() {
  registerOTel({ serviceName: 'ctb-web' })

  Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
    tracesSampleRate: 0.1,
    enabled: Boolean(process.env.NEXT_PUBLIC_SENTRY_DSN)
  })
}

export const onRequestError = Sentry.captureRequestError
