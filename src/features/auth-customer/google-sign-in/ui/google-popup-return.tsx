'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

import { delocalizePath } from '@/shared/services/intl/localize-path'

import { GOOGLE_POPUP_KEY, GOOGLE_POPUP_PATH, popupChannel } from '../config/popup'

/**
 * On every page, because the window can end up on several: home, the terms step or sign-in
 * with an error. Does nothing outside that window.
 */
export const GooglePopupReturn = () => {
  const pathname = usePathname()

  useEffect(() => {
    const attempt = sessionStorage.getItem(GOOGLE_POPUP_KEY)

    if (!attempt || delocalizePath(pathname) === GOOGLE_POPUP_PATH) return

    sessionStorage.removeItem(GOOGLE_POPUP_KEY)

    const channel = new BroadcastChannel(popupChannel(attempt))
    channel.postMessage(window.location.pathname + window.location.search)
    channel.close()
    window.close()
  }, [pathname])

  return null
}
