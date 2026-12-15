'use client'

import { useCallback } from 'react'
import { useIntl } from 'react-intl'

import { formatAmount } from './format-operation'

/** A decimal string of the API, in hryvnias and the language of the screen. */
export const useFormatAmount = () => {
  const intl = useIntl()

  return useCallback((amount: string) => formatAmount(intl, amount), [intl])
}
