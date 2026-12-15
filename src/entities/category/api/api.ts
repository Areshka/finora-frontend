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

export const createCategory = async (
  accessToken: string,
  name: string,
  icon?: NonNullable<Category['icon']>,
) => {
  const response = await client.POST('/api/v1/categories', {
    headers: setAuthorization(accessToken),
    body: icon ? { name, icon } : { name },
  })

  if (!response.data) throw new Error('Empty response')

  return response.data
}

/** A category that holds operations needs `moveTo`; without it the API answers 409 with the count. */
export const deleteCategory = async (accessToken: string, id: string, moveTo?: string) => {
  await client.DELETE('/api/v1/categories/{id}', {
    headers: setAuthorization(accessToken),
    params: { path: { id }, query: moveTo ? { moveTo } : {} },
  })
}

const HOLDS = /holds (\d+) operations/

/** The number of operations from the 409 message of the API ("The category holds N operations"). */
export const parseHeldOperations = (message: string) => {
  const count = HOLDS.exec(message)?.[1]

  return count ? Number(count) : null
}
