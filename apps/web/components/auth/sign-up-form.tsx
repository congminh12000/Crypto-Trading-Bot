'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { signUpAction } from '@/app/actions/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { signUpSchema, type SignUpInput } from '@/lib/schemas'

export function SignUpForm() {
  const router = useRouter()
  const [message, setMessage] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  const form = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: '',
      password: '',
      locale: 'vi'
    }
  })

  const onSubmit = form.handleSubmit((values) => {
    startTransition(async () => {
      const result = await signUpAction(values)
      if (!result.ok) {
        setMessage(result.message)
        return
      }

      setMessage('Account created successfully. Please sign in.')
      router.push('/sign-in')
    })
  })

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Create account</CardTitle>
        <CardDescription>Sign up to manage your bots and monitor portfolio health.</CardDescription>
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

          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="locale">
              Locale
            </label>
            <select
              className="h-10 w-full rounded-lg border border-border bg-card px-3"
              id="locale"
              {...form.register('locale')}
            >
              <option value="vi">Vietnamese</option>
              <option value="en">English</option>
            </select>
          </div>

          {message ? <p className="text-sm text-muted-foreground">{message}</p> : null}

          <Button className="w-full" disabled={isPending} type="submit">
            {isPending ? 'Creating...' : 'Create account'}
          </Button>

          <p className="text-xs text-muted-foreground">
            Already have an account?{' '}
            <Link className="text-primary underline-offset-4 hover:underline" href="/sign-in">
              Sign in
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  )
}
