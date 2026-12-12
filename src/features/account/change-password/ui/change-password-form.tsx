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
import { Text } from '@/shared/components/ui/text'

import { Box } from '@/shared/components/primitives/box'
import { useChangePasswordForm, UseChangePasswordFormProps } from '../model/form'

type ChangePasswordFormProps = UseChangePasswordFormProps

export const ChangePasswordForm = ({ accessToken, onSuccess }: ChangePasswordFormProps) => {
  const intl = useIntl()
  const { form, isPending, handleSubmit } = useChangePasswordForm({ accessToken, onSuccess })

  return (
    <Form {...form}>
      <FormContainer onSubmit={handleSubmit} className="flex flex-col gap-6">
        <Text as="h3" variant="h5" weight="semibold" className="text-foreground">
          {intl.formatMessage({ id: 'account.password.title', defaultMessage: 'Change Password' })}
        </Text>

        <Box>
          <Box className="flex flex-col gap-6">
            <FormField
              control={form.control}
              name="currentPassword"
              render={({ field }) => (
                <FormItem className="flex flex-col gap-1.5">
                  <FormLabel required>
                    {intl.formatMessage({
                      id: 'account.password.current',
                      defaultMessage: 'Current Password',
                    })}
                  </FormLabel>
                  <FormControl>
                    <PasswordInput
                      placeholder={intl.formatMessage({
                        id: 'account.password.current',
                        defaultMessage: 'Current Password',
                      })}
                      isShowHints={false}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="newPassword"
              render={({ field }) => (
                <FormItem className="flex flex-col gap-1.5">
                  <FormLabel required>
                    {intl.formatMessage({
                      id: 'account.password.new',
                      defaultMessage: 'New Password',
                    })}
                  </FormLabel>
                  <FormControl>
                    <PasswordInput
                      placeholder={intl.formatMessage({
                        id: 'account.password.new',
                        defaultMessage: 'New Password',
                      })}
                      isShowHints={false}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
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
                      id: 'account.password.confirmNew',
                      defaultMessage: 'Confirm New Password',
                    })}
                  </FormLabel>
                  <FormControl>
                    <PasswordInput
                      placeholder={intl.formatMessage({
                        id: 'account.password.confirmNew',
                        defaultMessage: 'Confirm New Password',
                      })}
                      isShowHints={false}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </Box>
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
