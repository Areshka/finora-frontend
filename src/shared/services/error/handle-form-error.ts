import { FieldValues, Path, UseFormSetError } from 'react-hook-form'
import { useIntl } from 'react-intl'

import { toast } from '@/shared/components/ui/toaster'
import { useTranslateValidation } from '@/shared/services/intl/validation-messages'

import { ErrorHandlerOptions } from './create-error-handler'
import { handleApiError } from './handle-api-error'

export const useHandleFormError = <TFormValues extends FieldValues>(
  setError: UseFormSetError<TFormValues>,
) => {
  const intl = useIntl()
  const translate = useTranslateValidation()

  const formErrorOptions: Partial<ErrorHandlerOptions> = {
    onFormFieldError: (fieldName, message) => {
      setError(fieldName as Path<TFormValues>, { message })
    },
    onApiError: (message) => {
      toast({
        title: intl.formatMessage({ id: 'common.error', defaultMessage: 'Error' }),
        description: translate(message),
        variant: 'error',
      })
    },
    onUnknownError: () => {
      toast({
        title: intl.formatMessage({ id: 'common.unknownError', defaultMessage: 'Unknown Error' }),
        description: intl.formatMessage({
          id: 'common.somethingWrong',
          defaultMessage: 'Something went wrong. Please try again later.',
        }),
        variant: 'error',
      })
    },
  }

  return (error: unknown, options?: Partial<ErrorHandlerOptions>) => {
    handleApiError(error, { ...formErrorOptions, ...options })
  }
}
