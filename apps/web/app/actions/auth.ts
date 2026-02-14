'use server'

import { cookies } from 'next/headers'
import { signInSchema, signUpSchema, verifyTotpSchema, type SignInInput, type SignUpInput, type VerifyTotpInput } from '@/lib/schemas'
import { serverApiFetch } from '@/lib/api/server'
import type { ActionResult } from '@/lib/actions'

type LoginChallenge = {
  challengeId: string
  requiresTotp: boolean
}

type TokenPair = {
  accessToken: string
  refreshToken: string
}

const CHALLENGE_COOKIE = 'ctb.login.challenge'

export async function signUpAction(input: SignUpInput): Promise<ActionResult<{ email: string }>> {
  const parsed = signUpSchema.safeParse(input)
  if (!parsed.success) {
    return {
      ok: false,
      message: 'Invalid sign-up payload',
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string>
    }
  }

  try {
    await serverApiFetch<{ userId: string; email: string }>('/v1/auth/register', {
      method: 'POST',
      body: parsed.data
    })

    return {
      ok: true,
      data: {
        email: parsed.data.email
      }
    }
  } catch {
    return {
      ok: false,
      message: 'Failed to create account'
    }
  }
}

export async function requestTotpAction(input: SignInInput): Promise<ActionResult<{ challengeId: string; email: string }>> {
  const parsed = signInSchema.safeParse(input)
  if (!parsed.success) {
    return {
      ok: false,
      message: 'Invalid sign-in payload',
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string>
    }
  }

  try {
    const login = await serverApiFetch<LoginChallenge>('/v1/auth/login', {
      method: 'POST',
      body: parsed.data
    })

    const cookieStore = await cookies()
    cookieStore.set(
      CHALLENGE_COOKIE,
      JSON.stringify({
        challengeId: login.data.challengeId,
        email: parsed.data.email
      }),
      {
        httpOnly: true,
        path: '/',
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 5 * 60
      }
    )

    return {
      ok: true,
      data: {
        challengeId: login.data.challengeId,
        email: parsed.data.email
      }
    }
  } catch {
    return {
      ok: false,
      message: 'Invalid credentials or login service unavailable'
    }
  }
}

export async function verifyTotpAction(input: VerifyTotpInput): Promise<ActionResult<{ email: string; accessToken: string; refreshToken: string }>> {
  const parsed = verifyTotpSchema.safeParse(input)
  if (!parsed.success) {
    return {
      ok: false,
      message: 'Invalid verification code',
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string>
    }
  }

  const cookieStore = await cookies()
  const challengeCookie = cookieStore.get(CHALLENGE_COOKIE)?.value
  if (!challengeCookie) {
    return {
      ok: false,
      message: 'Login challenge expired. Please sign in again.'
    }
  }

  let challengeData: { challengeId: string; email: string }
  try {
    challengeData = JSON.parse(challengeCookie) as { challengeId: string; email: string }
  } catch {
    return {
      ok: false,
      message: 'Challenge payload is invalid. Please sign in again.'
    }
  }

  try {
    const result = await serverApiFetch<TokenPair>('/v1/auth/totp/verify', {
      method: 'POST',
      body: {
        challengeId: challengeData.challengeId,
        code: parsed.data.code
      }
    })

    cookieStore.delete(CHALLENGE_COOKIE)

    return {
      ok: true,
      data: {
        email: challengeData.email,
        accessToken: result.data.accessToken,
        refreshToken: result.data.refreshToken
      }
    }
  } catch {
    return {
      ok: false,
      message: 'TOTP verification failed'
    }
  }
}
