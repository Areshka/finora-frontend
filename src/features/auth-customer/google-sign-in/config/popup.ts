/**
 * Google opens in a window of its own. The window goes through the usual redirects and, back
 * from Google, tells the page that opened it where it ended up; that page then goes there.
 */

/** The page the window starts on. */
export const GOOGLE_POPUP_PATH = '/google-popup'

/** Kept by the window across the trip to Google: which page is waiting for it. */
export const GOOGLE_POPUP_KEY = 'google-popup'

/** A channel, and not `window.opener`, which Google's pages may cut off. */
export const popupChannel = (attempt: string): string => `google-sign-in:${attempt}`
