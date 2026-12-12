'use client'

import { useIntl } from 'react-intl'
import { Menu } from 'lucide-react'
import { useSession } from 'next-auth/react'
import { useState } from 'react'

import { Logo } from '@/shared/components/common/logo'
import { Button } from '@/shared/components/ui/button'
import { Link } from '@/shared/components/ui/link'
import { Sheet, SheetContent, SheetTrigger } from '@/shared/components/ui/sheet'
import { cn } from '@/shared/lib/utils'
import { LogoutButton } from '@/shared/components/common/logout-button'

import { MobileNavigation } from './mobile-navigation'

export const MobileSidebarMenu = () => {
  const intl = useIntl()
  const { status } = useSession()
  const [isOpen, setIsOpen] = useState(false)
  const isAuthenticated = status === 'authenticated'

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger
        className="md:hidden"
        aria-label={intl.formatMessage({ id: 'nav.openMenu', defaultMessage: 'Open menu' })}
      >
        <Menu className={cn('h-6 w-6 text-foreground')} />
      </SheetTrigger>

      <SheetContent
        side="left"
        className="flex flex-col w-full h-dvh p-4 gap-6 sm:w-[420px]"
        closeClassName="right-auto ltr:right-4 rtl:left-4 top-8 [&>svg]:h-6 [&>svg]:w-6"
      >
        <div className="flex flex-col py-4">
          <Logo />
        </div>

        <div className="flex flex-col px-4 flex-1 gap-4">
          <MobileNavigation onClose={() => setIsOpen(false)} />

          {!isAuthenticated ? (
            <Link href="/sign-in" variant="body3" weight="medium">
              {intl.formatMessage({ id: 'auth.signIn', defaultMessage: 'Sign in' })}
            </Link>
          ) : (
            <LogoutButton textVariant="body3" weight="medium" />
          )}
        </div>

        {!isAuthenticated ? (
          <Button asLink href="/sign-up">
            {intl.formatMessage({ id: 'auth.signUp', defaultMessage: 'Sign up' })}
          </Button>
        ) : null}
      </SheetContent>
    </Sheet>
  )
}
