import { Metadata } from 'next'

import { ResetPasswordSuccessful } from '@/views/auth/reset-password-successful'

const title = 'Password Reset Successful'
const description = `Your password has been successfully reset. You can now log in with your new password and continue enjoying our services.`
const pageUrl = '/reset-password/success'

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

const Page = () => <ResetPasswordSuccessful />

export default Page
