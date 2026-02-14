import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import { z } from 'zod'
import type { SessionUser } from '@ctb/shared'

const authSecret =
  process.env.AUTH_SECRET ??
  process.env.NEXTAUTH_SECRET ??
  (process.env.NODE_ENV === 'development' ? 'ctb-dev-auth-secret-change-in-prod' : undefined)

if (!authSecret) {
  throw new Error('Missing AUTH_SECRET or NEXTAUTH_SECRET in production environment')
}

const credentialsSchema = z.object({
  email: z.string().email(),
  token: z.string().min(10),
  refreshToken: z.string().min(10),
  role: z.enum(['user', 'admin']).default('user'),
  locale: z.enum(['vi', 'en']).default('vi')
})

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: authSecret,
  trustHost: true,
  session: {
    strategy: 'jwt',
    maxAge: 60 * 60,
    updateAge: 5 * 60
  },
  pages: {
    signIn: '/sign-in'
  },
  providers: [
    Credentials({
      id: 'credentials',
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        token: { label: 'Access Token', type: 'text' },
        refreshToken: { label: 'Refresh Token', type: 'text' },
        role: { label: 'Role', type: 'text' },
        locale: { label: 'Locale', type: 'text' }
      },
      authorize: async (rawCredentials) => {
        const parsed = credentialsSchema.safeParse(rawCredentials)
        if (!parsed.success) {
          return null
        }

        const credentials = parsed.data

        const user: SessionUser = {
          id: credentials.email,
          email: credentials.email,
          role: credentials.role,
          locale: credentials.locale,
          featureFlags: ['dashboard:v1', 'realtime:v1']
        }

        return {
          id: user.id,
          email: user.email,
          role: user.role,
          locale: user.locale,
          featureFlags: user.featureFlags,
          accessToken: credentials.token,
          refreshToken: credentials.refreshToken
        } as never
      }
    })
  ],
  callbacks: {
    jwt: async ({ token, user }) => {
      if (user) {
        token.user = {
          id: user.id,
          email: user.email ?? '',
          role: (user as { role: 'user' | 'admin' }).role,
          locale: (user as { locale: 'vi' | 'en' }).locale,
          featureFlags: (user as { featureFlags: string[] }).featureFlags
        }
        token.accessToken = (user as { accessToken: string }).accessToken
        token.refreshToken = (user as { refreshToken: string }).refreshToken
      }

      return token
    },
    session: async ({ session, token }) => {
      if (token.user) {
        session.user = token.user as typeof session.user
      }
      session.accessToken = token.accessToken as string
      session.refreshToken = token.refreshToken as string
      return session
    },
    authorized: async ({ auth: authContext, request }) => {
      const pathname = request.nextUrl.pathname
      const isAuthRoute = pathname.startsWith('/sign-in') || pathname.startsWith('/sign-up') || pathname.startsWith('/verify-totp')
      const isProtected =
        pathname.startsWith('/dashboard') ||
        pathname.startsWith('/overview') ||
        pathname.startsWith('/bots') ||
        pathname.startsWith('/market') ||
        pathname.startsWith('/orders') ||
        pathname.startsWith('/pnl') ||
        pathname.startsWith('/alerts') ||
        pathname.startsWith('/admin')

      if (isAuthRoute) {
        return true
      }

      if (isProtected && !authContext?.user) {
        return false
      }

      if (pathname.startsWith('/admin') && authContext?.user?.role !== 'admin') {
        return Response.redirect(new URL('/dashboard', request.nextUrl))
      }

      return true
    }
  }
})
