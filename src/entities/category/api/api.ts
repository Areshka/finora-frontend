import { type ApiEndpointType, client, setAuthorization } from '@/shared/services/api/api'

export type CategoriesApi = ApiEndpointType<'/api/v1/categories', 'get'>
export type Category = NonNullable<CategoriesApi['Data']>['data'][number]

export const getCategories = async (accessToken: string) => {
  const response = await client.GET('/api/v1/categories', {
    headers: setAuthorization(accessToken),
  })

  // The middleware throws on a failed request, so a missing body is a broken one
  if (!response.data) throw new Error('Empty response')

  return response.data.data
}
