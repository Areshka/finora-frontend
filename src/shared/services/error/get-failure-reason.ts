import { ApiError } from '../api/error'

/** `missing`: the record is not there; `failure`: anything that may work on another try. */
export type FailureReason = 'missing' | 'too-many-requests' | 'failure'

/** Why a request failed, by the status of the response and never by its text. */
export const getFailureReason = (error: unknown): FailureReason => {
  const status = error instanceof ApiError ? error.status : null

  if (status === 404) return 'missing'
  if (status === 429) return 'too-many-requests'

  return 'failure'
}
