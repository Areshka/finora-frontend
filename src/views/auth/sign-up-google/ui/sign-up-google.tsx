'use client'

import { useIntl } from 'react-intl'

import { GoogleSignUpForm } from '@/features/auth-customer/google-sign-up'

import { Text } from '@/shared/components/ui/text'

import { useSignUpGoogle } from '../model/use-sign-up-google'

export const SignUpGoogle = () => {
  const intl = useIntl()
  const { signUp, isPending, handleSuccess, handleError } = useSignUpGoogle()

  if (!signUp) return null

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2 text-center">
        <Text as="h1" variant="h5" weight="bold">
          {intl.formatMessage({ id: 'auth.signUp.title', defaultMessage: 'Create your account' })}
        </Text>
        <Text variant="body5" className="text-muted-foreground">
          {intl.formatMessage(
            {
              id: 'auth.google.signUp.description',
              defaultMessage:
                'You are creating an account for {email}. Accept the terms to continue.',
            },
            { email: signUp.email },
          )}
        </Text>
      </header>

      <GoogleSignUpForm
        ticket={signUp.ticket}
        isPending={isPending}
        onSuccess={handleSuccess}
        onError={handleError}
      />
    </div>
  )
}
