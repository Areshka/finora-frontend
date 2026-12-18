'use client'

import { useIntl } from 'react-intl'
import { GoogleSignIn } from '@/features/auth-customer/google-sign-in'
import { SignInForm } from '@/features/auth-customer/sign-in'

import { Alert, AlertDescription } from '@/shared/components/ui/alert'
import { Link } from '@/shared/components/ui/link'
import { Text } from '@/shared/components/ui/text'

import { useSignIn } from '../model/use-sign-in'

export interface SignInProps {
  isGoogleEnabled: boolean
  /** Why the person came back from Google without being signed in. */
  googleError?: 'failed' | 'unavailable'
}

export const SignIn = ({ isGoogleEnabled, googleError }: SignInProps) => {
  const intl = useIntl()
  const { isPending, handleSuccess } = useSignIn()

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2 text-center">
        <Text as="h1" variant="h5" weight="bold">
          {intl.formatMessage({
            id: 'auth.signIn.welcome',
            defaultMessage: 'Welcome back to Finora',
          })}
        </Text>
        <Text variant="body5" className="text-muted-foreground">
          {intl.formatMessage({ id: 'auth.noAccount', defaultMessage: "Don't have an account?" })}{' '}
          <Link href="/sign-up" variant="body5" weight="medium">
            {intl.formatMessage({ id: 'auth.createAccount', defaultMessage: 'Create Account' })}
          </Link>
        </Text>
      </header>

      {googleError ? (
        <Alert variant="destructive">
          <AlertDescription>
            {googleError === 'unavailable'
              ? intl.formatMessage({
                  id: 'auth.google.unavailable',
                  defaultMessage: 'Google sign-in is unavailable. Try again later.',
                })
              : intl.formatMessage({
                  id: 'auth.google.failed',
                  defaultMessage: 'Google sign-in was not completed. Nobody is signed in.',
                })}
          </AlertDescription>
        </Alert>
      ) : null}

      <SignInForm isPending={isPending} onSuccess={handleSuccess} />

      {isGoogleEnabled ? <GoogleSignIn /> : null}
    </div>
  )
}
