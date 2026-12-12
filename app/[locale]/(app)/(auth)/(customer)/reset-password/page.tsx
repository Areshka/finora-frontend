import { Metadata } from 'next'

import { ResetPassword } from '@/views/auth/reset-password'

const title = 'Reset Password'
const description = `Create a new password for your account. Ensure your account's security by choosing a strong, unique password.`
const pageUrl = '/reset-password'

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

const Page = () => <ResetPassword />

export default Page
