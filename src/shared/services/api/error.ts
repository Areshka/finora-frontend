import { isOfType } from '@/shared/lib/is-of-type'

export type ApiResponseError = { error: string } | { errors: Record<string, string[]> }

export class ApiError extends Error {
  error: string | { errors: Record<string, string[]> }

  constructor(error: ApiResponseError) {
    super('Server returned error')
    this.name = 'ApiError'

    const flatError = 'error' in error ? error.error : error
    this.error = flatError
  }
}

export const isApiError = (error: unknown): error is ApiResponseError =>
  isOfType.object(error) && ('error' in error || 'errors' in error)
