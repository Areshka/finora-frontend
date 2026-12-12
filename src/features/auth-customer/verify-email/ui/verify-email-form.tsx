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
      isPending={isControlledPending || isPending}
      handleSubmit={handleSubmit}
      additionalAction={<ResendVerificationEmail accessToken={accessToken} />}
    />
  )
}
