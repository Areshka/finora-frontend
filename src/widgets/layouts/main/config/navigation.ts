import { FileUp, History, ListChecks, type LucideIcon, Tags } from 'lucide-react'
import { Route } from 'next'
import { defineMessages, MessageDescriptor } from 'react-intl'

interface MainLink {
  href: Route
  label: MessageDescriptor
  /** Shown next to the label in the phone menu */
  icon: LucideIcon
  prefetch?: boolean
}

const messages = defineMessages({
  operations: { id: 'nav.operations', defaultMessage: 'Operations' },
  import: { id: 'nav.import', defaultMessage: 'Import' },
  categories: { id: 'nav.categories', defaultMessage: 'Categories' },
  imports: { id: 'nav.imports', defaultMessage: 'Imports' },
})

/** Shown to a signed-in person only: every page here needs an account. */
export const mainLinks: MainLink[] = [
  { href: '/operations', label: messages.operations, icon: ListChecks },
  { href: '/import', label: messages.import, icon: FileUp },
  { href: '/categories', label: messages.categories, icon: Tags },
  { href: '/imports', label: messages.imports, icon: History },
]
