import type { MessageDescriptor } from '@formatjs/intl'
import type { Metadata } from 'next'

import { getCurrentLocaleByParam, type Locale } from './i18n.config'
import { getServerIntl } from './intl.server'

const openGraphLocales: Record<Locale, string> = { uk: 'uk_UA', en: 'en_US' }

interface PageMetadataOptions {
  url: string
  title: MessageDescriptor
  description: MessageDescriptor
}

/** `generateMetadata` of a page under `app/[locale]`, in the language of its address. */
export const createPageMetadata =
  ({ url, title, description }: PageMetadataOptions) =>
  async ({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> => {
    const locale = getCurrentLocaleByParam((await params).locale)
    const intl = await getServerIntl(locale)
    const pageTitle = intl.formatMessage(title)
    const pageDescription = intl.formatMessage(description)

    return {
      title: pageTitle,
      description: pageDescription,
      alternates: {
        canonical: url,
      },
      openGraph: {
        locale: openGraphLocales[locale],
        type: 'website',
        title: `${pageTitle} - Finora`,
        description: pageDescription,
        url,
        siteName: 'Finora',
      },
    }
  }
