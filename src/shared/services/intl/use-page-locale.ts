'use client'

import { useParams } from 'next/navigation'

import { getCurrentLocaleByParam, type Locale } from './i18n.config'

/** The language of the page on screen, from its route and not from the cookie. */
export const usePageLocale = (): Locale => {
  const params = useParams<{ locale?: string }>()

  return getCurrentLocaleByParam(params?.locale ?? '')
}
