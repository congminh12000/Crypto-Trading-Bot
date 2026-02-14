import Link from 'next/link'
import { auth } from '@/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default async function HomePage() {
  const session = await auth()
  const hasSession = Boolean(session?.user)

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-3xl">
        <CardHeader className="space-y-3 text-center">
          <CardTitle className="text-3xl">Crypto Trading Bot Dashboard</CardTitle>
          <CardDescription className="text-base">
            Theo doi bot Grid/DCA theo thoi gian thuc, quan ly lenh paper trading va kiem soat rui ro trong mot giao dien gon, ro, de thao tac.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center pt-0">
          <Button asChild size="lg">
            <Link href={hasSession ? '/dashboard' : '/sign-in'}>{hasSession ? 'Vao Dashboard' : 'Dang nhap'}</Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  )
}
