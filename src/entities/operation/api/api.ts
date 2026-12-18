import { type ApiEndpointType, client, setAuthorization } from '@/shared/services/api/api'

import { NO_FILTERS, type OperationFilters } from '../lib/operations-query'

export type OperationsApi = ApiEndpointType<'/api/v1/operations', 'get'>
export type OperationMonth = NonNullable<OperationsApi['Data']>
export type Operation = OperationMonth['data'][number]

/** Operations per page, as the API pages them. */
export const OPERATIONS_PAGE_SIZE = 25

/** `month` is `YYYY-MM`, `page` counts from 1. */
export const getOperations = async (
  accessToken: string,
  month: string,
  page: number,
  { category, from, to, search }: OperationFilters = NO_FILTERS,
) => {
  const response = await client.GET('/api/v1/operations', {
    headers: setAuthorization(accessToken),
    params: {
      query: {
        month,
        page,
        // The serializer writes every key it is given, so an empty condition is not given
        ...(category && { categoryId: category }),
        ...(from && { amountFrom: from }),
        ...(to && { amountTo: to }),
        ...(search && { search }),
      },
    },
  })

  // The middleware throws on a failed request, so a missing body is a broken one
  if (!response.data) throw new Error('Empty response')

  return response.data
}

export type CreateOperationApi = ApiEndpointType<'/api/v1/operations', 'post'>
export type OperationInput = NonNullable<CreateOperationApi['Body']>
export type UpdateOperationApi = ApiEndpointType<'/api/v1/operations/{id}', 'put'>
export type UpdateOperationInput = NonNullable<UpdateOperationApi['Body']>

/** A manual operation: `date` is `YYYY-MM-DD`, `amount` is above zero, the type gives the sign. */
export const createOperation = async (accessToken: string, body: OperationInput) => {
  const response = await client.POST('/api/v1/operations', {
    headers: setAuthorization(accessToken),
    body,
  })

  if (!response.data) throw new Error('Empty response')

  return response.data
}

/** Replaces the values of an operation. */
export const updateOperation = async (
  accessToken: string,
  id: string,
  body: UpdateOperationInput,
) => {
  const response = await client.PUT('/api/v1/operations/{id}', {
    headers: setAuthorization(accessToken),
    params: { path: { id } },
    body,
  })

  if (!response.data) throw new Error('Empty response')

  return response.data
}

export const deleteOperation = async (accessToken: string, id: string) => {
  await client.DELETE('/api/v1/operations/{id}', {
    headers: setAuthorization(accessToken),
    params: { path: { id } },
  })
}
