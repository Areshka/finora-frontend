import { defineMessage } from '@formatjs/intl'

import { SignUpGoogle } from '@/views/auth/sign-up-google'

import { createPageMetadata } from '@/shared/services/intl/page-metadata'

export const generateMetadata = createPageMetadata({
  url: '/sign-up/google',
  isHiddenFromSearch: true,
  title: defineMessage({ id: 'meta.signUp.title', defaultMessage: 'Sign Up' }),
  description: defineMessage({
    id: 'meta.signUp.description',
    defaultMessage: 'Create your Finora account.',
  }),
})

const Page = () => <SignUpGoogle />

export default Page
