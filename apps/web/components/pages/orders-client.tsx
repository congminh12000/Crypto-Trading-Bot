'use client'

import { useQuery } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import { OrdersTable } from '@/components/tables/orders-table'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getOrders } from '@/lib/api/resources'
import { queryKeys } from '@/lib/query/keys'

export function OrdersClientPage() {
  const { data: session } = useSession()
  const userId = session?.user.id ?? 'anonymous'

  const orders = useQuery({
    queryKey: queryKeys.orders(userId),
    queryFn: () => getOrders(session?.accessToken)
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Orders</CardTitle>
        <CardDescription>Paper fills and execution status.</CardDescription>
      </CardHeader>
      <CardContent>
        <OrdersTable orders={orders.data ?? []} />
      </CardContent>
    </Card>
  )
}
