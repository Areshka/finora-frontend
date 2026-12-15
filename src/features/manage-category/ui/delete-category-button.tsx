'use client'

import { Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useIntl } from 'react-intl'

import { FormattedMessage } from '@/shared/components/intl'
import type { Category } from '@/entities/category'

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
  const { held, remove, isPending } = useDeleteCategory(category.id, onClose)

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
          <AlertDialogDescription>
            {held === null ? (
              <FormattedMessage
                id="categories.deleteWarning"
                defaultMessage="The category will be removed. This cannot be undone."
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

        {held !== null ? (
          <Select value={moveTo} onValueChange={setMoveTo}>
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
              {others.map((other) => (
                <SelectItem key={other.id} value={other.id}>
                  {other.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : null}

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>
            <FormattedMessage id="common.cancel" defaultMessage="Cancel" />
          </AlertDialogCancel>
          <Button
            variant="destructive"
            loading={isPending}
            disabled={isPending || (held !== null && !moveTo)}
            onClick={() => remove(held === null ? undefined : moveTo)}
          >
            {held === null ? (
              <FormattedMessage id="categories.delete" defaultMessage="Delete" />
            ) : (
              <FormattedMessage id="categories.moveAndDelete" defaultMessage="Move and delete" />
            )}
          </Button>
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
  const intl = useIntl()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="h-11 w-11 shrink-0 text-muted-foreground hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950 dark:hover:text-red-200"
        aria-label={intl.formatMessage(
          { id: 'categories.deleteLabel', defaultMessage: 'Delete the category {name}' },
          { name: category.name },
        )}
        onClick={() => setIsOpen(true)}
      >
        <Icon as={Trash2} className="h-4 w-4" />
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
