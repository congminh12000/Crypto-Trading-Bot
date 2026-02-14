'use client'

import { useRouter } from 'next/navigation'
import { useLocale } from 'next-intl'
import { useTransition } from 'react'
import { Button } from '@/components/ui/button'

export function LanguageToggle() {
  const locale = useLocale()
  const router = useRouter()
  const [pending, startTransition] = useTransition()

  const updateLocale = (nextLocale: 'vi' | 'en') => {
    startTransition(async () => {
      await fetch('/api/locale', {
        method: 'POST',
        headers: {
          'content-type': 'application/json'
        },
        body: JSON.stringify({ locale: nextLocale })
      })

      router.refresh()
    })
  }

  return (
    <div className="inline-flex rounded-lg border border-border bg-card p-1">
      <Button
        size="sm"
        variant={locale === 'vi' ? 'default' : 'ghost'}
        onClick={() => updateLocale('vi')}
        type="button"
        disabled={pending}
      >
        VI
      </Button>
      <Button
        size="sm"
        variant={locale === 'en' ? 'default' : 'ghost'}
        onClick={() => updateLocale('en')}
        type="button"
        disabled={pending}
      >
        EN
      </Button>
    </div>
  )
}
