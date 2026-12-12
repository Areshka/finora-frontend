'use client'

import { useIntl } from 'react-intl'
import { ChangePasswordForm } from '@/features/account/change-password'
import { ContactDetailsForm } from '@/features/account/contact-details'
import { DeleteAccount } from '@/features/account/delete-account'
import { PersonalDetailsForm } from '@/features/account/personal-details'

import { GetUserApi } from '@/entities/user'

import { Separator } from '@/shared/components/ui/separator'
import { Text } from '@/shared/components/ui/text'
import { useRouter } from 'next/navigation'

interface MyAccountProps {
  accessToken: string
  user: GetUserApi['response']['data']
}

export const MyAccount = ({ accessToken, user }: MyAccountProps) => {
  const intl = useIntl()
  const router = useRouter()
  const refresh = () => router.refresh()

  return (
    <section className="flex flex-col gap-6 md:gap-8">
      <Text as="h2" variant="h4" weight="semibold">
        {intl.formatMessage({ id: 'account.title', defaultMessage: 'My Account' })}
      </Text>

      <div className="px-1 flex flex-col gap-6 md:gap-8">
        <PersonalDetailsForm user={user} accessToken={accessToken} onSuccess={refresh} />
        <Separator />
        <ContactDetailsForm user={user} accessToken={accessToken} onSuccess={refresh} />
        <Separator />
        <ChangePasswordForm accessToken={accessToken ?? ''} onSuccess={refresh} />
        <Separator />
        <DeleteAccount
          accessToken={accessToken ?? ''}
          onSuccess={() => {
            router.push('/')
          }}
        />
      </div>
    </section>
  )
}
