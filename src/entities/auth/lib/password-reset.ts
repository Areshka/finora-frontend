/**
 * What the step that sets the new password needs from the step before it. Kept in the
 * tab, because a token in the address would stay in history and server logs.
 */
const KEY = 'password-reset'

/** The API's answer to a reset that can no longer be finished. */
export const PASSWORD_RESET_EXPIRED = 'This password reset has expired. Request a new code'

export interface PasswordReset {
  email: string
  token: string
}

export const savePasswordReset = (reset: PasswordReset): void => {
  sessionStorage.setItem(KEY, JSON.stringify(reset))
}

export const readPasswordReset = (): PasswordReset | null => {
  const stored = sessionStorage.getItem(KEY)

  return stored ? (JSON.parse(stored) as PasswordReset) : null
}

export const clearPasswordReset = (): void => {
  sessionStorage.removeItem(KEY)
}
