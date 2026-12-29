import { describe, expect, it } from 'vitest'

import { ApiError } from '../api/error'

import { getFailureReason } from './get-failure-reason'

describe('getFailureReason', () => {
  it.each([
    [404, 'missing'],
    [409, 'failure'],
    [422, 'failure'],
    [429, 'too-many-requests'],
    [500, 'failure'],
  ])('reads the status %i as "%s"', (status, reason) => {
    expect(getFailureReason(new ApiError({ error: 'Any text' }, status))).toBe(reason)
  })

  it('does not look at the text', () => {
    expect(getFailureReason(new ApiError({ error: 'Not Found' }, 500))).toBe('failure')
  })

  it('takes a lost connection and a response that is not JSON for a failure', () => {
    expect(getFailureReason(new TypeError('Failed to fetch'))).toBe('failure')
    expect(getFailureReason(new Error('HTTP error, status = 502'))).toBe('failure')
  })
})
