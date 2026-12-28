'use client'

import { useMutation } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import { useIntl } from 'react-intl'

import { deleteOperation } from '@/entities/operation'

import { toast } from '@/shared/components/ui/toaster'

import { getFailureReason } from '@/shared/services/error'

import { useManageOperation } from './manage-operation-context'

export const useDeleteOperation = (id: string, onDone: () => void) => {
  const intl = useIntl()
  const { data: session } = useSession()
  const { onDeleted } = useManageOperation()

  const remove = useMutation({
    // Offline it fails at once, instead of waiting and deleting later on its own
    networkMode: 'always',
    mutationFn: () => deleteOperation(session?.accessToken ?? '', id),
    onSuccess: () => {
      onDeleted()
      toast({
        variant: 'success',
        description: intl.formatMessage({
          id: 'operationForm.deleted',
          defaultMessage: 'The operation is deleted',
        }),
      })
      onDone()
    },
    onError: (error) => {
      if (getFailureReason(error) !== 'missing') return

      // The dialog closes first: while open, it hides the toast from a screen reader
      onDone()
      onDeleted()
      toast({
        variant: 'info',
        description: intl.formatMessage({
          id: 'operation.alreadyDeleted',
          defaultMessage: 'This operation is already deleted',
        }),
      })
    },
  })

  return {
    remove: () => remove.mutate(),
    isPending: remove.isPending,
    /** Why the last try failed; `null` once another one starts. */
    failure: remove.error ? getFailureReason(remove.error) : null,
  }
}
