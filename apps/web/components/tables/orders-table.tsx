'use client'

import { flexRender, getCoreRowModel, getFilteredRowModel, useReactTable, type ColumnDef } from '@tanstack/react-table'
import { useMemo, useState } from 'react'
import type { OrderSummary } from '@ctb/shared'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

type OrdersTableProps = {
  orders: OrderSummary[]
}

export function OrdersTable({ orders }: OrdersTableProps) {
  const [globalFilter, setGlobalFilter] = useState('')

  const columns = useMemo<ColumnDef<OrderSummary>[]>(
    () => [
      { header: 'ID', accessorKey: 'id' },
      { header: 'Bot', accessorKey: 'botId' },
      { header: 'Symbol', accessorKey: 'symbol' },
      { header: 'Side', accessorKey: 'side' },
      { header: 'Price', accessorKey: 'price' },
      { header: 'Qty', accessorKey: 'qty' },
      { header: 'Status', accessorKey: 'status' }
    ],
    []
  )

  const table = useReactTable({
    columns,
    data: orders,
    state: { globalFilter },
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel()
  })

  return (
    <div className="space-y-3">
      <Input
        className="max-w-sm"
        onChange={(event) => setGlobalFilter(event.target.value)}
        placeholder="Filter orders"
        value={globalFilter}
      />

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
