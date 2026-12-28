'use client'

import { useState } from 'react'

import { FormattedMessage } from '@/shared/components/intl'

import { DialogError } from '@/shared/components/common/dialog-error'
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

import { useCancelImport } from '../model/cancel-import'

interface CancelImportButtonProps {
  id: string
  /** The number of operations the import still holds. */
  operations: number
}

const CancelImportDialog = ({
  id,
  operations,
  onClose,
}: CancelImportButtonProps & { onClose: () => void }) => {
  const { cancel, isPending, failure } = useCancelImport(id, onClose)

  return (
    <AlertDialog open onOpenChange={(open) => !open && !isPending && onClose()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            <FormattedMessage id="imports.cancelTitle" defaultMessage="Cancel this import?" />
          </AlertDialogTitle>
          <AlertDialogDescription>
            <FormattedMessage
              id="imports.cancelWarning"
              defaultMessage="{count, plural, one {# operation} other {# operations}} saved by this import will be removed, even those you changed. Manual operations stay. This cannot be undone."
              values={{ count: operations }}
            />
          </AlertDialogDescription>
        </AlertDialogHeader>
        {failure ? (
          <DialogError reason={failure}>
            <FormattedMessage
              id="imports.cancelFailed"
              defaultMessage="Could not cancel the import. Try again"
            />
          </DialogError>
        ) : null}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>
            <FormattedMessage id="imports.keep" defaultMessage="Keep the import" />
          </AlertDialogCancel>
          <Button variant="destructive" loading={isPending} disabled={isPending} onClick={cancel}>
            <FormattedMessage id="imports.cancelConfirm" defaultMessage="Cancel the import" />
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export const CancelImportButton = ({ id, operations }: CancelImportButtonProps) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button variant="outline" className="shrink-0" onClick={() => setIsOpen(true)}>
        <FormattedMessage id="imports.cancel" defaultMessage="Cancel" />
      </Button>
      {isOpen ? (
        <CancelImportDialog id={id} operations={operations} onClose={() => setIsOpen(false)} />
      ) : null}
    </>
  )
}
