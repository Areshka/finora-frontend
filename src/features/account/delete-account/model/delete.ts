import { useIntl } from 'react-intl'
import { useState } from 'react'

import { deleteAccount } from '@/entities/user'

import { toast } from '@/shared/components/ui/toaster'

import { handleApiError } from '@/shared/services/error'
import { setAuthorization } from '@/shared/services/headers'

export interface UseDeleteAccountProps {
  accessToken: string
  onSuccess?: () => void
}

export const useDeleteAccount = ({ accessToken, onSuccess }: UseDeleteAccountProps) => {
  const intl = useIntl()
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleDeleteAccount = async (event?: React.MouseEvent) => {
    event?.preventDefault()

    try {
      setIsLoading(true)

      const response = await deleteAccount({
        headers: setAuthorization(accessToken ?? ''),
      })

      if (response.success) {
        toast({
          variant: 'success',
          description: intl.formatMessage({
            id: 'account.delete.success',
            defaultMessage: 'Account deleted successfully',
          }),
        })
        setIsOpen(false)
        onSuccess?.()
      }
    } catch (error) {
      handleApiError(error)
    } finally {
      setIsLoading(false)
    }
  }

  return {
    isOpen,
    setIsOpen,
    isLoading,
    handleDeleteAccount,
  }
}
