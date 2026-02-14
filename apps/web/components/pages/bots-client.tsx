'use client'

import { useQuery } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import { motion } from 'framer-motion'
import { BotCreateDialog } from '@/components/tables/bot-create-dialog'
import { BotsTable } from '@/components/tables/bots-table'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getBots } from '@/lib/api/resources'
import { queryKeys } from '@/lib/query/keys'

export function BotsClientPage() {
  const { data: session } = useSession()
  const userId = session?.user.id ?? 'anonymous'

  const query = useQuery({
    queryKey: queryKeys.bots(userId),
    queryFn: () => getBots(session?.accessToken)
  })

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-2xl font-semibold">Bots</h2>
          <p className="text-sm text-muted-foreground">Manage Grid and DCA bots with ABAC-aware actions.</p>
        </div>
        <BotCreateDialog />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Bot list</CardTitle>
          <CardDescription>TanStack Table with filtering and quick actions.</CardDescription>
        </CardHeader>
        <CardContent>
          <BotsTable bots={query.data?.bots ?? []} />
        </CardContent>
      </Card>
    </motion.div>
  )
}
