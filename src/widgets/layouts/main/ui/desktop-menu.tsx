'use client'

import { useIntl } from 'react-intl'
import { LogOut } from 'lucide-react'
import { useSession } from 'next-auth/react'

import { Button } from '@/shared/components/ui/button'
import { Link } from '@/shared/components/ui/link'
import { Separator } from '@/shared/components/ui/separator'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { LogoutButton } from '@/shared/components/common/logout-button'
import { NavLink } from '@/shared/components/common/nav-link'

export const DesktopMenu = () => {
  const intl = useIntl()
  const session = useSession()
  const isAuthenticated = session.status === 'authenticated'
  const isLoading = session.status === 'loading'

  if (isLoading) return <Skeleton className="h-4 w-[65px]" />

  return (
    <div className="flex gap-4">
      {isAuthenticated ? (
        <div className="flex gap-2 items-center">
          <NavLink href="/account/my-account">
            {intl.formatMessage({ id: 'account.title', defaultMessage: 'My Account' })}
          </NavLink>
          <Separator orientation="vertical" color="text-black" />
          <LogoutButton className="w-auto">
            <LogOut />
          </LogoutButton>
        </div>
      ) : (
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <Link href="/sign-in" variant="body5" weight="medium">
            {intl.formatMessage({ id: 'auth.signIn', defaultMessage: 'Sign in' })}
          </Link>

          <Button asLink href="/sign-up" size="sm" className="text-body5-medium">
            {intl.formatMessage({ id: 'auth.signUp', defaultMessage: 'Sign up' })}
          </Button>
        </div>
      )}
    </div>
  )
}
