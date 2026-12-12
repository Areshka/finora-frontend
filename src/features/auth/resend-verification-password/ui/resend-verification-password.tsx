'use client'

import { ResendVerification } from '@/entities/auth'

import {
  UseResendVerificationPasswordProps,
  useResendVerificationPassword,
} from '../model/use-resend-verification-password'

type ResendVerificationPasswordProps = UseResendVerificationPasswordProps

export const ResendVerificationPassword = ({ onResend }: ResendVerificationPasswordProps) => {
  const { isDisabled, handleClick } = useResendVerificationPassword({ onResend })

  return <ResendVerification isDisabled={isDisabled} onClick={handleClick} />
}
