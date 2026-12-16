import { defineMessage } from '@formatjs/intl'

import { VerifyEmail } from '@/views/auth/verify-email'

import { createPageMetadata } from '@/shared/services/intl/page-metadata'

export const generateMetadata = createPageMetadata({
  url: '/sign-up/verify-email',
  isHiddenFromSearch: true,
  title: defineMessage({ id: 'meta.verifyEmail.title', defaultMessage: 'Email Verification' }),
  description: defineMessage({
    id: 'meta.verifyEmail.description',
    defaultMessage: 'Verify your email.',
  }),
})

const VerifyEmailPage = () => <VerifyEmail />

export default VerifyEmailPage
