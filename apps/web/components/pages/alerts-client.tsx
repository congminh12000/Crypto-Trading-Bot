'use client'

import { useQuery } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getAlerts } from '@/lib/api/resources'
import { queryKeys } from '@/lib/query/keys'

export function AlertsClientPage() {
  const { data: session } = useSession()
  const userId = session?.user.id ?? 'anonymous'

  const alerts = useQuery({
    queryKey: queryKeys.alerts(userId),
    queryFn: () => getAlerts(session?.accessToken)
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Alerts</CardTitle>
        <CardDescription>Operational and trading alerts.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {(alerts.data ?? []).map((alert) => (
            <li key={alert.id} className="rounded-lg border border-border bg-card p-3">
              <div className="mb-1 flex items-center gap-2">
                <Badge variant={alert.severity === 'CRITICAL' ? 'danger' : alert.severity === 'WARN' ? 'secondary' : 'success'}>
                  {alert.severity}
                </Badge>
                <p className="font-medium">{alert.title}</p>
              </div>
              <p className="text-sm text-muted-foreground">{alert.message}</p>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
