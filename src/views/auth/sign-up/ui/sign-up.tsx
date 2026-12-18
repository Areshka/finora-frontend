'use client'

import { useIntl } from 'react-intl'
import { GoogleSignIn } from '@/features/auth-customer/google-sign-in'
import { SignUpForm } from '@/features/auth-customer/sign-up'

import { Link } from '@/shared/components/ui/link'
import { Text } from '@/shared/components/ui/text'

import { useSignUp } from '../model/use-sign-up'

export const SignUp = ({ isGoogleEnabled }: { isGoogleEnabled: boolean }) => {
  const intl = useIntl()
  const { isPending, handleSuccess } = useSignUp()

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2 text-center">
        <Text as="h1" variant="h5" weight="bold">
          {intl.formatMessage({ id: 'auth.signUp.title', defaultMessage: 'Create your account' })}
        </Text>
        <Text variant="body5" className="text-muted-foreground">
          {intl.formatMessage({
            id: 'auth.haveAccount',
            defaultMessage: 'Already have an account?',
          })}{' '}
          <Link href="/sign-in" variant="body5" weight="medium">
            {intl.formatMessage({ id: 'auth.signIn', defaultMessage: 'Sign in' })}
          </Link>
        </Text>
      </header>

      <SignUpForm isPending={isPending} onSuccess={handleSuccess} />

      {isGoogleEnabled ? <GoogleSignIn /> : null}
    </div>
  )
}
