export const env = {
  appName: 'Crypto Trading Bot',
  apiBaseUrl: process.env.API_BASE_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8080',
  wsBaseUrl: process.env.NEXT_PUBLIC_WS_BASE_URL ?? 'ws://localhost:8080',
  sseBaseUrl: process.env.NEXT_PUBLIC_SSE_BASE_URL ?? process.env.API_BASE_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8080',
  streamTransport: process.env.NEXT_PUBLIC_STREAM_TRANSPORT ?? 'auto',
  sentryDsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  otelEnabled: process.env.NEXT_PUBLIC_OTEL_ENABLED === 'true'
}
