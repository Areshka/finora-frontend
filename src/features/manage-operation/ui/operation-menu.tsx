'use client'

import { MoreVertical, Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useIntl } from 'react-intl'

import { FormattedMessage } from '@/shared/components/intl'
import type { Operation } from '@/entities/operation'

import { DialogError } from '@/shared/components/common/dialog-error'
import { Icon } from '@/shared/components/primitives/icon'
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu'

import { useDeleteOperation } from '../model/delete-operation'

import { LazyOperationFormDialog } from './lazy-operation-form-dialog'

type Mode = 'edit' | 'delete' | null

const DeleteOperation = ({ id, onClose }: { id: string; onClose: () => void }) => {
  const { remove, isPending, failure } = useDeleteOperation(id, onClose)

  return (
    <AlertDialog open onOpenChange={(open) => !open && !isPending && onClose()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            <FormattedMessage id="operation.deleteTitle" defaultMessage="Delete this operation?" />
          </AlertDialogTitle>
          <AlertDialogDescription>
            <FormattedMessage
              id="operation.deleteWarning"
              defaultMessage="The operation will be removed. This cannot be undone."
            />
          </AlertDialogDescription>
        </AlertDialogHeader>
        {failure ? (
          <DialogError reason={failure}>
            <FormattedMessage
              id="common.deleteFailed"
              defaultMessage="Could not delete. Try again"
            />
          </DialogError>
        ) : null}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>
            <FormattedMessage id="common.cancel" defaultMessage="Cancel" />
          </AlertDialogCancel>
          <Button variant="destructive" loading={isPending} disabled={isPending} onClick={remove}>
            <FormattedMessage id="operation.delete" defaultMessage="Delete" />
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

/** The "Change" / "Delete" menu of a row. Its dialogs are made only once opened. */
export const OperationMenu = ({ operation }: { operation: Operation }) => {
  const intl = useIntl()
  const [mode, setMode] = useState<Mode>(null)
  const close = () => setMode(null)

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-11 w-11 shrink-0"
            aria-label={intl.formatMessage({
              id: 'operation.actions',
              defaultMessage: 'Actions',
            })}
          >
            <Icon as={MoreVertical} className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={() => setMode('edit')}>
            <Icon as={Pencil} className="me-2 h-4 w-4" />
            <FormattedMessage id="operation.edit" defaultMessage="Change" />
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => setMode('delete')}>
            <Icon as={Trash2} className="me-2 h-4 w-4" />
            <FormattedMessage id="operation.delete" defaultMessage="Delete" />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {mode === 'edit' ? <LazyOperationFormDialog operation={operation} onClose={close} /> : null}
      {mode === 'delete' ? <DeleteOperation id={operation.id} onClose={close} /> : null}
    </>
  )
}
