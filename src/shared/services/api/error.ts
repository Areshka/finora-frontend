import { isOfType } from '@/shared/lib/is-of-type'

export type ApiResponseError = ({ error: string } | { errors: Record<string, string[]> }) & {
  operations?: number
}

export class ApiError extends Error {
  error: string | { errors: Record<string, string[]> }

  /** The HTTP status of the response. */
  status: number
  /** How many operations a category holds, when that is why it was not deleted. */
  operations?: number

  constructor(error: ApiResponseError, status: number) {
    super('Server returned error')
    this.name = 'ApiError'

    const flatError = 'error' in error ? error.error : error
    this.error = flatError
    this.status = status
    this.operations = error.operations
  }
}

export const isApiError = (error: unknown): error is ApiResponseError =>
  isOfType.object(error) && ('error' in error || 'errors' in error)
