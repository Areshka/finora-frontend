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
import { PhoneInput } from '@/shared/components/ui/phone-input'
import { Text } from '@/shared/components/ui/text'

import { Box } from '@/shared/components/primitives/box'
import { UseContactDetailsFormProps, useContactDetailsForm } from '../model/form'

type ContactDetailsFormProps = UseContactDetailsFormProps

export const ContactDetailsForm = ({ user, accessToken, onSuccess }: ContactDetailsFormProps) => {
  const intl = useIntl()
  const { form, isPending, handleSubmit } = useContactDetailsForm({ user, accessToken, onSuccess })

  return (
    <Form {...form}>
      <FormContainer onSubmit={handleSubmit} className="flex flex-col gap-6">
        <Text as="h3" variant="h5" weight="semibold" className="text-foreground">
          {intl.formatMessage({ id: 'account.contact.title', defaultMessage: 'Contact Data' })}
        </Text>

        <Box className="gap-6">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel required>
                  {intl.formatMessage({ id: 'common.email', defaultMessage: 'Email' })}
                </FormLabel>
                <FormControl>
                  <Input {...field} disabled className="opacity-50" />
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
                <FormLabel required>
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

        <FormSubmitTrigger>
          <Button
            variant="secondary"
            size="lg"
            disabled={isPending}
            loading={isPending}
            className="min-w-[152px] self-start"
          >
            {intl.formatMessage({ id: 'common.save', defaultMessage: 'Save' })}
          </Button>
        </FormSubmitTrigger>
      </FormContainer>
    </Form>
  )
}
