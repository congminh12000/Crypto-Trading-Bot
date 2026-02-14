'use client'

import { useQuery } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import { useTransition } from 'react'
import { pauseAllBotsAction } from '@/app/actions/bots'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getAdminHealth } from '@/lib/api/resources'

export function AdminClientPage() {
  const { data: session } = useSession()
  const [isPending, startTransition] = useTransition()

  const health = useQuery({
    queryKey: ['admin', 'health'],
    queryFn: () => getAdminHealth(session?.accessToken)
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Admin operations</CardTitle>
        <CardDescription>Health checks, incidents, and emergency controls.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-2 text-sm">
          <p>Status: {health.data?.status ?? '--'}</p>
          <p>API uptime: {health.data?.apiUptimeSec ?? '--'} sec</p>
          <p>NATS: {health.data?.nats ?? '--'}</p>
          <p>Redis: {health.data?.redis ?? '--'}</p>
          <p>DB: {health.data?.db ?? '--'}</p>
        </div>

        <Button
          disabled={isPending}
          onClick={() => {
            startTransition(async () => {
              await pauseAllBotsAction()
            })
          }}
          type="button"
          variant="destructive"
        >
          {isPending ? 'Pausing...' : 'Pause all bots'}
        </Button>
      </CardContent>
    </Card>
  )
}
