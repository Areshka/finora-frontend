import createClient, { FetchResponse, RequestOptions } from 'openapi-fetch'

import { env } from '@/shared/env'

import { paths } from './api-types'
import { middleware } from './middleware'

export interface ApiEndpointType<
  TPath extends keyof paths,
  TMethod extends keyof paths[TPath],
  TContentType extends `${string}/${string}` = 'application/json',
> {
  Endpoint: paths[TPath][TMethod]
  Request: RequestOptions<paths[TPath][TMethod]>
  Body: RequestOptions<paths[TPath][TMethod]>['body']
  Params: RequestOptions<paths[TPath][TMethod]>['params']
  Response: FetchResponse<
    paths[TPath][TMethod] & Record<string | number, any>,
    RequestOptions<paths[TPath][TMethod]>,
    TContentType
  >
  Data: FetchResponse<
    paths[TPath][TMethod] & Record<string | number, any>,
    RequestOptions<paths[TPath][TMethod]>,
    TContentType
  >['data']
  Error: FetchResponse<
    paths[TPath][TMethod] & Record<string | number, any>,
    RequestOptions<paths[TPath][TMethod]>,
    TContentType
  >['error']
}

type CommonType = string | number | boolean

/**
 * Transforms a query parameter object into a query string.
 *
 * @example
 * querySerializer({ foo: 'bar', baz: [1, 2] })
 * output: "foo=bar&baz[]=1&baz[]=2"
 *
 * @param {Record<string, unknown>} queryParams
 * Query parameter object.
 *
 * @returns {string}
 * Query string.
 */
export const querySerializer = (queryParams: Record<string, unknown>): string => {
  const entries = Object.entries(queryParams)

  const queryStrings = entries.flatMap(([name, value]) => {
    if (Array.isArray(value)) {
      return value.map((item) => `${name}[]=${encodeURIComponent(item as CommonType)}`)
    }

    return `${name}=${encodeURIComponent(value as CommonType)}`
  })

  return queryStrings.join('&')
}

export const setAuthorization = (accessToken: string) =>
  accessToken
    ? {
        Authorization: `Bearer ${accessToken}`,
      }
    : {}

const createPlainClient = () => {
  const baseUrl = env.API_URL
  const client = createClient<paths>({
    baseUrl,
    querySerializer,
    fetch: (request) => fetch(request),
  })

  return client
}

const createApiClient = () => {
  const client = createPlainClient()

  client.use(middleware)

  return client
}

export const client = createApiClient()

/** Without the 401 sign-out: for the calls with which NextAuth itself manages a session. */
export const sessionClient = createPlainClient()
