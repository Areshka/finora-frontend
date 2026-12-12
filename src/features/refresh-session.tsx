'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export const RefreshSession = () => {
  const { data, status } = useSession()
  const router = useRouter()
  const isAuthenticated = status === 'authenticated'

  useEffect(() => {
    if (isAuthenticated && data) {
      // Set only when the API refused to renew the session
      if (data.error === 'ExpiredAccessToken') {
        router.push('/session-is-over')
      }
    }
  }, [isAuthenticated, data, router])

  return <></>
}
