'use client'

import { flexRender, getCoreRowModel, getFilteredRowModel, useReactTable, type ColumnDef } from '@tanstack/react-table'
import { Play, Pause } from 'lucide-react'
import { useMemo, useState, useTransition } from 'react'
import type { Bot } from '@ctb/shared'
import { pauseBotAction, resumeBotAction } from '@/app/actions/bots'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

type BotsTableProps = {
  bots: Bot[]
}

export function BotsTable({ bots }: BotsTableProps) {
  const [globalFilter, setGlobalFilter] = useState('')
  const [isPending, startTransition] = useTransition()

  const columns = useMemo<ColumnDef<Bot>[]>(
    () => [
      { header: 'Name', accessorKey: 'name' },
      { header: 'Kind', accessorKey: 'kind' },
      { header: 'Symbol', accessorKey: 'symbol' },
      {
        header: 'Status',
        accessorKey: 'status',
        cell: ({ row }) => {
          const status = row.original.status
          const variant = status === 'RUNNING' ? 'success' : status === 'ERROR' ? 'danger' : 'secondary'
          return <Badge variant={variant}>{status}</Badge>
        }
      },
      {
        header: 'Actions',
        cell: ({ row }) => {
          const bot = row.original
          return bot.status === 'RUNNING' ? (
            <Button
              onClick={() => {
                startTransition(async () => {
                  await pauseBotAction(bot.id)
                })
              }}
              size="sm"
              type="button"
              variant="secondary"
            >
              <Pause className="mr-1 h-3.5 w-3.5" /> Pause
            </Button>
          ) : (
            <Button
              onClick={() => {
                startTransition(async () => {
                  await resumeBotAction(bot.id)
                })
              }}
              size="sm"
              type="button"
            >
              <Play className="mr-1 h-3.5 w-3.5" /> Resume
            </Button>
          )
        }
      }
    ],
    [startTransition]
  )

  const table = useReactTable({
    columns,
    data: bots,
    state: {
      globalFilter
    },
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel()
  })

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <Input
          className="max-w-sm"
          onChange={(event) => setGlobalFilter(event.target.value)}
          placeholder="Filter bots by name/symbol"
          value={globalFilter}
        />
        {isPending ? <span className="text-xs text-muted-foreground">Applying action...</span> : null}
      </div>

      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id}>
                  {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
