'use client'

import { useIntl } from 'react-intl'
import { Mail } from 'lucide-react'

import { VerifyEmailForm } from '@/features/auth-customer/verify-email'

import { Text } from '@/shared/components/ui/text'

import { useVerifyEmail } from '../model/use-verify-email'

export const VerifyEmail = () => {
  const intl = useIntl()
  const { isPending, accessToken, handleSuccess } = useVerifyEmail()

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex flex-col items-center gap-3">
        <div className="flex items-center justify-center w-14 h-14 bg-accent rounded-full">
          <Mail className=" w-6 h-6 text-primary" />
        </div>

        <Text variant="h5" weight="bold">
          {intl.formatMessage({ id: 'auth.checkEmail', defaultMessage: 'Check Your Email' })}
        </Text>

        <Text variant="body3" className="text-center text-muted-foreground">
          {intl.formatMessage({
            id: 'auth.verifyEmail.codeSent',
            defaultMessage:
              "We've sent a verification code to your email. Please enter the code below to confirm your account. If you didn't receive the email, check your spam folder or request a new code.",
          })}
        </Text>
      </div>

      <VerifyEmailForm isPending={isPending} accessToken={accessToken} onSuccess={handleSuccess} />
    </div>
  )
}
