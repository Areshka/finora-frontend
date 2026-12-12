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
import { PasswordInput } from '@/shared/components/ui/password-input'

import { UseResetPasswordFormProps, useResetPasswordForm } from '../model/form'

type ResetPasswordFormProps = UseResetPasswordFormProps

export const ResetPasswordForm = ({ onSuccess }: ResetPasswordFormProps) => {
  const intl = useIntl()
  const { form, isPending, handleSubmit } = useResetPasswordForm({ onSuccess })

  return (
    <Form {...form}>
      <FormContainer onSubmit={handleSubmit} className="flex flex-col gap-8">
        <FormField
          control={form.control}
          name="newPassword"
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

        <FormSubmitTrigger>
          <Button
            type="submit"
            size="lg"
            variant="secondary"
            disabled={isPending}
            loading={isPending}
          >
            {intl.formatMessage({ id: 'common.submit', defaultMessage: 'Submit' })}
          </Button>
        </FormSubmitTrigger>
      </FormContainer>
    </Form>
  )
}
