import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { useTransition } from 'react'

import { dropRouterCache } from '@/entities/auth'

import { VerifyEmailData } from '@/features/auth-customer/verify-email'

export const useVerifyEmail = () => {
  const router = useRouter()
  const session = useSession()
  const [isPending, startTransition] = useTransition()

  const handleSuccess = async ({ accessToken, refreshToken }: VerifyEmailData) => {
    await session.update({
      accessToken: accessToken ?? '',
      refreshToken: refreshToken ?? '',
    })

    // The pages prefetched while the email was unconfirmed still redirect to this screen
    await dropRouterCache()

    startTransition(() => {
      router.push('/sign-up/success')
    })
  }

  return {
    isPending,
    accessToken: session.data?.accessToken ?? '',
    handleSuccess,
  }
}
