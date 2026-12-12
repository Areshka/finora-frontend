import { Route } from 'next'
import { MessageDescriptor } from 'react-intl'

interface MainLink {
  href: Route
  label: MessageDescriptor
  prefetch?: boolean
}

export const mainLinks: MainLink[] = []
