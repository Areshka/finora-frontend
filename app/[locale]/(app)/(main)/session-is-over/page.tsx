import { defineMessage } from '@formatjs/intl'

import { SessionIsOver } from '@/views/session-is-over'

import { createPageMetadata } from '@/shared/services/intl/page-metadata'

export const generateMetadata = createPageMetadata({
  url: '/session-is-over',
  isHiddenFromSearch: true,
  title: defineMessage({ id: 'meta.sessionIsOver.title', defaultMessage: 'Session is over' }),
  description: defineMessage({
    id: 'meta.sessionIsOver.description',
    defaultMessage: 'Sign in again to continue.',
  }),
})

const Page = () => <SessionIsOver />

export default Page
