'use client'

import { ResendVerification } from '@/entities/auth'

import { useResendVerificationEmail } from '../model/use-resend-verification-email'

export const ResendVerificationEmail = ({ accessToken }: { accessToken: string }) => {
  const { isDisabled, handleClick } = useResendVerificationEmail({ accessToken })

  return <ResendVerification isDisabled={isDisabled} onClick={handleClick} />
}
