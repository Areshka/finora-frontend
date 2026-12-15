import { getServerSession } from 'next-auth'
import NextTopLoader from 'nextjs-toploader'

import { authConfig } from '@/auth'

import { ReactQueryProvider } from '@/shared/providers/react-query-provider'
import { getCurrentLocaleByParam, locales } from '@/shared/services/intl/i18n.config'
import { NextAuthProvider } from '@/application/providers/next-auth-provider'
import { ServerIntlProvider } from '@/application/providers/server-intl-provider'
import { ThemeProvider } from '@/application/providers/theme-provider'
import { bodyFont, headingFont } from '@/shared/fonts/fonts'
import { getDirection, getServerIntl } from '@/shared/services/intl/intl.server'

import { Toaster } from '@/shared/components/ui/toaster'
import { env } from '@/shared/env'
import { GooglePopupReturn } from '@/features/auth-customer/google-sign-in'
import { RefreshSession } from '@/features/refresh-session'

import '../../globals.css'

export const metadata = {
  metadataBase: new URL(env.APP_URL),
  title: 'Finora',
  description: 'Personal finance management',
  icons: {
    icon: '/static/icons/manifest-icon-192.png',
    shortcut: '/favicon.ico',
    apple: '/static/apple-touch-icons/apple-icon-180.png',
  },
}

// Prerender every locale; unknown locales return 404 instead of falling back to the default
// eslint-disable-next-line @typescript-eslint/naming-convention -- name is fixed by Next.js
export const dynamicParams = false

export const generateStaticParams = () => locales.map((locale) => ({ locale }))

interface RootLayoutProps {
  params: Promise<{ locale: string }>
  children: React.ReactNode
}

const RootLayout = async ({ children, params }: RootLayoutProps) => {
  const { locale } = await params
  const currentLocale = getCurrentLocaleByParam(locale)
  const intl = await getServerIntl(currentLocale)
  const dir = getDirection(currentLocale)
  // Read here, so the header knows from the first render whether to show its links
  const session = await getServerSession(authConfig)

  return (
    <html
      className={`flex flex-col min-h-screen ${headingFont.variable} ${bodyFont.variable}`}
      suppressHydrationWarning
      lang={currentLocale}
      dir={dir}
    >
      <head>
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      </head>
      <body className="flex flex-col flex-1" suppressHydrationWarning>
        <NextTopLoader showSpinner={false} color="var(--primary)" height={4} />
        <ServerIntlProvider locale={currentLocale} messages={intl.messages}>
          <NextAuthProvider session={session}>
            <ReactQueryProvider>
              <RefreshSession />
              <GooglePopupReturn />
              <ThemeProvider>{children}</ThemeProvider>
              <Toaster />
            </ReactQueryProvider>
          </NextAuthProvider>
        </ServerIntlProvider>
      </body>
    </html>
  )
}

export default RootLayout
