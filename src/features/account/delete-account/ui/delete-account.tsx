'use client'

import { useState } from 'react'
import { useIntl } from 'react-intl'

import { FormattedMessage } from '@/shared/components/intl'
import { Box } from '@/shared/components/primitives/box'
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/shared/components/ui/alert-dialog'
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
import { PasswordInput } from '@/shared/components/ui/password-input'
import { Text } from '@/shared/components/ui/text'

import { useDeleteAccount, UseDeleteAccountProps } from '../model/delete'

type DeleteAccountProps = UseDeleteAccountProps

const DeleteAccountDialog = ({
  hasPassword,
  onClose,
}: DeleteAccountProps & { onClose: () => void }) => {
  const intl = useIntl()
  const { form, word, isConfirmed, isPending, handleSubmit } = useDeleteAccount({ hasPassword })

  return (
    <AlertDialog open onOpenChange={(open) => !open && !isPending && onClose()}>
      <AlertDialogContent className="max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] overflow-y-auto sm:max-w-lg">
        <Form {...form}>
          <FormContainer onSubmit={handleSubmit} className="flex min-w-0 flex-col gap-4">
            <AlertDialogHeader>
              <AlertDialogTitle>
                <FormattedMessage
                  id="account.delete.confirm"
                  defaultMessage="Are you sure you want to delete your account?"
                />
              </AlertDialogTitle>
              <AlertDialogDescription>
                <FormattedMessage
                  id="account.delete.warning"
                  defaultMessage="This action cannot be undone. This will permanently delete your account and all your data: operations, categories and imports."
                />
              </AlertDialogDescription>
            </AlertDialogHeader>

            <FormField
              control={form.control}
              name="confirmation"
              render={({ field }) => (
                <FormItem className="flex w-full flex-col gap-1.5">
                  <FormLabel>
                    <FormattedMessage
                      id="account.delete.typeWord"
                      defaultMessage="Type {word} to confirm"
                      values={{ word }}
                    />
                  </FormLabel>
                  <FormControl>
                    <Input
                      autoComplete="off"
                      autoCapitalize="off"
                      disabled={isPending}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {hasPassword ? (
              <FormField
                control={form.control}
                name="currentPassword"
                render={({ field }) => (
                  <FormItem className="flex w-full flex-col gap-1.5">
                    <FormLabel required>
                      {intl.formatMessage({
                        id: 'account.password.current',
                        defaultMessage: 'Current Password',
                      })}
                    </FormLabel>
                    <FormControl>
                      <PasswordInput isShowHints={false} disabled={isPending} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ) : null}

            <AlertDialogFooter>
              <AlertDialogCancel disabled={isPending}>
                <FormattedMessage id="common.cancel" defaultMessage="Cancel" />
              </AlertDialogCancel>
              <FormSubmitTrigger>
                <Button
                  variant="destructive"
                  disabled={!isConfirmed || isPending}
                  loading={isPending}
                >
                  <FormattedMessage id="account.delete.title" defaultMessage="Delete Account" />
                </Button>
              </FormSubmitTrigger>
            </AlertDialogFooter>
          </FormContainer>
        </Form>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export const DeleteAccount = ({ hasPassword }: DeleteAccountProps) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Box className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <Box className="flex min-w-0 flex-col gap-1">
        <Text as="h3" variant="h5" weight="semibold" className="text-foreground">
          <FormattedMessage id="account.delete.title" defaultMessage="Delete Account" />
        </Text>
        <Text as="p" variant="body5" className="text-muted-foreground">
          <FormattedMessage
            id="account.delete.description"
            defaultMessage="Permanently remove your account with all operations, categories and imports."
          />
        </Text>
      </Box>
      <Button variant="destructive" className="shrink-0 self-start" onClick={() => setIsOpen(true)}>
        <FormattedMessage id="account.delete.title" defaultMessage="Delete Account" />
      </Button>
      {isOpen ? (
        <DeleteAccountDialog hasPassword={hasPassword} onClose={() => setIsOpen(false)} />
      ) : null}
    </Box>
  )
}
