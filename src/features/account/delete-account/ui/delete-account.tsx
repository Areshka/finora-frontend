'use client'

import { useIntl } from 'react-intl'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/shared/components/ui/alert-dialog'
import { Button } from '@/shared/components/ui/button'
import { Text } from '@/shared/components/ui/text'

import { Box } from '@/shared/components/primitives/box'
import { useDeleteAccount, UseDeleteAccountProps } from '../model/delete'

type DeleteAccountProps = UseDeleteAccountProps

export const DeleteAccount = ({ accessToken, onSuccess }: DeleteAccountProps) => {
  const intl = useIntl()
  const { isOpen, setIsOpen, isLoading, handleDeleteAccount } = useDeleteAccount({
    accessToken,
    onSuccess,
  })

  return (
    <Box className="flex flex-col items-start gap-6">
      <Text as="h3" variant="h5" weight="semibold" className="text-foreground">
        {intl.formatMessage({ id: 'account.delete.title', defaultMessage: 'Delete Account' })}
      </Text>
      <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
        <AlertDialogTrigger asChild>
          <Button variant="destructive">
            {intl.formatMessage({ id: 'account.delete.title', defaultMessage: 'Delete Account' })}
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {intl.formatMessage({
                id: 'account.delete.confirm',
                defaultMessage: 'Are you sure you want to delete your account?',
              })}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {intl.formatMessage({
                id: 'account.delete.warning',
                defaultMessage:
                  'This action cannot be undone. This will permanently delete your account and remove all your data from our servers.',
              })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isLoading}>
              {intl.formatMessage({ id: 'common.cancel', defaultMessage: 'Cancel' })}
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteAccount} disabled={isLoading}>
              {isLoading
                ? intl.formatMessage({
                    id: 'account.delete.progress',
                    defaultMessage: 'Deleting...',
                  })
                : intl.formatMessage({
                    id: 'account.delete.title',
                    defaultMessage: 'Delete Account',
                  })}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Box>
  )
}
