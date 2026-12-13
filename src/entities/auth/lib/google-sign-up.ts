/**
 * What the terms step needs to create the account. The web server puts it in a cookie after
 * Google, so that neither a link nor another site can choose it.
 */
export const GOOGLE_SIGN_UP_COOKIE = 'google-sign-up'

/** As long as the API keeps the ticket. */
export const GOOGLE_SIGN_UP_SECONDS = 15 * 60

/** The API's answer to a sign-up that can no longer be finished. */
export const GOOGLE_SIGN_UP_EXPIRED = 'This sign-up has expired. Continue with Google again'

export interface GoogleSignUp {
  ticket: string
  email: string
}

export const readGoogleSignUp = (): GoogleSignUp | null => {
  const prefix = `${GOOGLE_SIGN_UP_COOKIE}=`
  const stored = document.cookie.split('; ').find((entry) => entry.startsWith(prefix))

  return stored
    ? (JSON.parse(decodeURIComponent(stored.slice(prefix.length))) as GoogleSignUp)
    : null
}

export const clearGoogleSignUp = (): void => {
  document.cookie = `${GOOGLE_SIGN_UP_COOKIE}=; path=/; max-age=0`
}
