'use client'

import { ResendVerification } from '@/entities/auth'

import { useResendVerificationEmail } from '../model/use-resend-verification-email'

export const ResendVerificationEmail = ({ accessToken }: { accessToken: string }) => {
  const { isDisabled, handleClick } = useResendVerificationEmail({ accessToken })

  // Without the token from the session the API turns the request away
  return (
    <ResendVerification isDisabled={isDisabled} isLoading={!accessToken} onClick={handleClick} />
  )
}
