'use client'

import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { useIntl } from 'react-intl'

import { cancelImport } from '@/entities/import'

import { toast } from '@/shared/components/ui/toaster'

import { handleApiError } from '@/shared/services/error'

export const useCancelImport = (id: string, onDone: () => void) => {
  const intl = useIntl()
  const router = useRouter()
  const { data: session } = useSession()

  const cancel = useMutation({
    mutationFn: () => cancelImport(session?.accessToken ?? '', id),
    onSuccess: () => {
      router.refresh()
      toast({
        variant: 'success',
        description: intl.formatMessage({
          id: 'imports.cancelled',
          defaultMessage: 'The import is cancelled',
        }),
      })
      onDone()
    },
    onError: (error) => handleApiError(error),
  })

  return { cancel: () => cancel.mutate(), isPending: cancel.isPending }
}
