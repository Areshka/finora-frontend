import { Metadata } from 'next'

import { AccountCreatedSuccessful } from '@/views/auth/account-created-successful'

const title = 'Account Created Successful'
const description =
  'Your account has been successfully created. You can now log in with your password and continue enjoying our services.'
const pageUrl = `/sign-up/success`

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

const SuccessPage = () => <AccountCreatedSuccessful />

export default SuccessPage
