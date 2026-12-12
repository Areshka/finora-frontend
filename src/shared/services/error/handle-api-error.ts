import { toast } from '@/shared/components/ui/toaster'

import { ErrorHandlerOptions, createErrorHandler } from './create-error-handler'

const defaultOptions: Partial<ErrorHandlerOptions> = {
  onApiError: (message: string) => {
    toast({
      title: 'Error',
      description: message,
      variant: 'error',
    })
  },
  onUnknownError: () => {
    toast({
      title: 'Unknown Error',
      description: 'Something went wrong. Please try again later.',
      variant: 'error',
    })
  },
}

export const handleApiError = createErrorHandler(defaultOptions)
