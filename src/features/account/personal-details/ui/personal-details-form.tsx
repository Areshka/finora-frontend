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
import { FormattedMessage } from '@/shared/components/intl'
import { HelperText } from '@/shared/components/ui/helper-text'
import { Input } from '@/shared/components/ui/input'
import { Label } from '@/shared/components/ui/label'
import { PhoneInput } from '@/shared/components/ui/phone-input'
import { Text } from '@/shared/components/ui/text'

import { Box } from '@/shared/components/primitives/box'
import { UsePersonalDetailsFormProps, usePersonalDetailsForm } from '../model/form'

type PersonalDetailsFormProps = UsePersonalDetailsFormProps

export const PersonalDetailsForm = ({ user }: PersonalDetailsFormProps) => {
  const intl = useIntl()
  const { form, isPending, handleSubmit } = usePersonalDetailsForm({ user })

  return (
    <Form {...form}>
      <FormContainer onSubmit={handleSubmit} className="flex min-w-0 flex-col gap-6">
        <Text as="h3" variant="h5" weight="semibold" className="text-foreground">
          {intl.formatMessage({ id: 'account.personal.title', defaultMessage: 'Personal Data' })}
        </Text>

        <Box className="grid gap-6 md:grid-cols-2">
          <FormField
            control={form.control}
            name="firstName"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>
                  {intl.formatMessage({
                    id: 'account.personal.firstName',
                    defaultMessage: 'First Name',
                  })}
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder={intl.formatMessage({
                      id: 'common.typeHere',
                      defaultMessage: 'Type here',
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
            name="lastName"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>
                  {intl.formatMessage({
                    id: 'account.personal.lastName',
                    defaultMessage: 'Last Name',
                  })}
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder={intl.formatMessage({
                      id: 'common.typeHere',
                      defaultMessage: 'Type here',
                    })}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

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
