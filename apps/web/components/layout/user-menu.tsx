'use client'

import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { ChevronDown, LogOut, User } from 'lucide-react'
import { signOut, useSession } from 'next-auth/react'
import { Button } from '@/components/ui/button'

export function UserMenu() {
  const { data } = useSession()

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <Button variant="secondary" className="gap-2" type="button">
          <User className="h-4 w-4" />
          {data?.user.email ?? 'guest'}
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Content className="z-50 min-w-48 rounded-lg border border-border bg-card p-1 shadow-soft" sideOffset={8}>
        <DropdownMenu.Item className="cursor-pointer rounded-md px-3 py-2 text-sm outline-none focus:bg-muted">
          Role: {data?.user.role ?? 'unknown'}
        </DropdownMenu.Item>
        <DropdownMenu.Separator className="my-1 h-px bg-border" />
        <DropdownMenu.Item
          className="cursor-pointer rounded-md px-3 py-2 text-sm outline-none focus:bg-muted"
          onSelect={() => signOut({ callbackUrl: '/sign-in' })}
        >
          <LogOut className="mr-2 inline h-4 w-4" />
          Sign out
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  )
}
