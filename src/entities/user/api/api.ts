import { type ApiEndpointType, client, setAuthorization } from '@/shared/services/api/api'

export type UserApi = ApiEndpointType<'/api/v1/users/me', 'get'>
export type User = NonNullable<UserApi['Data']>['data']

export type UpdateUserApi = ApiEndpointType<'/api/v1/users/me', 'patch'>
/** A partial update: a missing field stays, `null` or an empty phone clears it. */
export type UpdateUserBody = NonNullable<UpdateUserApi['Body']>

export type ChangePasswordApi = ApiEndpointType<'/api/v1/users/me/password', 'put'>
export type ChangePasswordBody = NonNullable<ChangePasswordApi['Body']>

export const getUser = async (accessToken: string) => {
  const response = await client.GET('/api/v1/users/me', {
    headers: setAuthorization(accessToken),
  })

  // The middleware throws on a failed request, so a missing body is a broken one
  if (!response.data) throw new Error('Empty response')

  return response.data.data
}

export const updateUser = async (accessToken: string, body: UpdateUserBody) => {
  const response = await client.PATCH('/api/v1/users/me', {
    headers: setAuthorization(accessToken),
    body,
  })

  if (!response.data) throw new Error('Empty response')

  return response.data.data
}

export const changePassword = async (accessToken: string, body: ChangePasswordBody) => {
  await client.PUT('/api/v1/users/me/password', {
    headers: setAuthorization(accessToken),
    body,
  })
}

/** The password is needed when the account has one. The body is sent even when empty: the API marks it required. */
export const deleteAccount = async (accessToken: string, currentPassword?: string) => {
  await client.DELETE('/api/v1/users/me', {
    headers: setAuthorization(accessToken),
    body: currentPassword ? { currentPassword } : {},
  })
}
