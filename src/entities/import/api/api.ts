import { type ApiEndpointType, client, setAuthorization } from '@/shared/services/api/api'

export type ImportsApi = ApiEndpointType<'/api/v1/imports', 'get'>
export type StatementImport = NonNullable<ImportsApi['Data']>['data'][number]

/** The imports of the account, the newest first, up to 100. */
export const getImports = async (accessToken: string) => {
  const response = await client.GET('/api/v1/imports', {
    headers: setAuthorization(accessToken),
  })

  // The middleware throws on a failed request, so a missing body is a broken one
  if (!response.data) throw new Error('Empty response')

  return response.data.data
}

/** Removes every operation the import saved. */
export const cancelImport = async (accessToken: string, id: string) => {
  await client.DELETE('/api/v1/imports/{id}', {
    headers: setAuthorization(accessToken),
    params: { path: { id } },
  })
}
