import { ApiError } from '../api/error'

export interface ErrorHandlerOptions {
  onApiError: (message: string) => void
  onFormFieldError: (fieldName: string, message: string) => void
  onUnknownError: (error: unknown) => void
}

const handleFormFieldErrors = (
  errors: Record<string, string[]>,
  onFormFieldError: ErrorHandlerOptions['onFormFieldError'],
): void => {
  Object.entries(errors).forEach(([fieldName, messages]) => {
    if (messages.length > 0 && messages[0]) {
      onFormFieldError(fieldName, messages[0])
    }
  })
}

const handleApiError = (error: ApiError, options: ErrorHandlerOptions): void => {
  if (typeof error.error === 'string') {
    options.onApiError(error.error)
  } else if (error.error.errors) {
    handleFormFieldErrors(error.error.errors, options.onFormFieldError)
  }
}

const errorHandler = (error: unknown, options: ErrorHandlerOptions): void => {
  if (error instanceof ApiError) {
    handleApiError(error, options)
  } else {
    options.onUnknownError(error)
  }
}

export const createErrorHandler = (defaultOptions: Partial<ErrorHandlerOptions>) => {
  return (error: unknown, options?: Partial<ErrorHandlerOptions>) => {
    const mergedOptions: ErrorHandlerOptions = {
      onApiError: console.error,
      onFormFieldError: (fieldName, message) => console.error(`${fieldName}: ${message}`),
      onUnknownError: console.error,
      ...defaultOptions,
      ...options,
    }

    errorHandler(error, mergedOptions)
  }
}
