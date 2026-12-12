'use client'

import { Separator } from '@/shared/components/ui/separator'
import { LogoutButton } from '@/shared/components/common/logout-button'

import { NavLinks } from './nav-links'

export const Sidenav = () => {
  return (
    <nav
      className="flex flex-col w-full gap-4 border border-border rounded-xl overflow-hidden bg-background p-4"
      role="navigation"
    >
      <div className="flex flex-col gap-2">
        <NavLinks />
        <Separator />
        <LogoutButton size="lg" className="hover:bg-outline-hover" />
      </div>
    </nav>
  )
}
