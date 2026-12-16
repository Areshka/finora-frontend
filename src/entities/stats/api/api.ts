import { type ApiEndpointType, sessionClient } from '@/shared/services/api/api'

export type PublicStatsApi = ApiEndpointType<'/api/v1/stats/public', 'get'>

export type PublicStats = NonNullable<PublicStatsApi['Data']> & {
  /** When these totals were read, so the page can say how old they are. */
  readAt: string
}

const TIMEOUT_MS = 5000

/** Totals over all accounts, for a guest. Read on the server, without a session. */
export const getPublicStats = async (): Promise<PublicStats> => {
  const { data } = await sessionClient.GET('/api/v1/stats/public', {
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })

  // This client has no middleware, so a failed status does not throw by itself
  if (!data) throw new Error('The public totals could not be read')

  return { ...data, readAt: new Date().toISOString() }
}
