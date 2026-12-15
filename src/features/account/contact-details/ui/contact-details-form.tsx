'use client'

import { useIntl } from 'react-intl'

import { FormattedMessage } from '@/shared/components/intl'
import { Box } from '@/shared/components/primitives/box'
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
import { HelperText } from '@/shared/components/ui/helper-text'
import { Input } from '@/shared/components/ui/input'
import { Label } from '@/shared/components/ui/label'
import { PhoneInput } from '@/shared/components/ui/phone-input'
import { Text } from '@/shared/components/ui/text'

import { UseContactDetailsFormProps, useContactDetailsForm } from '../model/form'

type ContactDetailsFormProps = UseContactDetailsFormProps

export const ContactDetailsForm = ({ user }: ContactDetailsFormProps) => {
  const intl = useIntl()
  const { form, isPending, handleSubmit } = useContactDetailsForm({ user })

  return (
    <Form {...form}>
      <FormContainer onSubmit={handleSubmit} className="flex min-w-0 flex-col gap-6">
        <Text as="h3" variant="h5" weight="semibold" className="text-foreground">
          {intl.formatMessage({ id: 'account.contact.title', defaultMessage: 'Contact Data' })}
        </Text>

        <Box className="gap-6">
          {/* Only shown: the email is not part of the form and is never sent */}
          <Box className="w-full gap-1.5">
            <Label htmlFor="account-email">
              <FormattedMessage id="common.email" defaultMessage="Email" />
            </Label>
            <Input
              id="account-email"
              name="email"
              type="email"
              value={user.email}
              disabled
              readOnly
            />
            <HelperText>
              <FormattedMessage
                id="account.contact.emailLocked"
                defaultMessage="The email cannot be changed."
              />
            </HelperText>
          </Box>

          <FormField
            control={form.control}
            name="phoneNumber"
            render={({ field }) => (
              <FormItem className="flex w-full flex-col gap-1.5">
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
