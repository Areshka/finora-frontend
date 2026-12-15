'use client'

import type { Session } from 'next-auth'
import { SessionProvider } from 'next-auth/react'

interface NextAuthProviderProps {
  /** The session read on the server, so the first render already knows who is signed in. */
  session?: Session | null
  children?: React.ReactNode
}

export const NextAuthProvider = ({ session, children }: NextAuthProviderProps) => {
  // Each poll renews an access token that is about to expire (see `auth.ts`)
  return (
    <SessionProvider session={session} refetchInterval={4 * 60}>
      {children}
    </SessionProvider>
  )
}
