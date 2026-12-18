'use client'

import { useSession } from 'next-auth/react'
import { useIntl } from 'react-intl'

import { FormattedMessage } from '@/shared/components/intl'
import { Icon } from '@/shared/components/primitives/icon'
import { NavLink } from '@/shared/components/common/nav-link'
import { Text } from '@/shared/components/ui/text'

import { guideLink, mainLinks } from '../config/navigation'
import { navItem, navItemActive } from '../lib/nav-item'

interface NavigationProps {
  onClose: () => void
}

export const MobileNavigation = ({ onClose }: NavigationProps) => {
  const intl = useIntl()
  const { status } = useSession()

  const links = status === 'authenticated' ? [...mainLinks, guideLink] : [guideLink]

  return (
    <nav
      aria-label={intl.formatMessage({ id: 'nav.menu', defaultMessage: 'Menu' })}
      className="flex flex-col gap-1"
    >
      {links.map(({ href, label, icon, prefetch }) => (
        <NavLink
          key={href}
          href={href}
          prefetch={prefetch}
          asChild
          color="foreground"
          className={navItem('min-h-11 py-2')}
          activeClassName={navItemActive}
          onClick={onClose}
        >
          <Icon as={icon} className="h-5 w-5 shrink-0" aria-hidden="true" />
          <Text as="span" variant="body3" weight="medium">
            <FormattedMessage {...label} />
          </Text>
        </NavLink>
      ))}
    </nav>
  )
}
