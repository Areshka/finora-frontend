import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

import { ResetPasswordFormValues } from '@/features/auth/reset-password'

import {
  clearPasswordReset,
  PASSWORD_RESET_EXPIRED,
  readPasswordReset,
  resetPassword,
} from '@/entities/auth'

import { ApiError } from '@/shared/services/api'

export const useResetPassword = () => {
  const router = useRouter()

  // Opened without a confirmed code: there is nothing to reset yet
  useEffect(() => {
    if (!readPasswordReset()) router.replace('/forgot-password')
  }, [router])

  const restart = () => {
    clearPasswordReset()
    router.push('/forgot-password')
  }

  const handleSuccess = async (values: ResetPasswordFormValues) => {
    const reset = readPasswordReset()

    if (!reset) return restart()

    try {
      await resetPassword({ body: { ...reset, ...values } })
    } catch (error) {
      if (error instanceof ApiError && error.error === PASSWORD_RESET_EXPIRED) restart()

      // The form tells the person what went wrong
      throw error
    }

    clearPasswordReset()
    router.push('/reset-password/success')
  }

  return {
    handleSuccess,
  }
}
