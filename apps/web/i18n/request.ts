import { cookies } from 'next/headers'
import { getRequestConfig } from 'next-intl/server'

const SUPPORTED_LOCALES = ['vi', 'en'] as const
type SupportedLocale = (typeof SUPPORTED_LOCALES)[number]

function isSupportedLocale(locale: string): locale is SupportedLocale {
  return SUPPORTED_LOCALES.includes(locale as SupportedLocale)
}

export default getRequestConfig(async () => {
  const cookieStore = await cookies()
  const requested = cookieStore.get('locale')?.value ?? 'vi'
  const locale: SupportedLocale = isSupportedLocale(requested) ? requested : 'vi'

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default
  }
})
