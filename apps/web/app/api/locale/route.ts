import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { z } from 'zod'

const localeSchema = z.object({
  locale: z.enum(['vi', 'en'])
})

export async function POST(request: Request) {
  const payload = localeSchema.parse(await request.json())
  const cookieStore = await cookies()

  cookieStore.set('locale', payload.locale, {
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 365
  })

  return NextResponse.json({ ok: true })
}
