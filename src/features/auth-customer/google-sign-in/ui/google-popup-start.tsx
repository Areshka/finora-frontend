'use client'

import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useRef } from 'react'

import { Box } from '@/shared/components/primitives/box'
import { Loader } from '@/shared/components/ui/loader'
import { localizePath } from '@/shared/services/intl/localize-path'
import { usePageLocale } from '@/shared/services/intl/use-page-locale'

import { GOOGLE_POPUP_KEY } from '../config/popup'

/** What the window shows until Google's page is there. */
export const GooglePopupStart = () => {
  const router = useRouter()
  const locale = usePageLocale()
  // Two starts would leave Google's answer with the state of the other one
  const started = useRef(false)

  useEffect(() => {
    if (started.current) return
    started.current = true

    const attempt = new URLSearchParams(window.location.search).get('attempt')

    if (!attempt) return router.replace(localizePath('/sign-in', locale))

    sessionStorage.setItem(GOOGLE_POPUP_KEY, attempt)
    void signIn('google', { callbackUrl: localizePath('/authorize', locale) })
  }, [router, locale])

  return (
    <Box className="flex flex-1 items-center justify-center">
      <Loader className="text-muted-foreground" />
    </Box>
  )
}
