import { z } from 'zod'

export const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
})

export const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  locale: z.enum(['vi', 'en'])
})

export const verifyTotpSchema = z.object({
  code: z.string().length(6)
})

export const gridBotSchema = z.object({
  kind: z.literal('GRID'),
  name: z.string().min(3),
  symbol: z.string().min(3),
  lowerPrice: z.string().min(1),
  upperPrice: z.string().min(1),
  gridLevels: z.coerce.number().int().min(2),
  quotePerGrid: z.string().min(1),
  takeProfitPct: z.string().optional(),
  stopLossPct: z.string().optional()
})

export const dcaBotSchema = z.object({
  kind: z.literal('DCA'),
  name: z.string().min(3),
  symbol: z.string().min(3),
  baseOrderQuote: z.string().min(1),
  safetyOrderQuote: z.string().min(1),
  maxSafetyOrders: z.coerce.number().int().min(0),
  priceDeviationPct: z.string().min(1),
  volumeScale: z.string().min(1),
  stepScale: z.string().min(1),
  takeProfitPct: z.string().min(1),
  stopLossPct: z.string().optional()
})

export const createBotSchema = z.union([gridBotSchema, dcaBotSchema])

export type SignInInput = z.infer<typeof signInSchema>
export type SignUpInput = z.infer<typeof signUpSchema>
export type VerifyTotpInput = z.infer<typeof verifyTotpSchema>
export type CreateBotInput = z.infer<typeof createBotSchema>
