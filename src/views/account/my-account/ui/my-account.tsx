import { ChangePasswordForm } from '@/features/account/change-password'
import { DeleteAccount } from '@/features/account/delete-account'
import { Preferences } from '@/features/account/preferences'
import { PersonalDetailsForm } from '@/features/account/personal-details'

import type { User } from '@/entities/user'

import { FormattedMessage } from '@/shared/components/intl'
import { ProfileIllustration } from '@/shared/components/common/illustrations'
import { PageBanner } from '@/shared/components/common/page-banner'
import { Card } from '@/shared/components/ui/card'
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
      <PageBanner
        as="h2"
        title={<FormattedMessage id="account.title" defaultMessage="My Account" />}
        description={
          <>
            <p>{name ? `${name} · ${user.email}` : user.email}</p>
            {user.createdWithGoogle ? (
              <p className="text-body5-normal">
                <FormattedMessage
                  id="account.signedInWithGoogle"
                  defaultMessage="Account created with Google"
                />
              </p>
            ) : null}
          </>
        }
        illustration={<ProfileIllustration className="h-auto w-full" />}
      />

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
