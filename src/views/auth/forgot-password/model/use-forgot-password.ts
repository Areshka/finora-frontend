import { useRouter } from 'next/navigation'

import { forgotPassword } from '@/entities/auth'

export const useForgotPassword = () => {
  const router = useRouter()

  const handleSuccess = async (email: string) => {
    await forgotPassword({
      body: { email },
    })

    router.refresh()
    router.push(`/forgot-password/verify-code?email=${encodeURIComponent(email)}`)
  }

  return {
    handleSuccess,
  }
}
