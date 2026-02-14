'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { verifyTotpAction } from '@/app/actions/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { verifyTotpSchema, type VerifyTotpInput } from '@/lib/schemas'

export function VerifyTotpForm() {
  const router = useRouter()
  const [serverError, setServerError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  const form = useForm<VerifyTotpInput>({
    resolver: zodResolver(verifyTotpSchema),
    defaultValues: {
      code: '123456'
    }
  })

  const onSubmit = form.handleSubmit((values) => {
    startTransition(async () => {
      const result = await verifyTotpAction(values)
      if (!result.ok) {
        setServerError(result.message)
        return
      }

      const login = await signIn('credentials', {
        redirect: false,
        email: result.data.email,
        token: result.data.accessToken,
        refreshToken: result.data.refreshToken,
        role: result.data.email.includes('admin') ? 'admin' : 'user',
        locale: 'vi'
      })

      if (login?.error) {
        setServerError(login.error)
        return
      }

      router.push('/dashboard')
    })
  })

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Verify TOTP</CardTitle>
        <CardDescription>Enter your 6-digit verification code to complete login.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={onSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="code">
              TOTP code
            </label>
            <Input id="code" maxLength={6} {...form.register('code')} />
            <p className="text-xs text-danger">{form.formState.errors.code?.message}</p>
          </div>

          {serverError ? <p className="text-sm text-danger">{serverError}</p> : null}

          <Button className="w-full" disabled={isPending} type="submit">
            {isPending ? 'Verifying...' : 'Verify and continue'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
