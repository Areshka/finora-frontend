'use client'

import { useIntl } from 'react-intl'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { Text } from '@/shared/components/ui/text'
import { cn } from '@/shared/lib/utils'

import { links } from '../config/navigation'

export const NavLinks = () => {
  const intl = useIntl()
  const pathname = usePathname()

  return (
    <>
      {links.map((link) => {
        const Icon = link.icon
        const isActive = pathname === link.href

        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              'flex w-full items-center gap-2 rounded-lg p-3 text-muted-foreground',
              isActive && 'bg-outline-hover text-foreground',
            )}
          >
            <Icon className="h-6 w-6" strokeWidth={1.5} />
            <Text variant="body4">{intl.formatMessage(link.name)}</Text>
          </Link>
        )
      })}{' '}
    </>
  )
}
