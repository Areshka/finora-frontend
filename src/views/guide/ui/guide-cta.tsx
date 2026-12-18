'use client'

import { useSession } from 'next-auth/react'

import { FormattedMessage } from '@/shared/components/intl'
import { Button } from '@/shared/components/ui/button'
import { Skeleton } from '@/shared/components/ui/skeleton'

/** One button under the guide: a guest creates an account, a signed-in person imports. */
export const GuideCta = () => {
  const { status } = useSession()

  if (status === 'loading') return <Skeleton className="h-11 w-48" />

  return status === 'authenticated' ? (
    <Button asLink href="/import">
      <FormattedMessage id="guide.cta.import" defaultMessage="Import a statement" />
    </Button>
  ) : (
    <Button asLink href="/sign-up">
      <FormattedMessage id="guide.cta.signUp" defaultMessage="Create an account" />
    </Button>
  )
}
