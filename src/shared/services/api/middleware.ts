import { jwtDecode } from 'jwt-decode'
import { redirect } from 'next/navigation'
import { getSession, signOut } from 'next-auth/react'
import { Middleware } from 'openapi-fetch'

import { env } from '@/shared/env'

import { ApiError, isApiError } from '@/shared/services/api'

/** True when the access token of the header has expired, or will within `aheadSeconds`. */
const isStale = (authorization: string, aheadSeconds = 0): boolean => {
  try {
    const { exp } = jwtDecode(authorization.replace('Bearer ', ''))

    return !!exp && exp < Date.now() / 1000 + aheadSeconds
  } catch {
    return false
  }
}

export const middleware: Middleware = {
  // The API writes its emails in the language of the screen, not in the browser's preference
  onRequest: async ({ request }) => {
    if (env.IS_BROWSER) {
      request.headers.set('Accept-Language', document.documentElement.lang)

      // A page left open, or a computer that slept, may hold a token that has expired
      const authorization = request.headers.get('Authorization')

      if (authorization && isStale(authorization, 10)) {
        const session = await getSession()

        if (session?.accessToken) {
          request.headers.set('Authorization', `Bearer ${session.accessToken}`)
        }
      }
    }

    return request
  },
  onResponse: async ({ request, response }) => {
    if (response.ok) return response

    let responseError: unknown
    try {
      responseError = await response.json()
    } catch {
      // Throw a generic error if JSON parsing fails
      throw new Error(
        // Without the query: it may hold the search and the amounts, and this is logged
        `Request for ${response.url.split('?')[0]} failed with: HTTP error, status = ${response.status}`,
      )
    }

    // A 401 ends the session only for a call made with a current token: a wrong password is
    // also a 401, and an expired token only means that it could not be renewed just now
    const authorization = request.headers.get('Authorization')

    if (response.status === 401 && authorization && !isStale(authorization)) {
      if (env.IS_BROWSER) {
        await signOut({ redirect: true, callbackUrl: '/session-is-over' })
      } else {
        redirect('/session-is-over')
      }
    }

    // Handle known API errors
    if (isApiError(responseError)) {
      throw new ApiError(responseError, response.status)
    }

    // Throw unknown errors as-is
    throw responseError
  },
}
