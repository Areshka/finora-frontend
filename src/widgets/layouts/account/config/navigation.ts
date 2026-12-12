import { User } from 'lucide-react'
import { Route } from 'next'
import { defineMessages } from 'react-intl'

const messages = defineMessages({
  myAccount: { id: 'account.title', defaultMessage: 'My Account' },
})

export const links = [
  {
    name: messages.myAccount,
    href: '/account/my-account' as Route,
    icon: User,
  },
]
