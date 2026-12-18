import { withAuth } from 'next-auth/middleware'
import { i18nRouter } from 'next-i18n-router'
import { NextResponse } from 'next/server'

import { i18nConfig } from '@/shared/services/intl/i18n.config'

const delocalizePathname = (pathname: string): string => {
  const { locales } = i18nConfig
  const segments = pathname.split('/')

  if (segments.length > 1 && segments[1] && locales.includes(segments[1])) {
    return `/${segments.slice(2).join('/')}`
  }

  return pathname
}

const removeTrailingSlash = (pathname: string): string => {
  return pathname.endsWith('/') && pathname !== '/' ? pathname.slice(0, -1) : pathname
}

const getLocaleFromPath = (path: string): string => {
  const { locales } = i18nConfig
  const segments = path.split('/')

  if (segments.length > 1 && locales.includes(segments[1] ?? '')) {
    return segments[1] ?? ''
  }

  return ''
}

const PROTECTED_PAGES = [
  '/account',
  '/dashboard',
  '/sign-up/verify-email',
  '/import',
  '/imports',
  '/operations',
  '/categories',
]

const AUTHENTICATION_PAGES = [
  '/sign-in',
  '/sign-up',
  '/forgot-password',
  '/reset-password',
  '/authorize',
]

const isProtectedPage = (pathname: string) =>
  PROTECTED_PAGES.some((path) => pathname.startsWith(path))
const isAuthenticationPage = (pathname: string) =>
  AUTHENTICATION_PAGES.some((path) => pathname.startsWith(path))

export default withAuth(
  (req) => {
    const {
      nextUrl: { pathname },
      nextauth: { token },
    } = req

    const normalizePath = removeTrailingSlash(delocalizePathname(pathname))

    const i18nRouterResponse = i18nRouter(req, i18nConfig)

    const redirect = (url: string, targetPath: string) => {
      const newUrl = new URL(url)
      const currentPath = delocalizePathname(newUrl.pathname)

      if (currentPath === targetPath) {
        return i18nRouterResponse
      }

      const locale = getLocaleFromPath(newUrl.pathname)
      const redirectUrl = new URL(locale ? `/${locale}${targetPath}` : targetPath, url)

      return NextResponse.redirect(redirectUrl)
    }

    const { accessTokenData, error } = token ?? {}
    const isAuthenticated = !!accessTokenData && !error

    // Open to everyone, but an unconfirmed person only gets the confirmation
    if (normalizePath === '/' || normalizePath === '/guide') {
      if (!isAuthenticated || accessTokenData.confirmed) return i18nRouterResponse

      return redirect(req.url, '/sign-up/verify-email')
    }

    // An expired access token is not a reason to leave: the page renews it
    if (isProtectedPage(normalizePath) && !isAuthenticated) {
      return redirect(req.url, '/sign-in')
    }

    if (
      isAuthenticated &&
      (isAuthenticationPage(normalizePath) || isProtectedPage(normalizePath))
    ) {
      const isEmailVerified = accessTokenData.confirmed

      if (!isEmailVerified) {
        return redirect(req.url, '/sign-up/verify-email')
      }

      if (isAuthenticationPage(normalizePath) && !normalizePath.startsWith('/sign-up')) {
        return redirect(req.url, '/dashboard')
      }

      if (normalizePath === '/sign-up') {
        return redirect(req.url, '/dashboard')
      }
    }

    return i18nRouterResponse
  },
  { callbacks: { authorized: () => true } },
)
// only applies this middleware to files in the app directory
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|static|manifest.webmanifest|robots.txt|sitemap.xml|common/).*)',
  ],
}
