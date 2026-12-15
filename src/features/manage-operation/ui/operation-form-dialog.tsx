'use client'

import { FormattedMessage } from '@/shared/components/intl'
import type { Operation } from '@/entities/operation'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/shared/components/ui/dialog'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/shared/components/ui/sheet'
import { useBreakpoint } from '@/shared/hooks/use-breakpoint'

import { OperationForm } from './operation-form'

interface OperationFormDialogProps {
  /** Called when the person closes the form; the form exists only while it is open. */
  onClose: () => void
  /** An existing operation to change; none adds a new one. */
  operation?: Operation
}

const Title = ({ isNew }: { isNew: boolean }) =>
  isNew ? (
    <FormattedMessage id="operationForm.addTitle" defaultMessage="Add an operation" />
  ) : (
    <FormattedMessage id="operationForm.editTitle" defaultMessage="Change the operation" />
  )

const Description = () => (
  <FormattedMessage
    id="operationForm.description.hint"
    defaultMessage="Cash purchases go here. Withdrawing cash is already an expense."
  />
)

/** The form in a bottom sheet on a phone and in a dialog on a computer. */
export const OperationFormDialog = ({ onClose, operation }: OperationFormDialogProps) => {
  const isDesktop = useBreakpoint('md')
  const handleOpenChange = (isOpen: boolean) => !isOpen && onClose()

  if (isDesktop) {
    return (
      <Dialog open onOpenChange={handleOpenChange}>
        <DialogContent className="gap-6" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>
              <Title isNew={!operation} />
            </DialogTitle>
            {operation ? null : (
              <DialogDescription>
                <Description />
              </DialogDescription>
            )}
          </DialogHeader>
          <OperationForm operation={operation} onDone={onClose} />
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Sheet open onOpenChange={handleOpenChange}>
      <SheetContent
        side="bottom"
        className="max-h-dvh gap-4 overflow-y-auto rounded-t-theme-lg"
        aria-describedby={undefined}
      >
        <SheetHeader>
          <SheetTitle>
            <Title isNew={!operation} />
          </SheetTitle>
          {operation ? null : (
            <SheetDescription>
              <Description />
            </SheetDescription>
          )}
        </SheetHeader>
        <OperationForm operation={operation} onDone={onClose} />
      </SheetContent>
    </Sheet>
  )
}
