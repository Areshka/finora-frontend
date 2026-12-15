import { Route } from 'next'
import { defineMessages, MessageDescriptor } from 'react-intl'

interface MainLink {
  href: Route
  label: MessageDescriptor
  prefetch?: boolean
}

const messages = defineMessages({
  operations: { id: 'nav.operations', defaultMessage: 'Operations' },
  import: { id: 'nav.import', defaultMessage: 'Import' },
})

/** Shown to a signed-in person only: every page here needs an account. */
export const mainLinks: MainLink[] = [
  { href: '/operations', label: messages.operations },
  { href: '/import', label: messages.import },
]
