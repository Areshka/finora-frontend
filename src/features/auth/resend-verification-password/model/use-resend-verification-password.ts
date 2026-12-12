import { useIntl } from 'react-intl'
import { useState } from 'react'

import { RESEND_TIME_LIMIT } from '@/entities/auth'

import { toast } from '@/shared/components/ui/toaster'

export interface UseResendVerificationPasswordProps {
  onResend: () => Promise<void>
}

export const useResendVerificationPassword = ({ onResend }: UseResendVerificationPasswordProps) => {
  const intl = useIntl()
  const [isDisabled, setIsDisabled] = useState(false)

  const handleClick = async () => {
    setIsDisabled(true)

    try {
      await onResend()

      toast({
        variant: 'success',
        // An early request sends nothing, so do not claim that this one did
        description: intl.formatMessage({
          id: 'auth.code.sent',
          defaultMessage: 'A new code is sent at most once a minute. Please check your email.',
        }),
      })
    } catch (_error) {
      toast({
        variant: 'error',
        description: intl.formatMessage({
          id: 'common.somethingWrong',
          defaultMessage: 'Something went wrong. Please try again later.',
        }),
      })
      setIsDisabled(false)
    }

    setTimeout(() => {
      setIsDisabled(false)
    }, RESEND_TIME_LIMIT)
  }

  return { isDisabled, handleClick }
}
