import { ChangePasswordForm } from '@/features/account/change-password'
import { ContactDetailsForm } from '@/features/account/contact-details'
import { DeleteAccount } from '@/features/account/delete-account'
import { PersonalDetailsForm } from '@/features/account/personal-details'

import { FormattedMessage } from '@/shared/components/intl'
import { Separator } from '@/shared/components/ui/separator'
import { Text } from '@/shared/components/ui/text'

import type { User } from '@/entities/user'

interface MyAccountProps {
  user: User
}

export const MyAccount = ({ user }: MyAccountProps) => (
  <section className="flex min-w-0 flex-col gap-6 md:gap-8">
    <Text as="h2" variant="h4" weight="semibold">
      <FormattedMessage id="account.title" defaultMessage="My Account" />
    </Text>

    <div className="flex min-w-0 flex-col gap-6 px-1 md:gap-8">
      <PersonalDetailsForm user={user} />
      <Separator />
      <ContactDetailsForm user={user} />
      <Separator />
      <ChangePasswordForm hasPassword={user.hasPassword} />
      <Separator />
      <DeleteAccount hasPassword={user.hasPassword} />
    </div>
  </section>
)
