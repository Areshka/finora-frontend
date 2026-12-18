import { defineMessage } from '@formatjs/intl'

import { AccountCreatedSuccessful } from '@/views/auth/account-created-successful'

import { createPageMetadata } from '@/shared/services/intl/page-metadata'

export const generateMetadata = createPageMetadata({
  url: '/sign-up/success',
  isHiddenFromSearch: true,
  title: defineMessage({ id: 'meta.accountCreated.title', defaultMessage: 'Account Created' }),
  description: defineMessage({
    id: 'meta.accountCreated.description',
    defaultMessage: 'Your account has been created.',
  }),
})

const SuccessPage = () => <AccountCreatedSuccessful />

export default SuccessPage
