'use client'

import { useSession } from 'next-auth/react'
import { useIntl } from 'react-intl'

import { FormattedMessage } from '@/shared/components/intl'
import { NavLink } from '@/shared/components/common/nav-link'
import { Text } from '@/shared/components/ui/text'
import { cn } from '@/shared/lib/utils'

import { guideLink, mainLinks } from '../config/navigation'
import { navItem, navItemActive } from '../lib/nav-item'

export const DesktopNavigation = ({ className }: { className?: string }) => {
  const intl = useIntl()
  const { status } = useSession()

  // Every link but the guide needs an account, so there are none until the session says there is one
  const links = status === 'authenticated' ? [...mainLinks, guideLink] : [guideLink]

  return (
    <nav
      aria-label={intl.formatMessage({ id: 'nav.main', defaultMessage: 'Main navigation' })}
      className={cn('hidden md:flex items-center gap-1', className)}
    >
      {links.map((link) => (
        <NavLink
          key={link.href}
          href={link.href}
          prefetch={link.prefetch}
          asChild
          color="foreground"
          className={navItem('h-10')}
          activeClassName={navItemActive}
        >
          <Text as="span" variant="body4" weight="medium">
            <FormattedMessage {...link.label} />
          </Text>
        </NavLink>
      ))}
    </nav>
  )
}
