'use client'

import { usePathname } from 'next/navigation'
import { IntlProvider } from 'react-intl'

import { ThemeProvider } from '@/application/providers/theme-provider'
import en from '@/application/locales/en/en.json'
import uk from '@/application/locales/uk/uk.json'
import { ErrorScreen, type ErrorScreenProps } from '@/widgets/error-screen'

import { bodyFont, headingFont } from '@/shared/fonts/fonts'
import { getCurrentLocaleByParam } from '@/shared/services/intl/i18n.config'

import './globals.css'

const messages = { en, uk }

// Replaces the root layout when that fails, so the document and the texts are set up here
const GlobalError = (props: ErrorScreenProps) => {
  const locale = getCurrentLocaleByParam(usePathname()?.split('/')[1] ?? '')

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`flex flex-col min-h-screen ${headingFont.variable} ${bodyFont.variable}`}
    >
      <body className="flex flex-col flex-1">
        <IntlProvider locale={locale} messages={messages[locale]}>
          <ThemeProvider>
            <ErrorScreen {...props} />
          </ThemeProvider>
        </IntlProvider>
      </body>
    </html>
  )
}

export default GlobalError
