'use client'

import { useEffect } from 'react'
import * as Sentry from '@sentry/nextjs'
import { Button } from '@/components/ui/button'

export default function GlobalError({
  error,
  reset
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    Sentry.captureException(error)
  }, [error])

  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen flex-col items-center justify-center gap-3 p-6 text-center">
          <h2 className="font-heading text-2xl font-semibold">Critical render failure</h2>
          <p className="max-w-md text-sm text-muted-foreground">
            A fatal app-level error was captured. Please retry. If this keeps happening, contact support.
          </p>
          <Button onClick={reset} type="button">
            Retry
          </Button>
        </div>
      </body>
    </html>
  )
}
