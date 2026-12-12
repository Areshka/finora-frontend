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
import { Text } from '@/shared/components/ui/text'

import { Box } from '@/shared/components/primitives/box'
import { UsePersonalDetailsFormProps, usePersonalDetailsForm } from '../model/form'

type PersonalDetailsFormProps = UsePersonalDetailsFormProps

export const PersonalDetailsForm = ({ user, accessToken, onSuccess }: PersonalDetailsFormProps) => {
  const intl = useIntl()
  const { form, isPending, handleSubmit } = usePersonalDetailsForm({ user, accessToken, onSuccess })

  return (
    <Form {...form}>
      <FormContainer onSubmit={handleSubmit} className="flex flex-col gap-6">
        <Text as="h3" variant="h5" weight="semibold" className="text-foreground">
          {intl.formatMessage({ id: 'account.personal.title', defaultMessage: 'Personal Data' })}
        </Text>

        <Box className="gap-6">
          <FormField
            control={form.control}
            name="firstName"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel required>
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
                <FormLabel required>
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
