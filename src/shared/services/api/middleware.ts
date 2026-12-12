import { redirect } from 'next/navigation'
import { signOut } from 'next-auth/react'
import { Middleware } from 'openapi-fetch'

import { env } from '@/shared/env'

import { ApiError, isApiError } from '@/shared/services/api'

export const middleware: Middleware = {
  onResponse: async ({ response }) => {
    if (response.ok) return response

    let responseError: unknown
    try {
      responseError = await response.json()
    } catch {
      // Throw a generic error if JSON parsing fails
      throw new Error(
        `Request for ${response.url} failed with: HTTP error, status = ${response.status}`,
      )
    }

    // Handle unauthorized access (401 status code)
    if (response.status === 401) {
      if (env.IS_BROWSER) {
        await signOut({ redirect: true, callbackUrl: '/session-is-over' })
      } else {
        redirect('/session-is-over')
      }
    }

    // Handle known API errors
    if (isApiError(responseError)) {
      throw new ApiError(responseError)
    }

    // Throw unknown errors as-is
    throw responseError
  },
}
