'use client'

import { Locale } from '@/shared/services/intl/i18n.config'
import { useMemo } from 'react'
import {
  IntlCache,
  MessageFormatElement,
  RawIntlProvider,
  createIntl,
  createIntlCache,
} from 'react-intl'

import { setClientIntl } from '@/shared/services/intl/intl.client'

export interface ServerIntlProviderProps {
  messages: Record<string, string> | Record<string, MessageFormatElement[]>
  locale: Locale
  children: React.ReactNode
}

const cache: IntlCache = createIntlCache()

const createNewIntl = (
  locale: Locale,
  messages: Record<string, string> | Record<string, MessageFormatElement[]>,
) => {
  const newIntl = createIntl(
    {
      locale,
      messages,
    },
    cache,
  )

  setClientIntl(newIntl)

  return newIntl
}

export const ServerIntlProvider = ({ messages, locale, children }: ServerIntlProviderProps) => {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const intl = useMemo(() => createNewIntl(locale, messages), [locale])

  return <RawIntlProvider value={intl}>{children}</RawIntlProvider>
}
