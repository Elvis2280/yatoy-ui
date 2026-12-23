import { LogOut, Settings } from 'lucide-react'
import { useNavigate } from '@tanstack/react-router'
import { DropdownMenu } from 'radix-ui'

import { DUMMY_USER, getUserInitials } from '@/constants/dummy-user'
import { useSessionStore } from '@/context/auth/session.store'
import { cn } from '@/lib/utils'

const DUMMY_USER_INITIALS = getUserInitials(
  DUMMY_USER.firstName,
  DUMMY_USER.lastName,
)

const menuItemClassName =
  'relative flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium outline-none select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50'

export function ProfileMenu() {
  const navigate = useNavigate()
  const signOut = useSessionStore((state) => state.signOut)

  const handleLogOut = () => {
    signOut()
    navigate({ to: '/login' })
  }

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger
        aria-label={`Account menu for ${DUMMY_USER.firstName} ${DUMMY_USER.lastName}`}
        className="bg-primary-subtle text-primary-light hover:bg-primary-muted focus-visible:ring-ring/20 focus-visible:ring-offset-background active:bg-primary-muted flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-offset-2"
      >
        {DUMMY_USER_INITIALS}
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className={cn(
            'border-border bg-popover text-popover-foreground data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 z-50 w-56 origin-[--radix-dropdown-menu-content-transform-origin] rounded-xl border p-2 shadow-lg duration-200',
          )}
        >
          <DropdownMenu.Item
            className={menuItemClassName}
            disabled
            aria-disabled="true"
          >
            <Settings
              aria-hidden="true"
              className="text-muted-foreground size-5 shrink-0"
            />
            Settings
          </DropdownMenu.Item>
          <DropdownMenu.Separator className="bg-border -mx-2 my-1.5 h-px" />
          <DropdownMenu.Item
            className={cn(
              menuItemClassName,
              'text-destructive focus:bg-destructive/10 focus:text-destructive',
            )}
            onSelect={handleLogOut}
          >
            <LogOut
              aria-hidden="true"
              className="text-destructive size-5 shrink-0"
            />
            Log out
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}
