'use client'

import { useMutation } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import { useIntl } from 'react-intl'

import { deleteOperation } from '@/entities/operation'

import { toast } from '@/shared/components/ui/toaster'

import { handleApiError } from '@/shared/services/error'

import { useManageOperation } from './manage-operation-context'

export const useDeleteOperation = (id: string, onDone: () => void) => {
  const intl = useIntl()
  const { data: session } = useSession()
  const { onDeleted } = useManageOperation()

  const remove = useMutation({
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
    onError: (error) => handleApiError(error),
  })

  return { remove: () => remove.mutate(), isPending: remove.isPending }
}
