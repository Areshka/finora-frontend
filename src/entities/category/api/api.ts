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
  color?: number,
) => {
  const response = await client.POST('/api/v1/categories', {
    headers: setAuthorization(accessToken),
    body: { name, ...(icon && { icon }), ...(color && { color }) },
  })

  if (!response.data) throw new Error('Empty response')

  return response.data
}

export const updateCategory = async (
  accessToken: string,
  id: string,
  body: { name: string; icon: Category['icon']; color: number },
) => {
  await client.PATCH('/api/v1/categories/{id}', {
    params: { path: { id } },
    headers: setAuthorization(accessToken),
    body,
  })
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
