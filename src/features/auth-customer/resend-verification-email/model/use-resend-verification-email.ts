import { useIntl } from 'react-intl'
import { useState } from 'react'

import { RESEND_TIME_LIMIT, resendVerificationCode } from '@/entities/auth'

import { toast } from '@/shared/components/ui/toaster'
import { setAuthorization } from '@/shared/services/headers'

export const useResendVerificationEmail = ({ accessToken }: { accessToken: string }) => {
  const intl = useIntl()
  const [isDisabled, setIsDisabled] = useState(false)

  const handleClick = async () => {
    setIsDisabled(true)

    try {
      await resendVerificationCode({ headers: setAuthorization(accessToken) })

      toast({
        description: intl.formatMessage({
          id: 'auth.code.sent',
          defaultMessage: 'Verification code has been re-sent. Please check your email.',
        }),
        variant: 'success',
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
