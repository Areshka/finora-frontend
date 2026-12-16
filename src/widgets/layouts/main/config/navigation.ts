import { FileUp, History, LayoutDashboard, ListChecks, type LucideIcon, Tags } from 'lucide-react'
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
  dashboard: { id: 'nav.dashboard', defaultMessage: 'Dashboard' },
  operations: { id: 'nav.operations', defaultMessage: 'Operations' },
  import: { id: 'nav.import', defaultMessage: 'Import' },
  categories: { id: 'nav.categories', defaultMessage: 'Categories' },
  imports: { id: 'nav.imports', defaultMessage: 'Imports' },
})

/** Every page here needs an account: the proxy sends a guest to sign-in. */
export const mainLinks: MainLink[] = [
  { href: '/dashboard', label: messages.dashboard, icon: LayoutDashboard },
  { href: '/operations', label: messages.operations, icon: ListChecks },
  { href: '/import', label: messages.import, icon: FileUp },
  { href: '/categories', label: messages.categories, icon: Tags },
  { href: '/imports', label: messages.imports, icon: History },
]
