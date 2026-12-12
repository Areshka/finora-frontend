'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

import { isExpiredToken } from '@/entities/auth/lib/utils'

export const RefreshSession = () => {
  const { data, status } = useSession()
  const router = useRouter()
  const isAuthenticated = status === 'authenticated'

  useEffect(() => {
    if (isAuthenticated && data) {
      const { exp } = data.accessTokenData ?? {}
      const isSessionError = data.error === 'ExpiredAccessToken'

      if (isSessionError || isExpiredToken(exp)) {
        router.push('/session-is-over')
      }
    }
  }, [isAuthenticated, data, router])

  return <></>
}
