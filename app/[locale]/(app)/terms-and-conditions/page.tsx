import { defineMessage } from '@formatjs/intl'

import { Terms } from '@/views/terms'
import { AuthLayout } from '@/widgets/layouts/auth'

import { createPageMetadata } from '@/shared/services/intl/page-metadata'

export const generateMetadata = createPageMetadata({
  url: '/terms-and-conditions',
  isPublic: true,
  title: defineMessage({ id: 'meta.terms.title', defaultMessage: 'Terms and Conditions' }),
  description: defineMessage({
    id: 'meta.terms.description',
    defaultMessage: 'The terms of using Finora.',
  }),
})

const TermsPage = () => (
  <AuthLayout>
    <Terms />
  </AuthLayout>
)

export default TermsPage
