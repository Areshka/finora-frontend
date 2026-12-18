'use client'

import { useIntl } from 'react-intl'
import { Mail } from 'lucide-react'
import { Suspense } from 'react'

import { VerifyCodeForm } from '@/features/auth/verify-code'

import { Text } from '@/shared/components/ui/text'

import { useVerifyCode } from '../model/use-verify-code'

// useSearchParams lives here so only this subtree opts out of static rendering
const VerifyCodeFormWithHandlers = () => {
  const { handleSuccess, handleResend } = useVerifyCode()

  return <VerifyCodeForm onSuccess={handleSuccess} onResend={handleResend} />
}

export const ForgotPasswordVerifyCode = () => {
  const intl = useIntl()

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
            id: 'auth.reset.codeSent',
            defaultMessage:
              "If an account uses this email, we've sent it a password reset code. Please enter the code below to proceed. If you didn't receive the email, check your spam folder or request a new code.",
          })}
        </Text>
      </div>

      <Suspense>
        <VerifyCodeFormWithHandlers />
      </Suspense>
    </div>
  )
}
