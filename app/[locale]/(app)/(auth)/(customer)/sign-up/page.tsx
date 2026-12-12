import { defineMessage } from '@formatjs/intl'

import { SignUp } from '@/views/auth/sign-up'

import { createPageMetadata } from '@/shared/services/intl/page-metadata'

export const generateMetadata = createPageMetadata({
  url: '/sign-up',
  title: defineMessage({ id: 'meta.signUp.title', defaultMessage: 'Sign Up' }),
  description: defineMessage({
    id: 'meta.signUp.description',
    defaultMessage: 'Create your Finora account.',
  }),
})

const Page = () => <SignUp />

export default Page
