import { defineMessage } from '@formatjs/intl'

import { ResetPasswordSuccessful } from '@/views/auth/reset-password-successful'

import { createPageMetadata } from '@/shared/services/intl/page-metadata'

export const generateMetadata = createPageMetadata({
  url: '/reset-password/success',
  isHiddenFromSearch: true,
  title: defineMessage({
    id: 'meta.resetPasswordSuccess.title',
    defaultMessage: 'Password Changed',
  }),
  description: defineMessage({
    id: 'meta.resetPasswordSuccess.description',
    defaultMessage: 'Sign in with your new password.',
  }),
})

const ResetPasswordSuccessPage = () => <ResetPasswordSuccessful />

export default ResetPasswordSuccessPage
