import { PHASE_PRODUCTION_BUILD } from 'next/constants'

import { getPublicStats, type PublicStats } from '@/entities/stats'

/**
 * A build must pass without the API, so it renders the page without totals. Later a failure is
 * thrown on: Next then keeps serving the previous page and tries again.
 */
export const getHomeStats = async (): Promise<PublicStats | null> => {
  try {
    return await getPublicStats()
  } catch (error) {
    if (process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD) return null

    throw error
  }
}
