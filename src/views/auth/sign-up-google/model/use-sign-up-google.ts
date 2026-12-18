import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState, useTransition } from 'react'

import { type GoogleSignUpSuccessData } from '@/features/auth-customer/google-sign-up'

import {
  clearGoogleSignUp,
  GOOGLE_SIGN_UP_EXPIRED,
  type GoogleSignUp,
  readGoogleSignUp,
} from '@/entities/auth'

import { ApiError } from '@/shared/services/api'
import { localizePath } from '@/shared/services/intl/localize-path'
import { usePageLocale } from '@/shared/services/intl/use-page-locale'

export const useSignUpGoogle = () => {
  const router = useRouter()
  const locale = usePageLocale()
  const [signUp, setSignUp] = useState<GoogleSignUp | null>(null)
  // Keeps the button busy until the next page is there, so the ticket is not sent twice
  const [isPending, startTransition] = useTransition()

  useEffect(() => {
    const pending = readGoogleSignUp()

    // Opened without coming from Google: there is no account to finish
    if (!pending) return router.replace(localizePath('/sign-up', locale))

    // In an effect, because the cookie can be read only in the browser
    setSignUp(pending)
  }, [router, locale])

  const handleSuccess = async ({ accessToken, refreshToken }: GoogleSignUpSuccessData) => {
    await signIn('credentials', { token: accessToken, refreshToken, redirect: false })
    clearGoogleSignUp()

    startTransition(() => {
      router.refresh()
      router.push(localizePath('/sign-up/success', locale))
    })
  }

  // The form says why; only a new round with Google can help
  const handleError = (error: unknown) => {
    if (error instanceof ApiError && error.error === GOOGLE_SIGN_UP_EXPIRED) {
      clearGoogleSignUp()
      router.push(localizePath('/sign-up', locale))
    }
  }

  return { signUp, isPending, handleSuccess, handleError }
}
