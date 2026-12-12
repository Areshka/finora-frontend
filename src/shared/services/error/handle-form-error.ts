import { FieldValues, Path, UseFormSetError } from 'react-hook-form'

import { ErrorHandlerOptions } from './create-error-handler'
import { handleApiError } from './handle-api-error'

export const useHandleFormError = <TFormValues extends FieldValues>(
  setError: UseFormSetError<TFormValues>,
) => {
  const formErrorOptions: Partial<ErrorHandlerOptions> = {
    onFormFieldError: (fieldName, message) => {
      setError(fieldName as Path<TFormValues>, { message })
    },
  }

  return (error: unknown, options?: Partial<ErrorHandlerOptions>) => {
    handleApiError(error, { ...formErrorOptions, ...options })
  }
}
