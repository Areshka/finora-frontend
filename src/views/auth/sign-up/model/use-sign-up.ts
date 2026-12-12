import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'
import { useTransition } from 'react'

import { type SignUpSuccessData } from '@/features/auth-customer/sign-up'

export const useSignUp = () => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const handleSuccess = async ({ accessToken, refreshToken }: SignUpSuccessData) => {
    await signIn('credentials', {
      token: accessToken ?? '',
      refreshToken: refreshToken ?? '',
      redirect: false,
    })

    startTransition(() => {
      router.refresh()
      router.push('/sign-up/verify-email')
    })
  }

  return {
    isPending,
    handleSuccess,
  }
}
