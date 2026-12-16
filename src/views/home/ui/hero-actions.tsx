'use client'

import { useSession } from 'next-auth/react'

import { FormattedMessage } from '@/shared/components/intl'
import { Button } from '@/shared/components/ui/button'

const PRIMARY = 'bg-brand-highlight text-brand hover:bg-brand-foreground active:bg-brand-muted'

/**
 * The page is static, so only the browser knows who is signed in: the server HTML has the
 * buttons of a guest, and they are swapped once the session is read.
 */
export const HeroActions = () => {
  const { status } = useSession()

  if (status === 'authenticated') {
    return (
      <div className="flex flex-row flex-wrap gap-3">
        <Button asLink href="/dashboard" size="lg" className={PRIMARY}>
          <FormattedMessage id="home.hero.dashboard" defaultMessage="Go to the dashboard" />
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-row flex-wrap gap-3">
      <Button asLink href="/sign-up" size="lg" className={PRIMARY}>
        <FormattedMessage id="home.hero.signUp" defaultMessage="Create an account" />
      </Button>
      <Button
        asLink
        href="/sign-in"
        size="lg"
        variant="ghost"
        className="border border-brand-muted text-brand-foreground hover:bg-brand-surface active:bg-brand-track"
      >
        <FormattedMessage id="home.hero.signIn" defaultMessage="I have an account" />
      </Button>
    </div>
  )
}
