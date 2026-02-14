import type { ApiResponse } from '@ctb/shared'

export type HttpMethod = 'GET' | 'POST' | 'PATCH'

export type ApiFetchOptions = {
  method?: HttpMethod
  accessToken?: string
  body?: unknown
  requestId?: string
}

export type ApiResult<T> = ApiResponse<T>
