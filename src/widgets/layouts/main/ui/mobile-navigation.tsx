'use client'

import { useIntl } from 'react-intl'
import { useSession } from 'next-auth/react'
import { Link } from '@/shared/components/ui/link'
import { Text } from '@/shared/components/ui/text'

import { mainLinks } from '../config/navigation'

interface NavigationProps {
  onClose: () => void
}

export const MobileNavigation = ({ onClose }: NavigationProps) => {
  const intl = useIntl()
  const { status } = useSession()
  const links = status === 'authenticated' ? mainLinks : []

  return (
    <nav className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <Text variant="body2" weight="medium">
          {intl.formatMessage({ id: 'nav.menu', defaultMessage: 'Menu' })}
        </Text>

        {links.map(({ href, label, prefetch }) => {
          return (
            <Link
              key={href}
              href={href}
              prefetch={prefetch}
              variant="body3"
              weight="medium"
              className="flex items-center gap-3 text-foreground"
              onClick={onClose}
            >
              {intl.formatMessage(label)}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
