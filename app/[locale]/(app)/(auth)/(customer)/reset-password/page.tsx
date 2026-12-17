import { defineMessage } from '@formatjs/intl'

import { ResetPassword } from '@/views/auth/reset-password'

import { createPageMetadata } from '@/shared/services/intl/page-metadata'

export const generateMetadata = createPageMetadata({
  url: '/reset-password',
  isHiddenFromSearch: true,
  title: defineMessage({ id: 'meta.resetPassword.title', defaultMessage: 'Reset Password' }),
  description: defineMessage({
    id: 'meta.resetPassword.description',
    defaultMessage: 'Create a new password for your account.',
  }),
})

const ResetPasswordPage = () => <ResetPassword />

export default ResetPasswordPage
