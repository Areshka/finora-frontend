'use client'

import { VerifyCode } from '@/entities/auth'

import { ResendVerificationEmail } from '../../resend-verification-email'
import { type UseVerifyEmailFormProps, useVerifyEmailForm } from '../model/form'

interface VerifyEmailFormProps extends UseVerifyEmailFormProps {
  isPending: boolean
}

export const VerifyEmailForm = ({
  isPending: isControlledPending,
  accessToken,
  onSuccess,
}: VerifyEmailFormProps) => {
  const { form, isPending, handleSubmit } = useVerifyEmailForm({ accessToken, onSuccess })

  return (
    <VerifyCode
      form={form}
      // Without the token from the session the API turns the code away
      isPending={isControlledPending || isPending || !accessToken}
      handleSubmit={handleSubmit}
      additionalAction={<ResendVerificationEmail accessToken={accessToken} />}
    />
  )
}
