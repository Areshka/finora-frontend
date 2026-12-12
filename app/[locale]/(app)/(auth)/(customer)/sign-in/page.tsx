import { defineMessage } from '@formatjs/intl'

import { SignIn } from '@/views/auth/sign-in'

import { createPageMetadata } from '@/shared/services/intl/page-metadata'

export const generateMetadata = createPageMetadata({
  url: '/sign-in',
  title: defineMessage({ id: 'meta.signIn.title', defaultMessage: 'Sign In' }),
  description: defineMessage({
    id: 'meta.signIn.description',
    defaultMessage: 'Sign in to your account.',
  }),
})

const SignInPage = () => <SignIn />

export default SignInPage
