import { Metadata } from 'next'

import { SignUp } from '@/views/auth/sign-up'

const title = 'Sign Up'
const description = 'Sign up to your account.'
const pageUrl = '/sign-up'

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

const Page = () => <SignUp />

export default Page
