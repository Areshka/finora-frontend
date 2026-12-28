'use client'

import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { useState } from 'react'
import { useIntl } from 'react-intl'

import { deleteCategory } from '@/entities/category'

import { toast } from '@/shared/components/ui/toaster'
import { ApiError } from '@/shared/services/api'
import { type FailureReason, getFailureReason } from '@/shared/services/error'
import { localizePath } from '@/shared/services/intl/localize-path'
import { usePageLocale } from '@/shared/services/intl/use-page-locale'

/** The number of operations that keep the category from being deleted. */
const getHeldOperations = (error: unknown): number | null =>
  error instanceof ApiError && error.status === 409 ? (error.operations ?? null) : null

/** The category chosen for the operations is not there; nothing has changed. */
const isMoveToMissing = (error: unknown): boolean =>
  error instanceof ApiError &&
  error.status === 422 &&
  typeof error.error !== 'string' &&
  !!error.error.errors.moveTo

const getFailure = (error: unknown): FailureReason | 'move-to-missing' | null => {
  // Asking for a replacement is the next step, not a failure
  if (!error || getHeldOperations(error) !== null) return null

  return isMoveToMissing(error) ? 'move-to-missing' : getFailureReason(error)
}

/**
 * Deleting a category: first without a replacement. A category that holds operations is refused
 * with their number, and then a replacement is asked for.
 */
export const useDeleteCategory = (id: string, onDone: () => void) => {
  const intl = useIntl()
  const router = useRouter()
  const locale = usePageLocale()
  const { data: session } = useSession()
  const [held, setHeld] = useState<number | null>(null)
  const [missing, setMissing] = useState<string[]>([])

  const leave = () => {
    router.replace(localizePath('/categories', locale))
    router.refresh()
  }

  const remove = useMutation({
    // Offline it fails at once, instead of waiting and deleting later on its own
    networkMode: 'always',
    mutationFn: (moveTo?: string) => deleteCategory(session?.accessToken ?? '', id, moveTo),
    onSuccess: () => {
      leave()
      toast({
        variant: 'success',
        description: intl.formatMessage({
          id: 'categories.deleted',
          defaultMessage: 'The category is deleted',
        }),
      })
      onDone()
    },
    onError: (error, moveTo) => {
      const count = getHeldOperations(error)

      if (count !== null) {
        setHeld(count)
        // The choice may be old: a category could be added in another tab
        router.refresh()
        return
      }

      if (moveTo && isMoveToMissing(error)) {
        setMissing((ids) => [...ids, moveTo])
        router.refresh()
        return
      }

      if (getFailureReason(error) !== 'missing') return

      // The dialog closes first: while open, it hides the toast from a screen reader
      onDone()
      leave()
      toast({
        variant: 'info',
        description: intl.formatMessage({
          id: 'categories.alreadyDeleted',
          defaultMessage: 'This category is already deleted',
        }),
      })
    },
  })

  return {
    /** The number of operations the category holds, once the API has said so. */
    held,
    /** The categories the API has refused as a replacement: they are deleted. */
    missing,
    /** Why the last try failed; `null` once another one starts. */
    failure: getFailure(remove.error),
    remove: (moveTo?: string) => remove.mutate(moveTo),
    isPending: remove.isPending,
  }
}
