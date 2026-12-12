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

import { UseForgotPasswordFormProps, useForgotPasswordForm } from '../model/form'

type ForgotPasswordFormProps = UseForgotPasswordFormProps

export const ForgotPasswordForm = ({ onSuccess }: ForgotPasswordFormProps) => {
  const intl = useIntl()
  const { form, isPending, handleSubmit } = useForgotPasswordForm({ onSuccess })

  return (
    <Form {...form}>
      <FormContainer onSubmit={handleSubmit} className="flex flex-col gap-6">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel required>
                {intl.formatMessage({ id: 'common.email', defaultMessage: 'Email' })}
              </FormLabel>
              <FormControl>
                <Input
                  placeholder={intl.formatMessage({ id: 'common.email', defaultMessage: 'Email' })}
                  inputMode="email"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormSubmitTrigger>
          <Button variant="secondary" size="lg" disabled={isPending} loading={isPending}>
            {intl.formatMessage({ id: 'common.submit', defaultMessage: 'Submit' })}
          </Button>
        </FormSubmitTrigger>
      </FormContainer>
    </Form>
  )
}
