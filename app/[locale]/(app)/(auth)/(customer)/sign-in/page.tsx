import { defineMessage } from '@formatjs/intl'

import { SignIn, type SignInProps } from '@/views/auth/sign-in'

import { isGoogleConfigured } from '@/shared/env'
import { createPageMetadata } from '@/shared/services/intl/page-metadata'

export const generateMetadata = createPageMetadata({
  url: '/sign-in',
  title: defineMessage({ id: 'meta.signIn.title', defaultMessage: 'Sign In' }),
  description: defineMessage({
    id: 'meta.signIn.description',
    defaultMessage: 'Sign in to your account.',
  }),
})

// What NextAuth and `auth.ts` put in the address when Google sign-in does not end in a session
const GOOGLE_ERRORS = new Map<string, SignInProps['googleError']>([
  ['OAuthSignin', 'failed'],
  ['OAuthCallback', 'failed'],
  ['Callback', 'failed'],
  ['AccessDenied', 'failed'],
  ['GoogleFailed', 'failed'],
  ['GoogleUnavailable', 'unavailable'],
])

const SignInPage = async ({ searchParams }: { searchParams: Promise<{ error?: string }> }) => {
  const { error = '' } = await searchParams

  return <SignIn isGoogleEnabled={isGoogleConfigured()} googleError={GOOGLE_ERRORS.get(error)} />
}

export default SignInPage
