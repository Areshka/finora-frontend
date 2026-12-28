'use client'

import { Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useIntl } from 'react-intl'

import { FormattedMessage } from '@/shared/components/intl'
import type { Category } from '@/entities/category'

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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select'

import { useDeleteCategory } from '../model/delete-category'

interface DeleteCategoryDialogProps {
  category: Category
  /** The other categories that can take the operations. */
  others: Category[]
  onClose: () => void
}

const DeleteCategoryDialog = ({ category, others, onClose }: DeleteCategoryDialogProps) => {
  const intl = useIntl()
  const [moveTo, setMoveTo] = useState('')
  const { held, missing, failure, remove, isPending } = useDeleteCategory(category.id, onClose)

  // A refused category goes at once, before the refreshed list comes, and the choice with it
  const choices = others.filter(({ id }) => !missing.includes(id))
  const chosen = choices.some(({ id }) => id === moveTo) ? moveTo : ''
  const hasNowhereToMove = held !== null && choices.length === 0

  return (
    <AlertDialog open onOpenChange={(open) => !open && !isPending && onClose()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            <FormattedMessage
              id="categories.deleteTitle"
              defaultMessage="Delete the category {name}?"
              values={{ name: category.name }}
            />
          </AlertDialogTitle>
          {/* Read out when the answer of the API changes it */}
          <AlertDialogDescription aria-live="polite">
            {held === null ? (
              <FormattedMessage
                id="categories.deleteWarning"
                defaultMessage="The category will be removed. This cannot be undone."
              />
            ) : hasNowhereToMove ? (
              <FormattedMessage
                id="categories.moveNowhere"
                defaultMessage="This category holds {count, plural, one {# operation} other {# operations}}, and there is no other category to move them to. Add another category first."
                values={{ count: held }}
              />
            ) : (
              <FormattedMessage
                id="categories.moveWarning"
                defaultMessage="{count, plural, one {# operation} other {# operations}} will move to the category you choose below."
                values={{ count: held }}
              />
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {held !== null && !hasNowhereToMove ? (
          <Select value={chosen} onValueChange={setMoveTo}>
            <SelectTrigger
              aria-label={intl.formatMessage({
                id: 'categories.moveTo',
                defaultMessage: 'Move the operations to',
              })}
            >
              <SelectValue
                placeholder={intl.formatMessage({
                  id: 'import.chooseCategory',
                  defaultMessage: 'Choose a category',
                })}
              />
            </SelectTrigger>
            {/* Above the alert dialog (z-110), or its overlay takes the clicks; and short enough to scroll */}
            <SelectContent className="z-120 max-h-[min(24rem,var(--radix-select-content-available-height))]">
              {choices.map((other) => (
                <SelectItem key={other.id} value={other.id}>
                  {other.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : null}

        {failure && !hasNowhereToMove ? (
          <DialogError reason={failure === 'move-to-missing' ? 'failure' : failure}>
            {failure === 'move-to-missing' ? (
              <FormattedMessage
                id="categories.moveToMissing"
                defaultMessage="The category you chose is already deleted. Nothing has changed: choose another one"
              />
            ) : (
              <FormattedMessage
                id="common.deleteFailed"
                defaultMessage="Could not delete. Try again"
              />
            )}
          </DialogError>
        ) : null}

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>
            <FormattedMessage id="common.cancel" defaultMessage="Cancel" />
          </AlertDialogCancel>
          {hasNowhereToMove ? (
            <Button asLink href={'/categories/new' as '/'}>
              <FormattedMessage id="categories.addTitle" defaultMessage="Add category" />
            </Button>
          ) : (
            <Button
              variant="destructive"
              loading={isPending}
              disabled={isPending || (held !== null && !chosen)}
              onClick={() => remove(held === null ? undefined : chosen)}
            >
              {held === null ? (
                <FormattedMessage id="categories.delete" defaultMessage="Delete" />
              ) : (
                <FormattedMessage id="categories.moveAndDelete" defaultMessage="Move and delete" />
              )}
            </Button>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

interface DeleteCategoryButtonProps {
  category: Category
  categories: Category[]
}

export const DeleteCategoryButton = ({ category, categories }: DeleteCategoryButtonProps) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button
        variant="ghost"
        className="h-12 text-red-600 hover:bg-red-50 dark:text-red-200 dark:hover:bg-red-950"
        startIcon={<Icon as={Trash2} className="h-4 w-4" />}
        onClick={() => setIsOpen(true)}
      >
        <FormattedMessage id="categories.deleteButton" defaultMessage="Delete category" />
      </Button>
      {isOpen ? (
        <DeleteCategoryDialog
          category={category}
          others={categories.filter(({ id }) => id !== category.id)}
          onClose={() => setIsOpen(false)}
        />
      ) : null}
    </>
  )
}
