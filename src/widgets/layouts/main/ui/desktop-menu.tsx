'use client'

import { LogOut, User } from 'lucide-react'
import { useSession } from 'next-auth/react'

import { FormattedMessage } from '@/shared/components/intl'
import { Icon } from '@/shared/components/primitives/icon'
import { Button } from '@/shared/components/ui/button'
import { Text } from '@/shared/components/ui/text'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { LogoutButton } from '@/shared/components/common/logout-button'
import { NavLink } from '@/shared/components/common/nav-link'

import { accountItem } from '../lib/nav-item'

export const DesktopMenu = () => {
  const session = useSession()
  const isAuthenticated = session.status === 'authenticated'
  const isLoading = session.status === 'loading'

  if (isLoading) return <Skeleton className="h-10 w-40 rounded-full" />

  return (
    <div className="flex flex-row items-center gap-2">
      {isAuthenticated ? (
        <>
          <NavLink
            href="/account/my-account"
            asChild
            color="foreground"
            className={accountItem(
              'h-10 rounded-full border border-border ps-1 pe-1 hover:border-input hover:bg-outline-hover lg:pe-4',
            )}
            activeClassName="border-transparent bg-accent hover:bg-accent"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Icon as={User} className="h-4 w-4" aria-hidden="true" />
            </span>
            {/* Between md and lg the five links leave room for the icons only */}
            <Text as="span" variant="body4" weight="medium" className="sr-only lg:not-sr-only">
              <FormattedMessage id="account.title" defaultMessage="My Account" />
            </Text>
          </NavLink>

          <LogoutButton className="h-10 w-auto rounded-full px-3 hover:bg-error focus-visible:ring-destructive">
            <span className="inline-flex flex-row items-center gap-2 text-red-700 dark:text-red-400">
              <Icon as={LogOut} className="h-4 w-4" aria-hidden="true" />
              <span className="hidden lg:inline">
                <FormattedMessage id="auth.logout" defaultMessage="Log out" />
              </span>
            </span>
          </LogoutButton>
        </>
      ) : (
        <>
          <Button asLink href="/sign-in" variant="ghost" size="sm">
            <FormattedMessage id="auth.signIn" defaultMessage="Sign in" />
          </Button>

          <Button asLink href="/sign-up" size="sm">
            <FormattedMessage id="auth.signUp" defaultMessage="Sign up" />
          </Button>
        </>
      )}
    </div>
  )
}
