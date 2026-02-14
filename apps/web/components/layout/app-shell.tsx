'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { Activity, Bell, ChartNoAxesCombined, LayoutDashboard, ListOrdered, Shield, WalletCards } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { ThemeToggle } from '@/components/layout/theme-toggle'
import { LanguageToggle } from '@/components/layout/language-toggle'
import { UserMenu } from '@/components/layout/user-menu'

const links = [
  { href: '/dashboard', key: 'dashboard', icon: LayoutDashboard },
  { href: '/bots', key: 'bots', icon: WalletCards },
  { href: '/market', key: 'market', icon: ChartNoAxesCombined },
  { href: '/orders', key: 'orders', icon: ListOrdered },
  { href: '/pnl', key: 'pnl', icon: Activity },
  { href: '/alerts', key: 'alerts', icon: Bell },
  { href: '/admin', key: 'admin', icon: Shield }
] as const

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const t = useTranslations('navigation')

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto grid min-h-screen max-w-[1600px] grid-cols-1 lg:grid-cols-[260px_1fr]">
        <aside className="border-b border-border bg-card/80 p-4 backdrop-blur lg:border-b-0 lg:border-r">
          <h1 className="font-heading text-xl font-bold">{t('appTitle')}</h1>
          <p className="mt-1 text-sm text-muted-foreground">Paper Trading Console</p>

          <nav className="mt-6 grid gap-1">
            {links.map((link, index) => {
              const Icon = link.icon
              const active = pathname === link.href

              return (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.02 }}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                      active ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {t(link.key)}
                  </Link>
                </motion.div>
              )
            })}
          </nav>
        </aside>

        <main className="flex flex-col">
          <header className="flex items-center justify-between gap-3 border-b border-border bg-background/95 px-4 py-3 backdrop-blur">
            <input
              className="h-10 w-full max-w-xl rounded-lg border border-border bg-card px-3 text-sm outline-none focus:ring-2 focus:ring-primary"
              placeholder={t('searchPlaceholder')}
            />
            <div className="flex items-center gap-2">
              <LanguageToggle />
              <ThemeToggle />
              <UserMenu />
            </div>
          </header>
          <section className="flex-1 p-4 lg:p-6">{children}</section>
        </main>
      </div>
    </div>
  )
}
