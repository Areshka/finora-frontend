'use client'

import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { useState } from 'react'
import { useIntl } from 'react-intl'

import { deleteCategory, parseHeldOperations } from '@/entities/category'

import { toast } from '@/shared/components/ui/toaster'
import { ApiError } from '@/shared/services/api'
import { handleApiError } from '@/shared/services/error'
import { localizePath } from '@/shared/services/intl/localize-path'
import { usePageLocale } from '@/shared/services/intl/use-page-locale'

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

  const remove = useMutation({
    mutationFn: (moveTo?: string) => deleteCategory(session?.accessToken ?? '', id, moveTo),
    onSuccess: () => {
      router.replace(localizePath('/categories', locale))
      router.refresh()
      toast({
        variant: 'success',
        description: intl.formatMessage({
          id: 'categories.deleted',
          defaultMessage: 'The category is deleted',
        }),
      })
      onDone()
    },
    onError: (error) => {
      const count =
        error instanceof ApiError && typeof error.error === 'string'
          ? parseHeldOperations(error.error)
          : null

      if (count !== null) {
        setHeld(count)
        return
      }

      handleApiError(error)
    },
  })

  return {
    /** The number of operations the category holds, once the API has said so. */
    held,
    remove: (moveTo?: string) => remove.mutate(moveTo),
    isPending: remove.isPending,
  }
}
