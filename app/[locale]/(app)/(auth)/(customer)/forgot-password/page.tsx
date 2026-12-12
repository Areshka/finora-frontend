import { defineMessage } from '@formatjs/intl'

import { ForgotPassword } from '@/views/auth/forgot-password'

import { createPageMetadata } from '@/shared/services/intl/page-metadata'

export const generateMetadata = createPageMetadata({
  url: '/forgot-password',
  title: defineMessage({ id: 'meta.forgotPassword.title', defaultMessage: 'Forgot Password' }),
  description: defineMessage({
    id: 'meta.forgotPassword.description',
    defaultMessage: 'Get a code by email to set a new password.',
  }),
})

const ForgotPasswordPage = () => <ForgotPassword />

export default ForgotPasswordPage
