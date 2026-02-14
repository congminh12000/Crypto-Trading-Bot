'use client'

import * as Dialog from '@radix-ui/react-dialog'
import { zodResolver } from '@hookform/resolvers/zod'
import { Plus, X } from 'lucide-react'
import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { createBotAction } from '@/app/actions/bots'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { createBotSchema, type CreateBotInput } from '@/lib/schemas'

export function BotCreateDialog() {
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()
  const [message, setMessage] = useState<string | null>(null)

  const form = useForm<CreateBotInput>({
    resolver: zodResolver(createBotSchema),
    defaultValues: {
      kind: 'GRID',
      name: 'New bot',
      symbol: 'BTCUSDT',
      lowerPrice: '45000',
      upperPrice: '50000',
      gridLevels: 8,
      quotePerGrid: '30'
    }
  })

  const kind = form.watch('kind')

  const onSubmit = form.handleSubmit((values) => {
    setMessage(null)
    startTransition(async () => {
      const result = await createBotAction(values)
      if (!result.ok) {
        setMessage(result.message)
        return
      }

      setMessage('Bot created successfully')
      setOpen(false)
    })
  })

  return (
    <Dialog.Root onOpenChange={setOpen} open={open}>
      <Dialog.Trigger asChild>
        <Button type="button">
          <Plus className="mr-2 h-4 w-4" /> New bot
        </Button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[95vw] max-w-xl -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border bg-card p-5 shadow-soft">
          <Dialog.Title className="font-heading text-lg font-semibold">Create trading bot</Dialog.Title>
          <Dialog.Description className="mt-1 text-sm text-muted-foreground">
            Use validated config to create Grid or DCA paper-trading bot.
          </Dialog.Description>

          <form className="mt-4 space-y-3" onSubmit={onSubmit}>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="kind">
                  Kind
                </label>
                <select className="h-10 w-full rounded-lg border border-border bg-card px-3" id="kind" {...form.register('kind')}>
                  <option value="GRID">GRID</option>
                  <option value="DCA">DCA</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="name">
                  Name
                </label>
                <Input id="name" {...form.register('name')} />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="symbol">
                Symbol
              </label>
              <Input id="symbol" {...form.register('symbol')} />
            </div>

            {kind === 'GRID' ? (
              <>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="lowerPrice">
                      Lower price
                    </label>
                    <Input id="lowerPrice" {...form.register('lowerPrice')} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="upperPrice">
                      Upper price
                    </label>
                    <Input id="upperPrice" {...form.register('upperPrice')} />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="gridLevels">
                      Grid levels
                    </label>
                    <Input id="gridLevels" type="number" {...form.register('gridLevels', { valueAsNumber: true })} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="quotePerGrid">
                      Quote per grid
                    </label>
                    <Input id="quotePerGrid" {...form.register('quotePerGrid')} />
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="baseOrderQuote">
                      Base order quote
                    </label>
                    <Input id="baseOrderQuote" {...form.register('baseOrderQuote')} />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="safetyOrderQuote">
                      Safety order quote
                    </label>
                    <Input id="safetyOrderQuote" {...form.register('safetyOrderQuote')} />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="maxSafetyOrders">
                      Max safety orders
                    </label>
                    <Input id="maxSafetyOrders" type="number" {...form.register('maxSafetyOrders', { valueAsNumber: true })} />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="priceDeviationPct">
                      Deviation %
                    </label>
                    <Input id="priceDeviationPct" {...form.register('priceDeviationPct')} />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="takeProfitPct">
                      Take profit %
                    </label>
                    <Input id="takeProfitPct" {...form.register('takeProfitPct')} />
                  </div>
                </div>
              </>
            )}

            {message ? <p className="text-sm text-muted-foreground">{message}</p> : null}

            <div className="flex justify-end gap-2">
              <Dialog.Close asChild>
                <Button type="button" variant="secondary">
                  Cancel
                </Button>
              </Dialog.Close>
              <Button disabled={isPending} type="submit">
                {isPending ? 'Creating...' : 'Create'}
              </Button>
            </div>
          </form>

          <Dialog.Close asChild>
            <button
              aria-label="Close"
              className="absolute right-3 top-3 rounded-md p-1 text-muted-foreground hover:bg-muted"
              type="button"
            >
              <X className="h-4 w-4" />
            </button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
