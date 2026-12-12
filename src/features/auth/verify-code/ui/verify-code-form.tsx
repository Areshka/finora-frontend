'use client'

import { VerifyCode } from '@/entities/auth'

import { ResendVerificationPassword } from '../../resend-verification-password'
import { UseVerifyCodeFormProps, useVerifyCodeForm } from '../model/form'

type VerifyCodeFormProps = UseVerifyCodeFormProps & {
  onResend: () => Promise<void>
}

export const VerifyCodeForm = ({ onSuccess, onResend }: VerifyCodeFormProps) => {
  const { form, isPending, handleSubmit } = useVerifyCodeForm({ onSuccess })

  return (
    <VerifyCode
      form={form}
      isPending={isPending}
      handleSubmit={handleSubmit}
      additionalAction={<ResendVerificationPassword onResend={onResend} />}
    />
  )
}
