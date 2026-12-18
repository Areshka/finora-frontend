import { UserRound } from 'lucide-react'

import { ChangePasswordForm } from '@/features/account/change-password'
import { DeleteAccount } from '@/features/account/delete-account'
import { Preferences } from '@/features/account/preferences'
import { PersonalDetailsForm } from '@/features/account/personal-details'

import type { User } from '@/entities/user'

import { FormattedMessage } from '@/shared/components/intl'
import { Icon } from '@/shared/components/primitives/icon'
import { Card } from '@/shared/components/ui/card'
import { Text } from '@/shared/components/ui/text'
import { cn } from '@/shared/lib/utils'

import { AccountStats, type AccountStatsData } from './account-stats'

interface MyAccountProps {
  user: User
  stats: AccountStatsData
}

const SECTION = 'p-5 md:p-6'

export const MyAccount = ({ user, stats }: MyAccountProps) => {
  const name = [user.firstName, user.lastName].filter(Boolean).join(' ')

  return (
    <section className="flex min-w-0 flex-col gap-6">
      <header className="flex min-w-0 flex-row items-center gap-4">
        <span
          aria-hidden
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground"
        >
          <Icon as={UserRound} className="h-6 w-6" />
        </span>
        <div className="flex min-w-0 flex-col gap-0.5">
          <Text as="h2" variant="h4" weight="semibold" className="wrap-anywhere">
            <FormattedMessage id="account.title" defaultMessage="My Account" />
          </Text>
          <Text as="p" variant="body4" className="wrap-anywhere text-muted-foreground">
            {name ? `${name} · ${user.email}` : user.email}
          </Text>
          {user.createdWithGoogle ? (
            <Text as="p" variant="body5" className="text-muted-foreground">
              <FormattedMessage
                id="account.signedInWithGoogle"
                defaultMessage="Account created with Google"
              />
            </Text>
          ) : null}
        </div>
      </header>

      <AccountStats {...stats} />

      <Card className={SECTION}>
        <PersonalDetailsForm user={user} />
      </Card>
      <Card className={SECTION}>
        <Preferences />
      </Card>
      <Card className={SECTION}>
        <ChangePasswordForm hasPassword={user.hasPassword} />
      </Card>
      <Card className={cn(SECTION, 'border-destructive/30')}>
        <DeleteAccount hasPassword={user.hasPassword} />
      </Card>
    </section>
  )
}
