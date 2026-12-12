import { useRouter, useSearchParams } from 'next/navigation'

import { forgotPassword, resetPasswordVerify } from '@/entities/auth'

export const useVerifyCode = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const email = searchParams.get('email') ?? ''

  const handleSuccess = async (verifyCode: string) => {
    const data = await resetPasswordVerify({
      body: {
        code: verifyCode,
        email: decodeURIComponent(email),
      },
    })

    router.refresh()
    router.push(`/reset-password?email=${encodeURIComponent(email)}&token=${data.token}`)
  }

  const handleResend = async () => {
    await forgotPassword({
      body: { email: decodeURIComponent(email) },
    })
  }

  return {
    email,
    handleSuccess,
    handleResend,
  }
}
