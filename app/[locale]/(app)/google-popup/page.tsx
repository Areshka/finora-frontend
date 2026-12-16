import { defineMessage } from '@formatjs/intl'

import { GooglePopupStart } from '@/features/auth-customer/google-sign-in'

import { createPageMetadata } from '@/shared/services/intl/page-metadata'

export const generateMetadata = createPageMetadata({
  url: '/google-popup',
  isHiddenFromSearch: true,
  title: defineMessage({ id: 'meta.signIn.title', defaultMessage: 'Sign In' }),
  description: defineMessage({
    id: 'meta.signIn.description',
    defaultMessage: 'Sign in to your account.',
  }),
})

const Page = () => <GooglePopupStart />

export default Page
