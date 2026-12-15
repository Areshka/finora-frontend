'use client'

import { useIntl } from 'react-intl'
import { LogOut, Menu, User } from 'lucide-react'
import { useSession } from 'next-auth/react'
import { useState } from 'react'

import { FormattedMessage } from '@/shared/components/intl'
import { Logo } from '@/shared/components/common/logo'
import { LogoutButton } from '@/shared/components/common/logout-button'
import { NavLink } from '@/shared/components/common/nav-link'
import { Icon } from '@/shared/components/primitives/icon'
import { Button } from '@/shared/components/ui/button'
import { Text } from '@/shared/components/ui/text'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/shared/components/ui/sheet'

import { accountItem, navItemActive } from '../lib/nav-item'
import { MobileNavigation } from './mobile-navigation'

export const MobileSidebarMenu = () => {
  const intl = useIntl()
  const { status } = useSession()
  const [isOpen, setIsOpen] = useState(false)
  const isAuthenticated = status === 'authenticated'
  const close = () => setIsOpen(false)

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger
        className="inline-flex h-11 w-11 items-center justify-center rounded-theme-md text-foreground transition-colors hover:bg-outline-hover active:bg-outline-pressed focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring md:hidden"
        aria-label={intl.formatMessage({ id: 'nav.openMenu', defaultMessage: 'Open menu' })}
      >
        <Icon as={Menu} className="h-6 w-6" aria-hidden="true" />
      </SheetTrigger>

      <SheetContent
        side="left"
        className="flex h-dvh w-full flex-col gap-0 p-0 sm:max-w-sm"
        closeClassName="top-2.5 inset-e-4 flex h-11 w-11 items-center justify-center rounded-full opacity-100 hover:bg-outline-hover [&>svg]:h-5 [&>svg]:w-5"
      >
        <SheetTitle className="sr-only">
          <FormattedMessage id="nav.menu" defaultMessage="Menu" />
        </SheetTitle>
        <SheetDescription className="sr-only">
          <FormattedMessage id="nav.menuDescription" defaultMessage="Pages and account actions" />
        </SheetDescription>

        <div className="flex h-16 shrink-0 flex-row items-center border-b border-border px-4">
          <Logo />
        </div>

        <div className="flex flex-1 flex-col gap-6 overflow-y-auto p-4">
          <MobileNavigation onClose={close} />
        </div>

        <div className="flex flex-col gap-2 border-t border-border p-4">
          {isAuthenticated ? (
            <>
              <NavLink
                href="/account/my-account"
                asChild
                color="foreground"
                className={accountItem(
                  'min-h-11 rounded-theme-md px-3 py-2 gap-3 hover:bg-outline-hover',
                )}
                activeClassName={navItemActive}
                onClick={close}
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Icon as={User} className="h-4 w-4" aria-hidden="true" />
                </span>
                <Text as="span" variant="body3" weight="medium">
                  <FormattedMessage id="account.title" defaultMessage="My Account" />
                </Text>
              </NavLink>

              <LogoutButton
                textVariant="body3"
                weight="medium"
                className="min-h-11 justify-start px-3 hover:bg-error active:bg-error"
              >
                <span className="inline-flex flex-row items-center gap-3 text-red-700 dark:text-red-400">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center">
                    <Icon as={LogOut} className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <FormattedMessage id="auth.logout" defaultMessage="Log out" />
                </span>
              </LogoutButton>
            </>
          ) : (
            <>
              <Button asLink href="/sign-in" variant="outline" size="lg" onClick={close}>
                <FormattedMessage id="auth.signIn" defaultMessage="Sign in" />
              </Button>
              <Button asLink href="/sign-up" size="lg" onClick={close}>
                <FormattedMessage id="auth.signUp" defaultMessage="Sign up" />
              </Button>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
