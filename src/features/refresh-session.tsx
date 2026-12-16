'use client'

import { getSession, useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export const RefreshSession = () => {
  const { data, status } = useSession()
  const router = useRouter()
  const isAuthenticated = status === 'authenticated'
  const isLive = isAuthenticated && !data?.error

  // The server renews a token that is due but cannot write the cookie, and a provider given
  // its session does not ask for one on load: ask once, so the renewal is saved
  useEffect(() => {
    if (isLive) void getSession({ broadcast: false })
  }, [isLive])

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
