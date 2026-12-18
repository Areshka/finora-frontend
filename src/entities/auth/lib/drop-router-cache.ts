'use server'

import { revalidatePath } from 'next/cache'

/**
 * Called after the state of the session changed. While a person was signed out or unconfirmed
 * Next prefetched pages and kept what the proxy answered then, such as the redirect of `/` to the
 * email confirmation; `router.refresh()` drops only the current route. `revalidatePath` in a
 * Server Action makes the client drop every prefetched route.
 */
export const dropRouterCache = async (): Promise<void> => {
  revalidatePath('/', 'layout')
}
