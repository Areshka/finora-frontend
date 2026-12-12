import { useIntl } from 'react-intl'
import { useState } from 'react'

import { RESEND_TIME_LIMIT, resendVerificationCode } from '@/entities/auth'

import { toast } from '@/shared/components/ui/toaster'
import { ApiError } from '@/shared/services/api'
import { setAuthorization } from '@/shared/services/headers'
import { useTranslateValidation } from '@/shared/services/intl/validation-messages'

export const useResendVerificationEmail = ({ accessToken }: { accessToken: string }) => {
  const intl = useIntl()
  const translate = useTranslateValidation()
  const [isDisabled, setIsDisabled] = useState(false)

  const handleClick = async () => {
    setIsDisabled(true)

    try {
      await resendVerificationCode({ headers: setAuthorization(accessToken) })

      toast({
        // An early request sends nothing, so do not claim that this one did
        description: intl.formatMessage({
          id: 'auth.code.sent',
          defaultMessage: 'A new code is sent at most once a minute. Please check your email.',
        }),
        variant: 'success',
      })
    } catch (error) {
      toast({
        variant: 'error',
        description:
          error instanceof ApiError && typeof error.error === 'string'
            ? translate(error.error)
            : intl.formatMessage({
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
