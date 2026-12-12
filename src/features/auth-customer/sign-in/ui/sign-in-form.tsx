'use client'

import { useIntl } from 'react-intl'
import { Button } from '@/shared/components/ui/button'
import {
  Form,
  FormContainer,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmitTrigger,
} from '@/shared/components/ui/form'
import { Input } from '@/shared/components/ui/input'
import { Link } from '@/shared/components/ui/link'
import { PasswordInput } from '@/shared/components/ui/password-input'

import { Box } from '@/shared/components/primitives/box'
import { UseSignInFormProps, useSignInForm } from '../model/form'

type SignInFormProps = UseSignInFormProps & {
  isPending?: boolean
}

export const SignInForm = ({ isPending: isControlledPending, onSuccess }: SignInFormProps) => {
  const intl = useIntl()
  const { form, isPending, handleSubmit } = useSignInForm({
    onSuccess,
  })

  return (
    <Form {...form}>
      <FormContainer onSubmit={handleSubmit} className="flex flex-col gap-6">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="flex flex-col gap-1.5">
              <FormLabel required>
                {intl.formatMessage({ id: 'common.email', defaultMessage: 'Email' })}
              </FormLabel>
              <FormControl>
                <Input
                  placeholder={intl.formatMessage({ id: 'common.email', defaultMessage: 'Email' })}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Box className="flex flex-col gap-2">
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem className="flex flex-col gap-1.5">
                <FormLabel required>
                  {intl.formatMessage({ id: 'common.password', defaultMessage: 'Password' })}
                </FormLabel>
                <FormControl>
                  <PasswordInput
                    placeholder={intl.formatMessage({
                      id: 'common.password',
                      defaultMessage: 'Password',
                    })}
                    isShowHints={false}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Link href="/forgot-password" variant="body5" weight="medium" className="self-end">
            {intl.formatMessage({ id: 'auth.forgotPassword', defaultMessage: 'Forgot Password?' })}
          </Link>
        </Box>

        <Box className="flex flex-col gap-2">
          <FormSubmitTrigger>
            <Button
              size="lg"
              variant="secondary"
              disabled={isPending || isControlledPending}
              loading={isPending || isControlledPending}
            >
              {intl.formatMessage({ id: 'auth.signIn', defaultMessage: 'Sign in' })}
            </Button>
          </FormSubmitTrigger>
        </Box>
      </FormContainer>
    </Form>
  )
}
