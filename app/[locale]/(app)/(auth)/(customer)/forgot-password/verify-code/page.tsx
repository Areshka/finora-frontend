import { defineMessage } from '@formatjs/intl'

import { ForgotPasswordVerifyCode } from '@/views/auth/forgot-password-verify-code'

import { createPageMetadata } from '@/shared/services/intl/page-metadata'

export const generateMetadata = createPageMetadata({
  url: '/forgot-password/verify-code',
  isHiddenFromSearch: true,
  title: defineMessage({ id: 'meta.recoveryCode.title', defaultMessage: 'Check Your Email' }),
  description: defineMessage({
    id: 'meta.recoveryCode.description',
    defaultMessage: 'Enter the password reset code from the email.',
  }),
})

const VerifyRecoveryCodePage = () => <ForgotPasswordVerifyCode />

export default VerifyRecoveryCodePage
