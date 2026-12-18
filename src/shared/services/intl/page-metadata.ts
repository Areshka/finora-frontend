import type { MessageDescriptor } from '@formatjs/intl'
import type { Metadata } from 'next'

import { getCurrentLocaleByParam, type Locale } from './i18n.config'
import { getServerIntl } from './intl.server'
import { languageAlternates, localizedPath } from './localized-url'

const openGraphLocales: Record<Locale, string> = { uk: 'uk_UA', en: 'en_US' }

interface PageMetadataOptions {
  /** The path without a language prefix */
  url: string
  title: MessageDescriptor
  description: MessageDescriptor
  /** A page search engines should find in every language */
  isPublic?: boolean
  /** A step of some process: kept out of search results */
  isHiddenFromSearch?: boolean
  /** The title already names Finora, so nothing is added to it */
  isFullTitle?: boolean
  /** A link preview picture per language exists in `public/static/og` */
  hasPreviewImage?: boolean
}

/** `generateMetadata` of a page under `app/[locale]`, in the language of its address. */
export const createPageMetadata =
  ({
    url,
    title,
    description,
    isPublic = false,
    isHiddenFromSearch = false,
    isFullTitle = false,
    hasPreviewImage = false,
  }: PageMetadataOptions) =>
  async ({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> => {
    const locale = getCurrentLocaleByParam((await params).locale)
    const intl = await getServerIntl(locale)
    const pageTitle = intl.formatMessage(title)
    const pageDescription = intl.formatMessage(description)
    const socialTitle = isFullTitle ? pageTitle : `${pageTitle} - Finora`
    const address = localizedPath(url, locale)

    return {
      title: pageTitle,
      description: pageDescription,
      alternates: {
        canonical: address,
        ...(isPublic && { languages: languageAlternates(url) }),
      },
      ...(isHiddenFromSearch && { robots: { index: false } }),
      openGraph: {
        locale: openGraphLocales[locale],
        type: 'website',
        title: socialTitle,
        description: pageDescription,
        url: address,
        siteName: 'Finora',
        ...(hasPreviewImage && {
          images: [
            { url: `/static/og/${locale}.png`, width: 1200, height: 630, alt: socialTitle },
          ],
        }),
      },
      ...(hasPreviewImage && { twitter: { card: 'summary_large_image' } }),
    }
  }
