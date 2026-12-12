import { useRouter, useSearchParams } from 'next/navigation'

import { ResetPasswordFormValues } from '@/features/auth/reset-password'

import { resetPassword } from '@/entities/auth'

export const useResetPassword = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const email = searchParams.get('email') ?? ''
  const token = searchParams.get('token') ?? ''

  const handleSuccess = async (values: ResetPasswordFormValues) => {
    await resetPassword({
      body: {
        email,
        token,
        ...values,
      },
    })

    router.push('/reset-password/success')
  }

  return {
    email,
    token,
    handleSuccess,
  }
}
