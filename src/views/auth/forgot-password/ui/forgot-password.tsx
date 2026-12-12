'use client'

import { useIntl } from 'react-intl'
import { ForgotPasswordForm } from '@/features/auth/forgot-password'

import { Text } from '@/shared/components/ui/text'

import { useForgotPassword } from '../model/use-forgot-password'

export const ForgotPassword = () => {
  const intl = useIntl()
  const { handleSuccess } = useForgotPassword()

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col items-center gap-3">
        <Text variant="h5" weight="bold" className="text-card-foreground">
          {intl.formatMessage({ id: 'auth.reset.title', defaultMessage: 'Reset Password' })}
        </Text>
        <Text variant="body3" className="text-center text-muted-foreground">
          {intl.formatMessage({
            id: 'auth.reset.description',
            defaultMessage:
              "Enter the email address you used to create your account and we'll send you a link to reset your password.",
          })}
        </Text>
      </div>
      <ForgotPasswordForm onSuccess={handleSuccess} />
    </div>
  )
}
