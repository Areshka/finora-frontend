import { Metadata } from 'next'

import { ForgotPassword } from '@/views/auth/forgot-password'

const title = 'Forgot Password'
const description =
  'Reset your forgotten password easily. Follow our simple and secure password recovery process to regain access to your account.'
const pageUrl = '/forgot-password'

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

const Page = () => <ForgotPassword />

export default Page
