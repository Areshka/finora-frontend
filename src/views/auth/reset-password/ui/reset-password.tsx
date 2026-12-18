'use client'

import { useIntl } from 'react-intl'

import { ResetPasswordForm } from '@/features/auth/reset-password'

import { Text } from '@/shared/components/ui/text'

import { useResetPassword } from '../model/use-reset-password'

export const ResetPassword = () => {
  const intl = useIntl()
  const { handleSuccess } = useResetPassword()

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col items-center gap-3">
        <Text variant="h5" weight="bold">
          {intl.formatMessage({ id: 'auth.reset.newTitle', defaultMessage: 'Enter New Password' })}
        </Text>
        <Text variant="body3" className="text-center text-muted-foreground">
          {intl.formatMessage({
            id: 'auth.reset.newDescription',
            defaultMessage:
              'Please create a new password for your account. Once changed, your new password will be in effect next time you sign-in.',
          })}
        </Text>
      </div>

      <ResetPasswordForm onSuccess={handleSuccess} />
    </div>
  )
}
