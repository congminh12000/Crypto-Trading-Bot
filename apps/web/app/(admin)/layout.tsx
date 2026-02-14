import { redirect } from 'next/navigation'
import type { ReactNode } from 'react'
import { auth } from '@/auth'
import { AppShell } from '@/components/layout/app-shell'

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await auth()

  if (!session?.user) {
    redirect('/sign-in')
  }

  if (session.user.role !== 'admin') {
    redirect('/dashboard')
  }

  return <AppShell>{children}</AppShell>
}
