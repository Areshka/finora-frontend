import { Metadata } from 'next'

import { SignIn } from '@/views/auth/sign-in'

const title = 'Sign In'
const description =
  'Log in to your account to manage properties, view listings, and handle tenant communications.'
const pageUrl = '/sign-in'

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

const Page = () => {
  return <SignIn />
}

export default Page
