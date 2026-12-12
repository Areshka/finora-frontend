'use client'

import { useIntl } from 'react-intl'
import { Button } from '@/shared/components/ui/button'
import { Checkbox } from '@/shared/components/ui/checkbox'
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
import { PhoneInput } from '@/shared/components/ui/phone-input'

import { Box } from '@/shared/components/primitives/box'
import { UseSignUpFormProps, useSignUpForm } from '../model/form'

export interface SignUpFormProps extends UseSignUpFormProps {
  isPending?: boolean
}

export const SignUpForm = ({ isPending: isControlledPending, onSuccess }: SignUpFormProps) => {
  const intl = useIntl()
  const { form, isPending, handleSubmit } = useSignUpForm({ onSuccess })

  return (
    <Form {...form}>
      <FormContainer onSubmit={handleSubmit} className="flex flex-col gap-6">
        <Box className="flex flex-col md:flex-row gap-6">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="flex flex-col gap-1.5 w-full">
                <FormLabel required>
                  {intl.formatMessage({ id: 'common.email', defaultMessage: 'Email' })}
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder={intl.formatMessage({
                      id: 'common.email',
                      defaultMessage: 'Email',
                    })}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phoneNumber"
            render={({ field }) => (
              <FormItem className="flex flex-col gap-1.5 w-full">
                <FormLabel>
                  {intl.formatMessage({ id: 'common.phone', defaultMessage: 'Phone' })}
                </FormLabel>
                <FormControl>
                  <PhoneInput {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </Box>

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem className="flex flex-col gap-1.5">
              <FormLabel required>
                {intl.formatMessage({ id: 'common.password', defaultMessage: 'Password' })}
              </FormLabel>
              <FormControl>
                <PasswordInput {...field} />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem className="flex flex-col gap-1.5">
              <FormLabel required>
                {intl.formatMessage({
                  id: 'common.confirmPassword',
                  defaultMessage: 'Confirm Password',
                })}
              </FormLabel>
              <FormControl>
                <PasswordInput {...field} isShowHints={false} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="terms"
          render={({ field }) => (
            <FormItem>
              <Box className="flex flex-row items-center gap-1">
                <FormControl>
                  <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
                <FormLabel className="flex items-center gap-1">
                  {intl.formatMessage({ id: 'auth.agreeTo', defaultMessage: 'I agree to the' })}
                  {/* A new tab, so the filled form is not lost */}
                  <Link
                    href="/terms-and-conditions"
                    target="_blank"
                    variant="body5"
                    weight="medium"
                  >
                    {' '}
                    {intl.formatMessage({
                      id: 'auth.terms',
                      defaultMessage: 'Terms and Conditions',
                    })}
                  </Link>
                </FormLabel>
              </Box>
              <FormMessage />
            </FormItem>
          )}
        />

        <Box className="flex flex-col gap-2">
          <FormSubmitTrigger>
            <Button
              variant="secondary"
              size="lg"
              disabled={isPending || isControlledPending}
              loading={isPending || isControlledPending}
            >
              {intl.formatMessage({ id: 'auth.createAccount', defaultMessage: 'Create Account' })}
            </Button>
          </FormSubmitTrigger>
        </Box>
      </FormContainer>
    </Form>
  )
}
