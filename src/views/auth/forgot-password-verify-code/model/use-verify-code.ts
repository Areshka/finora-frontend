import { useRouter, useSearchParams } from 'next/navigation'

import { forgotPassword, resetPasswordVerify, savePasswordReset } from '@/entities/auth'

export const useVerifyCode = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const email = searchParams.get('email') ?? ''

  const handleSuccess = async (code: string) => {
    const { token } = await resetPasswordVerify({ body: { email, code } })

    savePasswordReset({ email, token })
    router.push('/reset-password')
  }

  const handleResend = async () => {
    await forgotPassword({ body: { email } })
  }

  return {
    handleSuccess,
    handleResend,
  }
}
