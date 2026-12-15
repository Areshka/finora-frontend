'use client'

import { useIntl } from 'react-intl'
import { useSession } from 'next-auth/react'
import { NavLink } from '@/shared/components/common/nav-link'
import { cn } from '@/shared/lib/utils'

import { mainLinks } from '../config/navigation'

export const DesktopNavigation = ({ className }: { className?: string }) => {
  const intl = useIntl()
  const { status } = useSession()
  const links = status === 'authenticated' ? mainLinks : []

  return (
    <nav
      className={cn('hidden md:flex items-center justify-center gap-10', className)}
      role="navigation"
    >
      {links.map((link) => (
        <NavLink key={link.href} href={link.href} prefetch={link.prefetch}>
          {intl.formatMessage(link.label)}
        </NavLink>
      ))}
    </nav>
  )
}
