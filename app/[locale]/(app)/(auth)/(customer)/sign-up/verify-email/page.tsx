import { Metadata } from 'next'

import { VerifyEmail } from '@/views/auth/verify-email'

const title = 'Email Verification'
const description = 'Verify your email.'
const pageUrl = `/sign-up/verify-email`

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    locale: 'en_EN',
    type: 'website',
    title: `${title} - Finora`,
    description,
    url: pageUrl,
    siteName: 'Finora',
  },
}

const VerifyEmailPage = () => <VerifyEmail />

export default VerifyEmailPage
