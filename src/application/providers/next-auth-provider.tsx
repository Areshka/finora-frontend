'use client'

import { SessionProvider } from 'next-auth/react'

interface NextAuthProviderProps {
  children?: React.ReactNode
}

export const NextAuthProvider = ({ children }: NextAuthProviderProps) => {
  // Each poll renews an access token that is about to expire (see `auth.ts`)
  return <SessionProvider refetchInterval={4 * 60}>{children}</SessionProvider>
}
