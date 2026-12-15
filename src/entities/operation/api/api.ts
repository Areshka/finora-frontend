import { type ApiEndpointType, client, setAuthorization } from '@/shared/services/api/api'

export type OperationsApi = ApiEndpointType<'/api/v1/operations', 'get'>
export type OperationMonth = NonNullable<OperationsApi['Data']>
export type Operation = OperationMonth['data'][number]

/** Operations per page, as the API pages them. */
export const OPERATIONS_PAGE_SIZE = 25

/** `month` is `YYYY-MM`, `page` counts from 1. */
export const getOperations = async (accessToken: string, month: string, page: number) => {
  const response = await client.GET('/api/v1/operations', {
    headers: setAuthorization(accessToken),
    params: { query: { month, page } },
  })

  // The middleware throws on a failed request, so a missing body is a broken one
  if (!response.data) throw new Error('Empty response')

  return response.data
}
