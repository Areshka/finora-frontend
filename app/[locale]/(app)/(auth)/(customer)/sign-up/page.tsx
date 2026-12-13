import { defineMessage } from '@formatjs/intl'

import { connection } from 'next/server'

import { SignUp } from '@/views/auth/sign-up'

import { isGoogleConfigured } from '@/shared/env'
import { createPageMetadata } from '@/shared/services/intl/page-metadata'

export const generateMetadata = createPageMetadata({
  url: '/sign-up',
  title: defineMessage({ id: 'meta.signUp.title', defaultMessage: 'Sign Up' }),
  description: defineMessage({
    id: 'meta.signUp.description',
    defaultMessage: 'Create your Finora account.',
  }),
})

const Page = async () => {
  // Whether Google is configured is read when the page is asked for, not when it is built
  await connection()

  return <SignUp isGoogleEnabled={isGoogleConfigured()} />
}

export default Page
