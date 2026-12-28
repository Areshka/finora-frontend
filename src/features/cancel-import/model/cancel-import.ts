'use client'

import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { useIntl } from 'react-intl'

import { cancelImport } from '@/entities/import'

import { toast } from '@/shared/components/ui/toaster'

import { getFailureReason } from '@/shared/services/error'

export const useCancelImport = (id: string, onDone: () => void) => {
  const intl = useIntl()
  const router = useRouter()
  const { data: session } = useSession()

  const cancel = useMutation({
    // Offline it fails at once, instead of waiting and cancelling later on its own
    networkMode: 'always',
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
    onError: (error) => {
      if (getFailureReason(error) !== 'missing') return

      // The dialog closes first: while open, it hides the toast from a screen reader
      onDone()
      router.refresh()
      toast({
        variant: 'info',
        description: intl.formatMessage({
          id: 'imports.alreadyCancelled',
          defaultMessage: 'This import is already cancelled, or its operations are deleted',
        }),
      })
    },
  })

  return {
    cancel: () => cancel.mutate(),
    isPending: cancel.isPending,
    /** Why the last try failed; `null` once another one starts. */
    failure: cancel.error ? getFailureReason(cancel.error) : null,
  }
}
