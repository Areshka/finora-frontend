'use client'

import { useSyncExternalStore } from 'react'

import { FormattedMessage } from '@/shared/components/intl'

// The year is read in the browser: the page is prerendered once, so a server value would go stale.
// The server snapshot is the build year, and React swaps in the real one after hydration
// without a mismatch warning.
const BUILD_YEAR = new Date().getFullYear()
const subscribe = () => () => undefined
const getYear = () => new Date().getFullYear()
const getServerYear = () => BUILD_YEAR

export const FooterCopyright = () => {
  const year = useSyncExternalStore(subscribe, getYear, getServerYear)

  return (
    <FormattedMessage
      id="footer.copyright"
      defaultMessage="© {year} Finora. All rights reserved."
      values={{ year }}
    />
  )
}
