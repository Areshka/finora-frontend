import { Metadata } from 'next'

import { ForgotPasswordVerifyCode } from '@/views/auth/forgot-password-verify-code'

const title = 'Check Your Email'
const description =
  'We have sent a password reset link to your email address. Please check your inbox and follow the instructions to reset your password.'
const pageUrl = '/forgot-password/verify-code'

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

const Page = () => <ForgotPasswordVerifyCode />

export default Page
