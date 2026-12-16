import { type ApiEndpointType, client, setAuthorization } from '@/shared/services/api/api'

export type DashboardApi = ApiEndpointType<'/api/v1/dashboard', 'get'>
export type Dashboard = NonNullable<DashboardApi['Data']>

/** The sums of a month, `YYYY-MM`. */
export const getDashboard = async (accessToken: string, month: string) => {
  const response = await client.GET('/api/v1/dashboard', {
    headers: setAuthorization(accessToken),
    params: { query: { month } },
  })

  // The middleware throws on a failed request, so a missing body is a broken one
  if (!response.data) throw new Error('Empty response')

  return response.data
}
