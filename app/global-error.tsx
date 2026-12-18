'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { IntlProvider } from 'react-intl'

import { ThemeProvider } from '@/application/providers/theme-provider'
import { ErrorScreen, type ErrorScreenProps } from '@/widgets/error-screen'

import { bodyFont, headingFont } from '@/shared/fonts/fonts'
import { getCurrentLocaleByParam } from '@/shared/services/intl/i18n.config'

import './globals.css'

// This file is part of every page, so a language is fetched only once it is really needed
const loaders = {
  en: () => import('@/application/locales/en/en.json'),
  uk: () => import('@/application/locales/uk/uk.json'),
}

// Replaces the root layout when that fails, so the document and the texts are set up here
const GlobalError = (props: ErrorScreenProps) => {
  const locale = getCurrentLocaleByParam(usePathname()?.split('/')[1] ?? '')
  const [messages, setMessages] = useState<Record<string, string>>()

  useEffect(() => {
    loaders[locale]().then(
      (module) => setMessages(module.default),
      // Without them the English texts written in the components are shown
      () => setMessages({}),
    )
  }, [locale])

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`flex flex-col min-h-screen ${headingFont.variable} ${bodyFont.variable}`}
    >
      <body className="flex flex-col flex-1">
        {messages ? (
          <IntlProvider locale={locale} messages={messages}>
            <ThemeProvider>
              <main className="flex flex-1 flex-col">
                <ErrorScreen {...props} />
              </main>
            </ThemeProvider>
          </IntlProvider>
        ) : null}
      </body>
    </html>
  )
}

export default GlobalError
