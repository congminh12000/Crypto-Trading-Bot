import type { DefaultSession, DefaultUser } from 'next-auth'
import type { SessionUser } from '@ctb/shared'

declare module 'next-auth' {
  interface Session {
    user: SessionUser
    accessToken?: string
    refreshToken?: string
  }

  interface User extends DefaultUser {
    role?: 'user' | 'admin'
    locale?: 'vi' | 'en'
    featureFlags?: string[]
    accessToken?: string
    refreshToken?: string
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    user?: SessionUser
    accessToken?: string
    refreshToken?: string
  }
}

declare module 'next/server' {
  interface NextRequest {
    auth?: DefaultSession
  }
}
