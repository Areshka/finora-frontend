'use client'

import { Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { signOut, useSession } from 'next-auth/react'
import { useEffect } from 'react'
import { FormattedMessage } from 'react-intl'

import { Text } from '@/shared/components/ui/text'

export const SessionIsOver = () => {
  const session = useSession()
  const router = useRouter()

  useEffect(() => {
    setTimeout(() => router.replace('/sign-in'), 4000)
  }, [])

  useEffect(() => {
    if (session.status === 'authenticated') {
      void signOut()
    }
  }, [session])

  return (
    <div className="w-full h-full flex-1 flex justify-center items-center text-center">
      <div className="flex flex-col justify-center items-center">
        <div className="flex items-center gap-2">
          <FormattedMessage defaultMessage="Signing out" id="session.signingOut" />
          <Loader2 className="animate-spin" />
        </div>
        <Text variant="body2">
          <FormattedMessage defaultMessage="Your session is over" id="auth.session-is-over" />
        </Text>
      </div>
    </div>
  )
}
