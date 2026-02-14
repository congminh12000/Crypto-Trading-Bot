import { headers } from 'next/headers'
import { env } from '@/lib/env'
import type { ApiFetchOptions, ApiResult } from '@/lib/api/types'

export async function serverApiFetch<T>(path: string, options: ApiFetchOptions = {}) {
  const requestHeaders = await headers()
  const requestId = requestHeaders.get('x-request-id') ?? crypto.randomUUID()

  const response = await fetch(`${env.apiBaseUrl}${path}`, {
    method: options.method ?? 'GET',
    headers: {
      'content-type': 'application/json',
      'x-request-id': options.requestId ?? requestId,
      ...(options.accessToken ? { authorization: `Bearer ${options.accessToken}` } : {})
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
    cache: 'no-store'
  })

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`)
  }

  return (await response.json()) as ApiResult<T>
}
