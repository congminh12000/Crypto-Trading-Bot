'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { signInSchema, type SignInInput } from '@/lib/schemas'

const DEMO_USER = {
  email: 'demo@ctb.local',
  password: 'password123'
}

export function SignInForm() {
  const [serverError, setServerError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const form = useForm<SignInInput>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: 'demo@ctb.local',
      password: 'password123'
    }
  })

  const onSubmit = form.handleSubmit((values) => {
    setServerError(null)

    startTransition(async () => {
      const isValidDemoUser = values.email === DEMO_USER.email && values.password === DEMO_USER.password
      if (!isValidDemoUser) {
        setServerError('Sai thong tin dang nhap. Dung tai khoan demo ben duoi.')
        return
      }

      const login = await signIn('credentials', {
        redirect: false,
        email: values.email,
        token: 'fake-access-token-user-role',
        refreshToken: 'fake-refresh-token-user-role',
        role: 'user',
        locale: 'vi'
      })

      if (login?.error) {
        setServerError('Khong the tao phien dang nhap. Vui long thu lai.')
        return
      }

      router.push('/dashboard')
      router.refresh()
    })
  })

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Dang nhap</CardTitle>
        <CardDescription>Dang nhap bang tai khoan demo role user.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={onSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="email">
              Email
            </label>
            <Input id="email" {...form.register('email')} />
            <p className="text-xs text-danger">{form.formState.errors.email?.message}</p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="password">
              Password
            </label>
            <Input id="password" type="password" {...form.register('password')} />
            <p className="text-xs text-danger">{form.formState.errors.password?.message}</p>
          </div>

          <div className="rounded-lg border border-border bg-muted/40 p-3 text-xs text-muted-foreground">
            <p>Email demo: {DEMO_USER.email}</p>
            <p>Password demo: {DEMO_USER.password}</p>
          </div>

          {serverError ? <p className="text-sm text-danger">{serverError}</p> : null}

          <Button className="w-full" disabled={isPending} type="submit">
            {isPending ? 'Dang xu ly...' : 'Dang nhap vao Dashboard'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
