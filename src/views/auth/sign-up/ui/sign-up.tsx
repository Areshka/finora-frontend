'use client'

import { useIntl } from 'react-intl'
import { SignUpForm } from '@/features/auth-customer/sign-up'

import { Link } from '@/shared/components/ui/link'
import { Tabs, TabsList, TabsTrigger } from '@/shared/components/ui/tabs'
import { Text } from '@/shared/components/ui/text'

import { useSignUp } from '../model/use-sign-up'

export const SignUp = () => {
  const intl = useIntl()
  const { isPending, handleSuccess } = useSignUp()

  return (
    <div className="flex flex-col gap-8">
      <Text variant="h5" weight="bold" className="text-center">
        {intl.formatMessage({ id: 'auth.signUp.welcome', defaultMessage: 'Welcome to Finora' })}
      </Text>

      <Tabs defaultValue="sign-up" className="self-center">
        <TabsList>
          <TabsTrigger value="sign-up" asChild>
            <Text variant="body5" weight="medium">
              {intl.formatMessage({ id: 'auth.createAccount', defaultMessage: 'Create Account' })}
            </Text>
          </TabsTrigger>
          <TabsTrigger value="sign-in" asChild>
            <Link
              href="/sign-in"
              variant="body5"
              weight="medium"
              className="text-muted-foreground hover:text-muted-foreground hover:no-underline active:no-underline focus:no-underline"
            >
              {intl.formatMessage({ id: 'auth.signIn', defaultMessage: 'Sign in' })}
            </Link>
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <SignUpForm isPending={isPending} onSuccess={handleSuccess} />
    </div>
  )
}
