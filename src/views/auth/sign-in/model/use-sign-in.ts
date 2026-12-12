import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'

import { type SignInSuccessData } from '@/features/auth-customer/sign-in'

export const useSignIn = () => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const handleSuccess = async ({ email, accessToken, refreshToken }: SignInSuccessData) => {
    await signIn('credentials', {
      email,
      token: accessToken,
      refreshToken,
      redirect: false,
    })

    startTransition(() => {
      router.refresh()
      router.push('/authorize' as '/')
    })
  }

  return {
    isPending,
    handleSuccess,
  }
}
