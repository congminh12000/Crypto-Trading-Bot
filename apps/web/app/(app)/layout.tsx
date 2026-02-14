import { redirect } from 'next/navigation'
import type { ReactNode } from 'react'
import { auth } from '@/auth'
import { AppShell } from '@/components/layout/app-shell'

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const session = await auth()
  if (!session?.user) {
    redirect('/sign-in')
  }

  return <AppShell>{children}</AppShell>
}
