import Link from 'next/link'
import { SignInForm } from '@/components/auth/sign-in-form'

export default function SignInPage() {
  return (
    <div className="space-y-4">
      <SignInForm />
      <p className="text-center text-sm text-muted-foreground">
        Need an account?{' '}
        <Link className="text-primary underline-offset-4 hover:underline" href="/sign-up">
          Sign up
        </Link>
      </p>
    </div>
  )
}
