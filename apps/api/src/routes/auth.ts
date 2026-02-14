import { z } from 'zod'
import type { FastifyPluginAsync } from 'fastify'
import { comparePassword, hashPassword, signAccessToken, signRefreshToken } from '../services/auth'
import { store } from '../services/store'
import { replyOk } from '../utils/http'

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  locale: z.enum(['vi', 'en']).default('vi')
})

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
})

const totpSchema = z.object({
  challengeId: z.string().min(4),
  code: z.string().length(6)
})

export const authRoutes: FastifyPluginAsync = async (app) => {
  app.post('/register', async (request, reply) => {
    const input = registerSchema.parse(request.body)
    const passwordHash = await hashPassword(input.password)

    try {
      const user = store.registerUser({
        email: input.email,
        passwordHash,
        locale: input.locale
      })

      return replyOk(request, reply, {
        userId: user.id,
        email: user.email
      })
    } catch (error) {
      if (error instanceof Error && error.message === 'EMAIL_EXISTS') {
        return reply.status(409).send({
          message: 'Email already exists'
        })
      }

      throw error
    }
  })

  app.post('/login', async (request, reply) => {
    const input = loginSchema.parse(request.body)
    const user = store.getUserByEmail(input.email)

    if (!user) {
      return reply.status(401).send({ message: 'Invalid credentials' })
    }

    const isMatch = await comparePassword(input.password, user.passwordHash)
    if (!isMatch) {
      return reply.status(401).send({ message: 'Invalid credentials' })
    }

    const challenge = store.createTotpChallenge(user.id)

    return replyOk(request, reply, {
      challengeId: challenge.id,
      requiresTotp: true
    })
  })

  app.post('/totp/verify', async (request, reply) => {
    const input = totpSchema.parse(request.body)

    // Phase 1 MVP paper mode: static code for local/dev until 2FA secret flow is integrated.
    if (input.code !== '123456') {
      return reply.status(401).send({ message: 'Invalid TOTP code' })
    }

    const challenge = store.verifyTotpChallenge(input.challengeId)
    if (!challenge) {
      return reply.status(401).send({ message: 'Challenge expired or invalid' })
    }

    const accessToken = signAccessToken(challenge.userId)
    const refreshToken = signRefreshToken(challenge.userId)

    return replyOk(request, reply, {
      accessToken,
      refreshToken
    })
  })
}
