'use client'

import { signIn } from 'next-auth/react'
import { useEffect, useRef, useState } from 'react'

import { localizePath } from '@/shared/services/intl/localize-path'
import { usePageLocale } from '@/shared/services/intl/use-page-locale'

import { GOOGLE_POPUP_PATH, popupChannel } from '../config/popup'

const WINDOW_FEATURES = 'popup,width=500,height=650'

export const useGooglePopup = () => {
  const locale = usePageLocale()
  const [isPending, setIsPending] = useState(false)
  const release = useRef<() => void>(undefined)

  useEffect(() => () => release.current?.(), [])

  const open = async () => {
    release.current?.()

    const attempt = Math.random().toString(36).slice(2)
    // In the click itself, or the browser blocks the window
    const popup = window.open(
      localizePath(`${GOOGLE_POPUP_PATH}?attempt=${attempt}`, locale),
      'google-sign-in',
      WINDOW_FEATURES,
    )
    setIsPending(true)

    // A blocked window leaves the redirect of the whole page
    if (!popup) {
      await signIn('google', { callbackUrl: localizePath('/authorize', locale) })
      return
    }

    const channel = new BroadcastChannel(popupChannel(attempt))
    // A full load, so that the new session is read
    channel.onmessage = ({ data }: MessageEvent<string>) => window.location.assign(data)

    // Closed without an answer: the button works again
    const watch = window.setInterval(() => {
      if (!popup.closed) return

      window.clearInterval(watch)
      setIsPending(false)
    }, 500)

    release.current = () => {
      window.clearInterval(watch)
      channel.close()
    }
  }

  return { isPending, open }
}
