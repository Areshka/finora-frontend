'use client'

import { useIntl } from 'react-intl'
import { SignInForm } from '@/features/auth-customer/sign-in'

import { Link } from '@/shared/components/ui/link'
import { Tabs, TabsList, TabsTrigger } from '@/shared/components/ui/tabs'
import { Text } from '@/shared/components/ui/text'

import { useSignIn } from '../model/use-sign-in'

export const SignIn = () => {
  const intl = useIntl()
  const { isPending, handleSuccess } = useSignIn()

  return (
    <div className="flex flex-col gap-8">
      <Text variant="h5" weight="bold" className="text-center">
        {intl.formatMessage({
          id: 'auth.signIn.welcome',
          defaultMessage: 'Welcome back to Finora',
        })}
      </Text>

      <Tabs defaultValue="sign-in" className="self-center">
        <TabsList>
          <TabsTrigger value="create" asChild>
            <Link
              href="/sign-up"
              variant="body5"
              weight="medium"
              className="text-muted-foreground hover:text-muted-foreground hover:no-underline active:no-underline focus:no-underline"
            >
              {intl.formatMessage({ id: 'auth.createAccount', defaultMessage: 'Create Account' })}
            </Link>
          </TabsTrigger>
          <TabsTrigger value="sign-in">
            <Text variant="body5" weight="medium">
              {intl.formatMessage({ id: 'auth.signIn', defaultMessage: 'Sign in' })}
            </Text>
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <SignInForm isPending={isPending} onSuccess={handleSuccess} />
    </div>
  )
}
